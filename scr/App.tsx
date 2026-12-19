import React, { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { BookingSection } from './components/BookingSection';
import { BridalPage } from './components/BridalPage';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { PolicyModal } from './components/PolicyModal';
import { ServicesPage } from './components/ServicesPage';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import type { PageRoute, PolicyKey, ServiceCategoryId } from './data/studioContent';

const VALID_ROUTES = new Set<PageRoute>([
  'home',
  'services',
  'bridal',
  'gallery',
  'about',
  'contact',
]);

function readRouteFromHash(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#/, '').toLowerCase() as PageRoute;
  return VALID_ROUTES.has(raw) ? raw : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(() => readRouteFromHash());
  const [selectedServiceCategory, setSelectedServiceCategory] = useState<
    ServiceCategoryId | 'All'
  >('All');
  const [preselectedBookingService, setPreselectedBookingService] = useState<string | undefined>(
    undefined
  );
  const [preselectedBookingNote, setPreselectedBookingNote] = useState<string | undefined>(
    undefined
  );
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(readRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Optional Google Analytics loader strictly when a valid GA4 Measurement ID is supplied
  useEffect(() => {
    const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
    if (!measurementId || !/^G-[A-Z0-9]+$/i.test(measurementId)) return;

    const existing = document.querySelector(`script[data-ga-id="${measurementId}"]`);
    if (existing) return;

    const win = window as unknown as { dataLayer?: unknown[] };
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push(['js', new Date()]);
    win.dataLayer.push(['config', measurementId]);

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    script.dataset.gaId = measurementId;
    document.head.appendChild(script);
  }, []);

  const navigateTo = (page: PageRoute) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookService = (bookingOption: string, note?: string) => {
    setPreselectedBookingService(bookingOption);
    setPreselectedBookingNote(note);
    navigateTo('contact');
  };

  const handleFooterServiceCategory = (category: string) => {
    setSelectedServiceCategory(category as ServiceCategoryId);
    navigateTo('services');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F2] text-[#2C2421]">
      <Navbar
        activePage={activePage}
        onNavigate={(page) => {
          if (page === 'services') {
            setSelectedServiceCategory('All');
          }
          navigateTo(page);
        }}
        onBookClick={() => navigateTo('contact')}
      />

      <div className="flex-1">
        {activePage === 'home' && (
          <>
            <HomePage onNavigate={navigateTo} onBookService={handleBookService} />
            <BookingSection
              preselectedService={preselectedBookingService}
              preselectedNote={preselectedBookingNote}
            />
          </>
        )}

        {activePage === 'services' && (
          <ServicesPage
            initialCategory={selectedServiceCategory}
            onBookService={(option) => handleBookService(option)}
          />
        )}

        {activePage === 'bridal' && (
          <BridalPage onBookService={handleBookService} />
        )}

        {activePage === 'gallery' && <GallerySection standalone />}

        {activePage === 'about' && (
          <AboutPage onNavigate={navigateTo} onBookService={handleBookService} />
        )}

        {activePage === 'contact' && (
          <BookingSection
            standalone
            preselectedService={preselectedBookingService}
            preselectedNote={preselectedBookingNote}
          />
        )}
      </div>

      <Footer
        onNavigate={(page) => {
          if (page === 'services') {
            setSelectedServiceCategory('All');
          }
          navigateTo(page);
        }}
        onSelectServiceCategory={handleFooterServiceCategory}
        onOpenPolicy={(policy) => setActivePolicy(policy)}
      />

      <PolicyModal policyKey={activePolicy} onClose={() => setActivePolicy(null)} />
      <WhatsAppFloatingButton />
    </div>
  );
}
