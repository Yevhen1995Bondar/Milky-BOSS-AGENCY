import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AboutSection } from './components/AboutSection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PagePreloader } from './components/PagePreloader';
import { AdminBar } from './components/AdminBar';
import { AdminModal } from './components/AdminModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { FirebaseProvider } from './context/FirebaseContext';
import { CmsProvider } from './context/CmsContext';

// Section container ensuring immediate content availability across all viewport heights (prevents mobile IntersectionObserver stalls on tall sections)
interface SectionRevealProps {
  children: React.ReactNode;
  id?: string;
}

const SectionReveal: React.FC<SectionRevealProps> = ({ children, id }) => {
  return (
    <div id={id} className="w-full">
      {children}
    </div>
  );
};

function MainApplication() {
  const [isLoaded, setIsLoaded] = useState(false);
  const { language } = useLanguage();
  const [contactService, setContactService] = useState<string>('High-Converting Websites & Landingpages');
  const [contactMessage, setContactMessage] = useState<string>('');
  const [contactBudget, setContactBudget] = useState<string>('500 € – 1.500 €');
  const [contactAddons, setContactAddons] = useState<string[]>([]);
  const [contactTotal, setContactTotal] = useState<number | undefined>(undefined);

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
      setContactMessage(`Hallo Milky BOSS Team, ich interessiere mich für das Leistungsfeld "${serviceTitle}". Bitte kontaktieren Sie mich für ein unverbindliches Erstgespräch.`);
    } else {
      setContactMessage(`Hello Milky BOSS Team, I am interested in your service offering "${serviceTitle}". Please contact me for an introductory consultation.`);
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
        setContactMessage(`Hallo Milky BOSS Team, ich möchte folgende Auswahl anfragen:\n${estimateDetails}\n\nBitte melden Sie sich für ein kurzes Erstgespräch.`);
      } else {
        setContactMessage(`Hallo Milky BOSS Team, ich interessiere mich für das Paket "${planName}".`);
      }
    } else {
      if (estimateDetails) {
        setContactMessage(`Hello Milky BOSS Team, I would like to inquire about this selection:\n${estimateDetails}\n\nPlease get in touch for a quick discovery call.`);
      } else {
        setContactMessage(`Hello Milky BOSS Team, I am interested in the package "${planName}".`);
      }
    }
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#090a0f] text-zinc-100 flex flex-col selection:bg-[#c81e32] selection:text-white relative">
      {/* 1. Initial Page Loading Animation */}
      <PagePreloader onComplete={() => setIsLoaded(true)} />

      {/* Global Scroll Progress Indicator at very top */}
      <ScrollProgressBar />

      {/* Compact Top Admin Bar (shown only when signed in as teams@milkyboss.de) */}
      <AdminBar />

      {/* Top Navbar with Language Switcher */}
      <Navbar onOpenContact={scrollToContact} />

      {/* Main Content Area: Smooth entrance after preloader finishes */}
      <motion.main
        className="flex-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* 1. Hero */}
        <Hero
          onOpenContact={scrollToContact}
          onScrollToPricing={scrollToPricing}
        />

        {/* 2. Infinite Tech Marquee */}
        <Marquee />

        {/* 3. Services / Leistungsbereiche */}
        <SectionReveal>
          <ServicesSection onSelectService={handleSelectService} />
        </SectionReveal>

        {/* 5. Projects & Case Studies */}
        <SectionReveal>
          <PortfolioSection onRequestProject={handleSelectService} />
        </SectionReveal>

        {/* 6. Client Feedback & Testimonials Slider */}
        <SectionReveal>
          <TestimonialsSection />
        </SectionReveal>

        {/* 7. About Us / Local Cologne Team */}
        <SectionReveal>
          <AboutSection />
        </SectionReveal>

        {/* 8. Pricing & Custom Budget Estimator */}
        <SectionReveal>
          <PricingSection onSelectPlan={handleSelectPlan} />
        </SectionReveal>

        {/* 9. Frequently Asked Questions */}
        <SectionReveal>
          <FaqSection />
        </SectionReveal>

        {/* 10. Contact Form & Cologne Coordinates */}
        <SectionReveal>
          <ContactSection
            prefilledService={contactService}
            prefilledMessage={contactMessage}
            prefilledBudget={contactBudget}
            prefilledAddons={contactAddons}
            prefilledTotal={contactTotal}
          />
        </SectionReveal>
      </motion.main>

      {/* Footer */}
      <Footer />

      {/* Admin Auth & Leads Management Modal (#admin) */}
      <AdminModal />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <FirebaseProvider>
        <LanguageProvider>
          <CmsProvider>
            <MainApplication />
          </CmsProvider>
        </LanguageProvider>
      </FirebaseProvider>
    </ErrorBoundary>
  );
}
