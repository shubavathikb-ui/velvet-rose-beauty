export type PageRoute =
  | 'home'
  | 'services'
  | 'bridal'
  | 'gallery'
  | 'about'
  | 'contact';

export type ServiceCategoryId =
  | 'Facial & Skincare'
  | 'Hair Treatments'
  | 'Nail Artistry'
  | 'Bridal Makeup'
  | 'Body Care';

export const STUDIO_IMAGES = {
  hero: '/src/assets/images/hero_velvet_rose_1796831218319.jpg',
  interior: '/src/assets/images/salon_interior_lounge_1796831219100.jpg',
  facial: '/src/assets/images/facial_skincare_ritual_1796831219593.jpg',
  hair: '/src/assets/images/keratin_hair_artistry_1796831221055.jpg',
  nails: '/src/assets/images/gel_nail_artistry_1796831221891.jpg',
  bridal: '/src/assets/images/bridal_artistry_kerala_1796831221418.jpg',
} as const;

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategoryId;
  description: string;
  duration: string;
  price: string;
  bookingOption: string;
  image?: string;
  visualType?: 'botanical-wax';
  isSignature?: boolean;
}

export const SIGNATURE_SERVICES: ServiceItem[] = [
  {
    id: 'hydra-glow-facial',
    name: 'Signature Hydra-Glow Facial',
    category: 'Facial & Skincare',
    description:
      'A multi-step botanical hydro-dermabrasion and lymphatic sculpting ritual designed to restore luminous clarity and deep hydration.',
    duration: '60 minutes',
    price: '₹2,499',
    bookingOption: 'Facial & Skincare — Signature Hydra-Glow Facial (60 min · ₹2,499)',
    image: STUDIO_IMAGES.facial,
    isSignature: true,
  },
  {
    id: 'keratin-hair-spa',
    name: 'Keratin Smooth Hair Spa',
    category: 'Hair Treatments',
    description:
      'Intensive amino-keratin infusion paired with warm botanical steam to tame frizz, seal cuticles, and leave hair effortlessly silky.',
    duration: '90 minutes',
    price: '₹3,200',
    bookingOption: 'Hair Treatments — Keratin Smooth Hair Spa (90 min · ₹3,200)',
    image: STUDIO_IMAGES.hair,
    isSignature: true,
  },
  {
    id: 'gel-nail-art',
    name: 'Gel Nail Extensions & Art',
    category: 'Nail Artistry',
    description:
      'Precision sculpted soft-gel extensions finished with rose-quartz neutrals, micro-French tips, or delicate hand-painted gold leaf detailing.',
    duration: '75 minutes',
    price: '₹1,800',
    bookingOption: 'Nail Artistry — Gel Nail Extensions & Art (75 min · ₹1,800)',
    image: STUDIO_IMAGES.nails,
    isSignature: true,
  },
  {
    id: 'hd-bridal-makeup',
    name: 'HD Bridal Makeup Package',
    category: 'Bridal Makeup',
    description:
      'Breathable, humidity-resilient high-definition complexion artistry, traditional or contemporary eye work, saree draping, and floral hair styling.',
    duration: '3 hours',
    price: '₹18,500',
    bookingOption: 'Bridal Makeup — HD Bridal Makeup Package (3 hrs · ₹18,500)',
    image: STUDIO_IMAGES.bridal,
    isSignature: true,
  },
  {
    id: 'full-body-organic-waxing',
    name: 'Full Body Organic Waxing',
    category: 'Body Care',
    description:
      'Low-temperature chamomile and rose resin waxing formulated for sensitive skin, followed by a calming aloe and calendula mist.',
    duration: '60 minutes',
    price: '₹1,650',
    bookingOption: 'Body Care — Full Body Organic Waxing (60 min · ₹1,650)',
    visualType: 'botanical-wax',
    isSignature: true,
  },
];

