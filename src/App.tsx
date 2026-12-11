import React, { Suspense, lazy, useState } from 'react';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CookieBanner } from './components/CookieBanner';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { getStoredConsent } from './utils/consent';

const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const PortfolioSection = lazy(() =>
  import('./components/PortfolioSection').then((m) => ({ default: m.PortfolioSection }))
);
const TestimonialsSection = lazy(() =>
  import('./components/TestimonialsSection').then((m) => ({ default: m.TestimonialsSection }))
);
const AboutSection = lazy(() =>
  import('./components/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const PricingSection = lazy(() =>
  import('./components/PricingSection').then((m) => ({ default: m.PricingSection }))
);
const FaqSection = lazy(() =>
  import('./components/FaqSection').then((m) => ({ default: m.FaqSection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);
const LegalModal = lazy(() => import('./components/LegalModal'));


function MainApplication() {
  const { language } = useLanguage();
  const [contactService, setContactService] = useState<string>('High-Converting Websites & Landingpages');
  const [contactMessage, setContactMessage] = useState<string>('');
  const [contactBudget, setContactBudget] = useState<string>('500 € – 1.500 €');
  const [contactAddons, setContactAddons] = useState<string[]>([]);
  const [contactTotal, setContactTotal] = useState<number | undefined>(undefined);
  const [legalModal, setLegalModal] = useState<'imprint' | 'privacy' | null>(null);
  const [cookieBannerOpen, setCookieBannerOpen] = useState<boolean>(() => getStoredConsent() === null);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPricing = () => {
    const el = document.getElementById('pricing');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setContactService(serviceTitle);
    setContactAddons([]);
    setContactTotal(undefined);
    if (language === 'de') {
      setContactMessage(
        `Hallo Milky BOSS Team, ich interessiere mich für das Leistungsfeld "${serviceTitle}". Bitte kontaktieren Sie mich für ein unverbindliches Erstgespräch.`
      );
    } else {
      setContactMessage(
        `Hello Milky BOSS Team, I am interested in your service offering "${serviceTitle}". Please contact me for an introductory consultation.`
      );
    }
    scrollToContact();
  };

  const handleSelectPlan = (
    planName: string,
    estimateDetails?: string,
    suggestedBudget?: string,
    addons?: string[],
    total?: number
  ) => {
    setContactService(planName);
    if (suggestedBudget) {
      setContactBudget(suggestedBudget);
    }
    setContactAddons(addons || []);
    setContactTotal(total);
    if (language === 'de') {
      if (estimateDetails) {
        setContactMessage(
          `Hallo Milky BOSS Team, ich möchte folgende Auswahl anfragen:\n${estimateDetails}\n\nBitte melden Sie sich für ein kurzes Erstgespräch.`
        );
      } else {
        setContactMessage(`Hallo Milky BOSS Team, ich interessiere mich für das Paket "${planName}".`);
      }
    } else {
      if (estimateDetails) {
        setContactMessage(
          `Hello Milky BOSS Team, I would like to inquire about this selection:\n${estimateDetails}\n\nPlease get in touch for a quick discovery call.`
        );
      } else {
        setContactMessage(`Hello Milky BOSS Team, I am interested in the package "${planName}".`);
      }
    }
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#090a0f] text-zinc-100 flex flex-col selection:bg-[#c81e32] selection:text-white relative">
      {/* Global Scroll Progress Indicator at very top */}
      <ScrollProgressBar />

      {/* Top Navbar with Language Switcher */}
      <Navbar onOpenContact={scrollToContact} />

      {/* Main Content Area: Immediate LCP paint without blocking preloader or initial opacity: 0 */}
      <main className="flex-1">
        {/* 1. Hero (eager above-the-fold) */}
        <Hero onOpenContact={scrollToContact} onScrollToPricing={scrollToPricing} />

        {/* 2. Infinite Tech Marquee (eager above-the-fold) */}
        <Marquee />

        {/* 3. Services / Leistungsbereiche (lazy-loaded) */}
        <Suspense fallback={null}>
          <ServicesSection onSelectService={handleSelectService} />
        </Suspense>

        {/* 4. Projects & Case Studies (lazy-loaded) */}
        <Suspense fallback={null}>
          <PortfolioSection onRequestProject={handleSelectService} />
        </Suspense>

        {/* 5. Client Feedback & Testimonials Slider (lazy-loaded) */}
        <Suspense fallback={null}>
          <TestimonialsSection />
        </Suspense>

        {/* 6. About Us / Local Cologne Team (lazy-loaded) */}
        <Suspense fallback={null}>
          <AboutSection />
        </Suspense>

        {/* 7. Pricing & Custom Budget Estimator (lazy-loaded) */}
        <Suspense fallback={null}>
          <PricingSection onSelectPlan={handleSelectPlan} />
        </Suspense>

        {/* 8. Frequently Asked Questions (lazy-loaded) */}
        <Suspense fallback={null}>
          <FaqSection />
        </Suspense>

        {/* 9. Contact Form & Cologne Coordinates (lazy-loaded) */}
        <Suspense fallback={null}>
          <ContactSection
            prefilledService={contactService}
            prefilledMessage={contactMessage}
            prefilledBudget={contactBudget}
            prefilledAddons={contactAddons}
            prefilledTotal={contactTotal}
          />
        </Suspense>
      </main>

      {/* Footer (lazy-loaded) */}
      <Suspense fallback={null}>
        <Footer
          onOpenLegal={setLegalModal}
          onOpenCookieSettings={() => setCookieBannerOpen(true)}
        />
      </Suspense>

      {/* Strict Opt-In DSGVO / TDDDG Cookie Consent Banner */}
      <CookieBanner
        isOpen={cookieBannerOpen}
        onClose={() => setCookieBannerOpen(false)}
        onOpenLegal={setLegalModal}
      />

      {/* Lazy-loaded Legal Modal (z-[60], accessible from both Footer and CookieBanner) */}
      {legalModal && (
        <Suspense fallback={null}>
          <LegalModal
            legalModal={legalModal}
            language={language}
            onClose={() => setLegalModal(null)}
          />
        </Suspense>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <MainApplication />
      </LanguageProvider>
    </ErrorBoundary>
  );
}
