import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ScrollToTop } from './components/ScrollToTop';
import { Navbar } from './components/Navbar';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CookieBanner } from './components/CookieBanner';
import { LanguageProvider } from './context/LanguageContext';
import { getStoredConsent } from './utils/consent';
import { getRouteMeta } from './seo/routesMeta';
import { usePageMeta } from './hooks/usePageMeta';
import { HomePage } from './pages/HomePage';

const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const PortfolioPage = lazy(() =>
  import('./pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage }))
);
const PricingPage = lazy(() =>
  import('./pages/PricingPage').then((m) => ({ default: m.PricingPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const FaqPage = lazy(() =>
  import('./pages/FaqPage').then((m) => ({ default: m.FaqPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const ImprintPage = lazy(() =>
  import('./pages/ImprintPage').then((m) => ({ default: m.ImprintPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);

function RouteMetaSync() {
  const { pathname } = useLocation();
  const knownRoute = getRouteMeta(pathname);
  // Only manage metadata for known routes here; NotFoundPage sets its own noindex meta.
  usePageMeta(knownRoute ? knownRoute.path : pathname, knownRoute ? undefined : { noIndex: true });
  return null;
}

function MainApplication() {
  const [cookieBannerOpen, setCookieBannerOpen] = useState<boolean>(
    () => getStoredConsent() === null
  );

  const openCookieSettings = () => setCookieBannerOpen(true);

  return (
    <div className="min-h-screen bg-[#090a0f] text-zinc-100 flex flex-col selection:bg-[#c81e32] selection:text-white relative">
      <ScrollToTop />
      <RouteMetaSync />
      <ScrollProgressBar />

      <Navbar />

      <main className="flex-1">
        <Suspense fallback={<div className="min-h-[60vh] bg-[#090a0f]" aria-hidden="true" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/leistungen/" element={<ServicesPage />} />
            <Route
              path="/leistungen/webdesign-koeln/"
              element={<ServiceDetailPage serviceSlug="webdesign-koeln" />}
            />
            <Route
              path="/leistungen/shopify-onlineshop/"
              element={<ServiceDetailPage serviceSlug="shopify-onlineshop" />}
            />
            <Route
              path="/leistungen/google-meta-ads-koeln/"
              element={<ServiceDetailPage serviceSlug="google-meta-ads-koeln" />}
            />
            <Route
              path="/leistungen/foto-video-nrw/"
              element={<ServiceDetailPage serviceSlug="foto-video-nrw" />}
            />
            <Route
              path="/leistungen/social-media-strategie-nrw/"
              element={<ServiceDetailPage serviceSlug="social-media-strategie-nrw" />}
            />
            <Route path="/projekte/" element={<PortfolioPage />} />
            <Route path="/tarife/" element={<PricingPage />} />
            <Route path="/ueber-uns/" element={<AboutPage />} />
            <Route path="/faq/" element={<FaqPage />} />
            <Route path="/kontakt/" element={<ContactPage />} />
            <Route path="/impressum/" element={<ImprintPage />} />
            <Route
              path="/datenschutz/"
              element={<PrivacyPage onOpenCookieSettings={openCookieSettings} />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer onOpenCookieSettings={openCookieSettings} />
      </Suspense>

      <CookieBanner
        isOpen={cookieBannerOpen}
        onClose={() => setCookieBannerOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <BrowserRouter>
          <MainApplication />
        </BrowserRouter>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