export const ALL_SERVICES: ServiceItem[] = [
  ...SIGNATURE_SERVICES,
  {
    id: 'rose-quartz-radiance',
    name: 'Rose-Quartz Brightening Facial',
    category: 'Facial & Skincare',
    description:
      'Gentle vitamin-C enzyme resurfacing paired with cool rose-quartz gua sha massage to awaken tired skin and refine tone.',
    duration: '60 minutes',
    price: '₹2,150',
    bookingOption: 'Facial & Skincare — Other Facial & Skin Rituals',
    image: STUDIO_IMAGES.facial,
  },
  {
    id: 'calm-barrier-therapy',
    name: 'Calming Barrier Repair Ritual',
    category: 'Facial & Skincare',
    description:
      'Ceramide and oat-milk soothing infusion tailored for reactive or sun-sensitized skin in humid coastal climates.',
    duration: '50 minutes',
    price: '₹1,950',
    bookingOption: 'Facial & Skincare — Other Facial & Skin Rituals',
    image: STUDIO_IMAGES.facial,
  },
  {
    id: 'signature-cut-blowout',
    name: 'Precision Haircut & Silk Blowout',
    category: 'Hair Treatments',
    description:
      'Face-framing consultation cut with nourishing mist wash and signature voluminous round-brush blowout.',
    duration: '60 minutes',
    price: '₹1,450',
    bookingOption: 'Hair Treatments — Cut, Colour & Botanical Spa',
    image: STUDIO_IMAGES.hair,
  },
  {
    id: 'ammonia-free-gloss',
    name: 'Botanical Gloss & Dimensional Colour',
    category: 'Hair Treatments',
    description:
      'Rich ammonia-free colour melt or espresso gloss treatment engineered to boost mirror shine without drying strands.',
    duration: '120 minutes',
    price: '₹4,500',
    bookingOption: 'Hair Treatments — Cut, Colour & Botanical Spa',
    image: STUDIO_IMAGES.hair,
  },
  {
    id: 'velvet-spa-manicure-pedicure',
    name: 'Velvet Rose Spa Manicure & Pedicure',
    category: 'Nail Artistry',
    description:
      'Warm rose-petal soak, gentle cuticle care, mineral salt exfoliation, aromatic shea massage, and long-wear gel polish.',
    duration: '90 minutes',
    price: '₹2,100',
    bookingOption: 'Nail Artistry — Classic Manicure & Pedicure',
    image: STUDIO_IMAGES.nails,
  },
  {
    id: 'soft-gel-overlay',
    name: 'Builder Gel Strengthening Overlay',
    category: 'Nail Artistry',
    description:
      'Protective BIAB natural nail overlay in sheer ivory or dusty rose shades for lasting chip-free elegance.',
    duration: '60 minutes',
    price: '₹1,400',
    bookingOption: 'Nail Artistry — Classic Manicure & Pedicure',
    image: STUDIO_IMAGES.nails,
  },
  {
    id: 'engagement-reception-look',
    name: 'Engagement & Reception Artistry',
    category: 'Bridal Makeup',
    description:
      'Soft-glam luminous evening makeup, custom lash placement, sculpted waves or sleek bun styling, and outfit pinning.',
    duration: '2.5 hours',
    price: '₹12,500',
    bookingOption: 'Bridal Studio — Engagement / Reception / Pre-Bridal Consultation',
    image: STUDIO_IMAGES.bridal,
  },
  {
    id: 'bridal-trial-session',
    name: 'Bridal Makeup Trial (45 Minutes)',
    category: 'Bridal Makeup',
    description:
      'Dedicated 45-minute complexion, eye, and lip look preview with Meera Menon. Fee is adjusted against your final bridal package.',
    duration: '45 minutes',
    price: '₹2,500',
    bookingOption: 'Bridal Studio — 45-Minute Bridal Makeup Trial',
    image: STUDIO_IMAGES.bridal,
  },
  {
    id: 'silk-sugar-body-polish',
    name: 'Warm Rose & Sandalwood Body Polish',
    category: 'Body Care',
    description:
      'Fine cane-sugar and cold-pressed almond exfoliation finished with warm hydrating body butter for velvety skin.',
    duration: '60 minutes',
    price: '₹2,400',
    bookingOption: 'Body Care — Full Body Organic Waxing (60 min · ₹1,650)',
    visualType: 'botanical-wax',
  },
];

export const SERVICE_CATEGORIES: ServiceCategoryId[] = [
  'Facial & Skincare',
  'Hair Treatments',
  'Nail Artistry',
  'Bridal Makeup',
  'Body Care',
];

