import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, ChevronUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  denyAnalyticsConsent,
  getStoredConsent,
  grantAnalyticsConsent,
} from '../utils/consent';
import { normalizeRoutePath } from '../seo/routesMeta';

interface CookieBannerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const location = useLocation();
  const [expandedOnLegal, setExpandedOnLegal] = useState(false);

  const normalizedPath = normalizeRoutePath(location.pathname);
  const isLegalPage = normalizedPath === '/impressum/' || normalizedPath === '/datenschutz/';

  useEffect(() => {
    if (!isLegalPage) {
      setExpandedOnLegal(false);
    }
  }, [isLegalPage]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && getStoredConsent() !== null) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleAcceptAll = () => {
    grantAnalyticsConsent();
    setExpandedOnLegal(false);
    onClose();
  };

  const handleEssentialOnly = () => {
    denyAnalyticsConsent();
    setExpandedOnLegal(false);
    onClose();
  };

  const isDe = language === 'de';

  // Keep banner compact/collapsed while reading /impressum/ or /datenschutz/
  if (isLegalPage && !expandedOnLegal) {
    return (
      <aside
        aria-label={isDe ? 'Cookie-Einstellungen' : 'Cookie Settings'}
        className="fixed bottom-4 right-4 z-40"
      >
        <button
          type="button"
          onClick={() => setExpandedOnLegal(true)}
          className="inline-flex items-center gap-2 rounded-full bg-[#121216]/95 backdrop-blur-md border border-white/20 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_12px_36px_rgba(0,0,0,0.7)] hover:border-[#f43f5e]/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f43f5e]"
        >
          <ShieldCheck className="w-4 h-4 text-[#f43f5e]" aria-hidden="true" />
          <span>{isDe ? 'Cookie-Einstellungen' : 'Cookie Settings'}</span>
          <ChevronUp className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
        </button>
      </aside>
    );
  }

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      className="fixed bottom-3 inset-x-3 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:max-w-[440px] z-40 rounded-2xl bg-[#121216]/95 backdrop-blur-md border border-white/15 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.8)] text-zinc-200"
    >
      <div className="space-y-2 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <h2
            id="cookie-banner-title"
            className="text-sm font-bold text-white font-display tracking-wide"
          >
            {isDe ? 'Datenschutz & Cookie-Einstellungen' : 'Privacy & Cookie Settings'}
          </h2>
          {isLegalPage && (
            <button
              type="button"
              onClick={() => setExpandedOnLegal(false)}
              className="text-[11px] text-zinc-400 hover:text-white underline underline-offset-2 shrink-0 cursor-pointer"
            >
              {isDe ? 'Minimieren' : 'Collapse'}
            </button>
          )}
        </div>
        <p className="text-xs leading-relaxed text-zinc-300">
          {isDe ? (
            <>
              Wir nutzen technisch notwendigen Speicher für den Betrieb der Website. Optionale
              Analyse-Dienste (Google Analytics 4 / Google Tag Manager) aktivieren wir erst mit
              Ihrer ausdrücklichen Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG).
            </>
          ) : (
            <>
              We use technically essential browser storage to operate this site. Optional
              analytics (Google Analytics 4 / Google Tag Manager) are only activated with your
              explicit consent (Art. 6(1)(a) GDPR, § 25(1) TDDDG).
            </>
          )}
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-[11px] text-zinc-400">
          <Link
            to="/datenschutz/"
            className="text-zinc-200 underline underline-offset-2 hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f43f5e]"
          >
            {isDe ? 'Datenschutzerklärung' : 'Privacy Policy'}
          </Link>
          <span aria-hidden="true">·</span>
          <Link
            to="/impressum/"
            className="text-zinc-200 underline underline-offset-2 hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f43f5e]"
          >
            {isDe ? 'Impressum' : 'Imprint'}
          </Link>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={handleEssentialOnly}
          className="w-full min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 bg-white/10 hover:bg-white/15 text-white border border-white/25 transition-colors cursor-pointer flex items-center justify-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f43f5e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121216]"
        >
          {isDe ? 'Nur notwendige' : 'Essential only'}
        </button>
        <button
          type="button"
          onClick={handleAcceptAll}
          className="w-full min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 bg-[#c81e32] hover:bg-[#b01829] text-white border border-[#c81e32] transition-colors cursor-pointer flex items-center justify-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f43f5e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121216]"
        >
          {isDe ? 'Alle akzeptieren' : 'Accept all'}
        </button>
      </div>
    </aside>
  );
};

export default CookieBanner;
