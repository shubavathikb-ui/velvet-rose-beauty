import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response } from 'express';
import {
  BOOKING_SERVICE_OPTIONS,
  BOOKING_TIME_SLOTS,
  STUDIO_CONTACT,
} from './src/data/bookingConstants.ts';

dotenv.config();

interface BookingRecord {
  referenceId: string;
  fullName: string;
  phone: string;
  serviceCategory: string;
  preferredDate: string;
  preferredTime: string;
  specialNotes: string;
  createdAt: string;
  status: 'inquiry_logged';
}

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = path.resolve(process.cwd());
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const BOOKINGS_FILE = path.resolve(DATA_DIR, 'booking-requests.json');

const ALLOWED_SERVICES = new Set<string>(BOOKING_SERVICE_OPTIONS);
const ALLOWED_TIMES = new Set<string>(BOOKING_TIME_SLOTS);

// Lightweight in-memory sliding window rate limiter for booking submissions
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(clientKey) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitMap.set(clientKey, timestamps);
    return false;
  }
  timestamps.push(now);
  rateLimitMap.set(clientKey, timestamps);
  return true;
}

function isPrivateOrLoopbackHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (
    lower === 'localhost' ||
    lower === '127.0.0.1' ||
    lower === '::1' ||
    lower === '0.0.0.0' ||
    lower === '169.254.169.254' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }
  const ipv4Match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(lower);
  if (ipv4Match) {
    const a = Number(ipv4Match[1]);
    const b = Number(ipv4Match[2]);
    if (
      a === 10 ||
      a === 127 ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 169 && b === 254)
    ) {
      return true;
    }
  }
  return false;
}

function getSafeExternalScheduler(): { provider: 'Calendly' | 'Fresha'; url: string } | null {
  const candidates: Array<{ provider: 'Calendly' | 'Fresha'; raw: string | undefined; hostSuffix: string }> = [
    { provider: 'Fresha', raw: process.env.FRESHA_URL, hostSuffix: 'fresha.com' },
    { provider: 'Calendly', raw: process.env.CALENDLY_URL, hostSuffix: 'calendly.com' },
  ];

  for (const candidate of candidates) {
    const raw = candidate.raw?.trim();
    if (!raw) continue;
    try {
      const parsed = new URL(raw);
      const host = parsed.hostname.toLowerCase();
      if (
        parsed.protocol === 'https:' &&
        (host === candidate.hostSuffix || host.endsWith(`.${candidate.hostSuffix}`))
      ) {
        return { provider: candidate.provider, url: parsed.toString() };
      }
    } catch {
      // Ignore malformed env URL
    }
  }
  return null;
}

function getSafeWebhookUrl(): URL | null {
  const raw = process.env.BOOKING_WEBHOOK_URL?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:' || isPrivateOrLoopbackHost(parsed.hostname)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function getTodayDateStringIST(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const year = parts.find((p) => p.type === 'year')?.value ?? '2026';
  const month = parts.find((p) => p.type === 'month')?.value ?? '01';
  const day = parts.find((p) => p.type === 'day')?.value ?? '01';
  return `${year}-${month}-${day}`;
}

function appendBookingSafely(record: BookingRecord): void {
  if (!BOOKINGS_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path configuration.');
  }
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  let existing: BookingRecord[] = [];
  if (fs.existsSync(BOOKINGS_FILE)) {
    try {
      const raw = fs.readFileSync(BOOKINGS_FILE, 'utf8');
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed as BookingRecord[];
      }
    } catch {
      existing = [];
    }
  }
  existing.push(record);
  // Retain latest 500 inquiry entries to keep local storage bounded
  const bounded = existing.slice(-500);
  fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bounded, null, 2), 'utf8');
}

function sanitizeSingleLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\t\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLen);
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/booking-config', (_req: Request, res: Response) => {
    const externalScheduler = getSafeExternalScheduler();
    res.json({
      externalScheduler,
      serviceOptions: BOOKING_SERVICE_OPTIONS,
      timeSlots: BOOKING_TIME_SLOTS,
      studioHours: {
        openDays: 'Tuesday–Sunday',
        hours: '10:00 AM–8:00 PM',
        closedDay: 'Monday',
      },
    });
  });

  app.post('/api/booking-request', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many appointment requests submitted recently. Please call +91 98470 55129 or message us on WhatsApp.',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    const fullName = sanitizeSingleLine(body.fullName, 80);
    const phoneRaw = sanitizeSingleLine(body.phone, 24);
    const phoneNormalized = phoneRaw.replace(/[\s\-().]/g, '');
    const serviceCategory = sanitizeSingleLine(body.serviceCategory, 140);
    const preferredDate = sanitizeSingleLine(body.preferredDate, 10);
    const preferredTime = sanitizeSingleLine(body.preferredTime, 20);
    const specialNotes = typeof body.specialNotes === 'string'
      ? body.specialNotes.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, 500)
      : '';

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^\+?[0-9]{10,15}$/.test(phoneNormalized)) {
      fieldErrors.phone = 'Please enter a valid 10-to-15 digit phone or WhatsApp number.';
    }
    if (!ALLOWED_SERVICES.has(serviceCategory)) {
      fieldErrors.serviceCategory = 'Please select a valid service category.';
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
      fieldErrors.preferredDate = 'Please choose a valid preferred date.';
    } else {
      const todayIST = getTodayDateStringIST();
      if (preferredDate < todayIST) {
        fieldErrors.preferredDate = 'Preferred date cannot be in the past.';
      } else {
        const [yearStr, monthStr, dayStr] = preferredDate.split('-');
        const utcDate = new Date(Date.UTC(Number(yearStr), Number(monthStr) - 1, Number(dayStr)));
        if (Number.isNaN(utcDate.getTime())) {
          fieldErrors.preferredDate = 'Please choose a valid calendar date.';
        } else if (utcDate.getUTCDay() === 1) {
          fieldErrors.preferredDate = 'Velvet Rose Beauty Studio is closed on Mondays. Please choose Tuesday through Sunday.';
        }
      }
    }
    if (!ALLOWED_TIMES.has(preferredTime)) {
      fieldErrors.preferredTime = 'Please select an available studio time slot.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted booking fields.',
        fieldErrors,
      });
      return;
    }

    const referenceId = `VR-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const record: BookingRecord = {
      referenceId,
      fullName,
      phone: phoneNormalized,
      serviceCategory,
      preferredDate,
      preferredTime,
      specialNotes,
      createdAt: new Date().toISOString(),
      status: 'inquiry_logged',
    };

    try {
      appendBookingSafely(record);
    } catch (err) {
      console.error('Failed to persist booking request:', err);
      res.status(500).json({
        ok: false,
        error: 'We could not log your request right now. Please message us directly on WhatsApp at +91 98470 55129.',
      });
      return;
    }

    const webhookUrl = getSafeWebhookUrl();
    if (webhookUrl) {
      try {
        await fetch(webhookUrl.toString(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
          signal: AbortSignal.timeout(4000),
        });
      } catch (webhookErr) {
        console.warn('Optional booking webhook dispatch failed:', webhookErr);
      }
    }

    const whatsappSummary = [
      `Hi Velvet Rose! I submitted an appointment request (${referenceId}).`,
      `Name: ${fullName}`,
      `Service: ${serviceCategory}`,
      `Preferred Date & Time: ${preferredDate} at ${preferredTime}`,
      specialNotes ? `Notes: ${specialNotes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappConfirmUrl = `${STUDIO_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(whatsappSummary)}`;

    res.status(201).json({
      ok: true,
      status: 'inquiry_logged',
      referenceId,
      message:
        'Your appointment request has been received by our MG Road studio desk. Our concierge will call or message you on WhatsApp to confirm live artist availability.',
      whatsappConfirmUrl,
      summary: {
        fullName,
        phone: phoneNormalized,
        serviceCategory,
        preferredDate,
        preferredTime,
      },
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Velvet Rose Beauty Studio server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