export const BRIDAL_OFFERINGS = [
  {
    title: 'Bridal Makeup',
    detail:
      'Long-wear HD and soft-focus bridal skin work crafted for Kerala humidity, temple ceremonies, and studio flash photography.',
  },
  {
    title: 'Engagement Makeup',
    detail:
      'Fresh, luminous pastel and rose-gold tones designed to complement contemporary sarees, lehengas, and daytime celebrations.',
  },
  {
    title: 'Reception Looks',
    detail:
      'Sculpted evening elegance with tailored contour, soft-matte or dewy finishes, and red-carpet hair styling.',
  },
  {
    title: 'Pre-Bridal Skincare',
    detail:
      'A calm four-to-six week schedule of gentle hydration facials and barrier-strengthening rituals leading up to your wedding day.',
  },
  {
    title: 'Bridal Consultations',
    detail:
      'One-on-one planning around your attire palette, heirloom jewellery, floral jasmine placement, and ceremony lighting.',
  },
  {
    title: 'Makeup Trials',
    detail:
      '45-minute paid trial sessions available prior to booking confirmation and adjusted directly against your final bridal package.',
  },
] as const;

export const WHY_CHOOSE_FEATURES = [
  {
    number: '01',
    title: 'Certified Beauty Professionals',
    description:
      'Experienced aestheticians, stylists, and bridal artists trained in contemporary skin, hair, and complexion techniques.',
  },
  {
    number: '02',
    title: 'Premium Skincare Products',
    description:
      'Carefully vetted botanical and dermatologically tested formulations chosen for radiance without harsh irritation.',
  },
  {
    number: '03',
    title: 'Hygiene-First Environment',
    description:
      'Hospital-grade tool sanitization, fresh single-use linens, and spotless private suites between every single guest.',
  },
  {
    number: '04',
    title: 'Personalized Treatments',
    description:
      'Every facial, hair ritual, and makeup shade begins with an unhurried consultation tailored to your skin and hair.',
  },
  {
    number: '05',
    title: 'Relaxing Luxury Experience',
    description:
      'A calm, women-only sanctuary on MG Road thoughtfully paced so you never feel rushed.',
  },
  {
    number: '06',
    title: 'Professional Bridal Artistry',
    description:
      'Cohesive wedding-day preparation covering trial looks, pre-bridal skin prep, draping, and enduring HD finish.',
  },
] as const;

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Interiors' | 'Skincare' | 'Hair' | 'Nails' | 'Bridal';
  caption: string;
  image: string;
  aspectClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-sanctuary',
    title: 'The Arched Sanctuary Lounge',
    category: 'Interiors',
    caption: 'Warm ivory limestone arches, dusty rose velvet seating, and sunlit privacy.',
    image: STUDIO_IMAGES.hero,
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-bridal',
    title: 'Kerala Bridal Radiance',
    category: 'Bridal',
    caption: 'Luminous HD bridal skin with heirloom gold jewellery and fresh jasmine.',
    image: STUDIO_IMAGES.bridal,
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-facial',
    title: 'Botanical Hydra-Glow Ritual',
    category: 'Skincare',
    caption: 'Calm facial suite rituals using botanical glow serums and warm linen.',
    image: STUDIO_IMAGES.facial,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-hair',
    title: 'Silk Keratin Waves',
    category: 'Hair',
    caption: 'Mirror-gloss hair texture and frizz control tailored for coastal humidity.',
    image: STUDIO_IMAGES.hair,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-nails',
    title: 'Rose-Quartz & Gold Leaf',
    category: 'Nails',
    caption: 'Sheer blush gel extensions accented with delicate brushed gold foil.',
    image: STUDIO_IMAGES.nails,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-suite',
    title: 'Private Consultation Suite',
    category: 'Interiors',
    caption: 'Travertine stone counters and fluted brass screens on MG Road, Kochi.',
    image: STUDIO_IMAGES.interior,
    aspectClass: 'aspect-[4/3]',
  },
];

export const VERIFIED_TESTIMONIAL = {
  quote:
    'Hands down the cleanest, most relaxing parlor in town. My bridal makeup stayed flawless for 14 hours!',
  author: 'Ananya Nair',
  context: 'Bridal Studio Client · Kochi',
  rating: 5,
} as const;

export interface TeamExpert {
  initials: string;
  name: string;
  role: string;
  experience?: string;
  specialty: string;
  bio: string;
}

export const TEAM_EXPERTS: TeamExpert[] = [
  {
    initials: 'MM',
    name: 'Meera Menon',
    role: 'Founder & Senior Bridal Artist',
    experience: '11 years of experience',
    specialty: 'HD Bridal Skin, Traditional & Contemporary Draping',
    bio: 'Meera founded Velvet Rose Beauty Studio to give women in Kochi a tranquil, unhurried studio where bridal artistry enhances natural features without heavy layers.',
  },
  {
    initials: 'RD',
    name: 'Riya Das',
    role: 'Lead Aesthetician & Skin Specialist',
    specialty: 'Hydra-Glow Facials, Barrier Repair & Pre-Bridal Skin',
    bio: 'Riya leads the studio’s skincare consultations, pairing gentle botanical actives with lymphatic facial sculpting for balanced, radiant skin.',
  },
  {
    initials: 'SK',
    name: 'Sneha Kapoor',
    role: 'Senior Hair Stylist & Colorist',
    specialty: 'Keratin Smooth Therapy, Dimensional Gloss & Bridal Styling',
    bio: 'Sneha specializes in frizz-taming keratin rituals and softly textured hair styling designed to stay luminous in Kerala’s tropical climate.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Do I need to book in advance?',
    answer:
      'Walk-ins are welcome, though weekend slots fill fast. Online booking helps secure your preferred appointment.',
  },
  {
    question: 'Do you offer bridal makeup trials?',
    answer:
      'Yes, 45-minute paid trials are available and adjusted against your final bridal package.',
  },
  {
    question: 'What are Velvet Rose Beauty Studio’s opening hours?',
    answer:
      'We welcome guests Tuesday through Sunday from 10:00 AM to 8:00 PM. The studio is closed on Mondays.',
  },
  {
    question: 'Where is the studio located on MG Road?',
    answer:
      'You will find us on the 2nd Floor, Lotus Arcade, MG Road, Kochi, Kerala 682016.',
  },
  {
    question: 'Is Velvet Rose Beauty Studio a women-only space?',
    answer:
      'Yes. Every treatment suite, consultation lounge, and bridal preparation room is exclusively designed as a calm, women-only sanctuary.',
  },
] as const;

export type PolicyKey = 'privacy' | 'terms' | 'cancellation';

export const LEGAL_POLICIES: Record<
  PolicyKey,
  { title: string; updated: string; paragraphs: string[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective 2026 · Velvet Rose Beauty Studio, Kochi',
    paragraphs: [
      'Velvet Rose Beauty Studio respects your privacy. Information submitted through our appointment request form—such as your full name, phone or WhatsApp number, preferred service, date, time, and consultation notes—is used solely to coordinate your salon visit and respond to your inquiry.',
      'We do not sell, rent, or trade guest contact information to third parties. If you choose to message us directly on WhatsApp or visit our external booking partner when enabled, your communication is also subject to those platforms’ respective privacy terms.',
      'To update or remove an appointment inquiry record, please write to hello@velvetrosestudio.in or call +91 98470 55129 during studio hours (Tuesday–Sunday, 10:00 AM–8:00 PM).',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Effective 2026 · Velvet Rose Beauty Studio, Kochi',
    paragraphs: [
      'Velvet Rose Beauty Studio operates as a women-only beauty and bridal studio located at 2nd Floor, Lotus Arcade, MG Road, Kochi, Kerala 682016.',
      'Submitting an online appointment request logs your preferred date, time, and treatment with our studio desk; appointments are confirmed only once our concierge verifies artist availability via phone or WhatsApp.',
      'Listed prices are indicative starting rates in Indian Rupees (₹) and may be confirmed during your pre-treatment consultation based on hair length, skin assessment, or custom bridal requirements.',
    ],
  },
  cancellation: {
    title: 'Cancellation Policy',
    updated: 'Effective 2026 · Velvet Rose Beauty Studio, Kochi',
    paragraphs: [
      'We kindly request at least 24 hours’ notice if you need to reschedule or cancel a salon, skin, hair, or nail appointment so another guest may reserve the slot.',
      'For Bridal Studio trials and wedding-day bookings, please contact our concierge at +91 98470 55129 as early as possible to review date-change availability. Paid 45-minute bridal makeup trials are adjusted against your confirmed final bridal package.',
      'If you are running late, please let us know on WhatsApp or by phone so we can do our best to accommodate your full ritual without impacting subsequent appointments.',
    ],
  },
};
