import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  denyAnalyticsConsent,
  getStoredConsent,
  grantAnalyticsConsent,
} from '../utils/consent';

interface CookieBannerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenLegal: (type: 'imprint' | 'privacy') => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({
  isOpen,
  onClose,
  onOpenLegal,
}) => {
  const { language } = useLanguage();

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
    onClose();
  };

  const handleEssentialOnly = () => {
    denyAnalyticsConsent();
    onClose();
  };

  const isDe = language === 'de';

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      className="fixed bottom-3 inset-x-3 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:max-w-[440px] z-40 rounded-2xl bg-[#121216]/95 backdrop-blur-md border border-white/15 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.8)] text-zinc-200"
    >
      <div className="space-y-2 min-w-0">
        <h2
          id="cookie-banner-title"
          className="text-sm font-bold text-white font-display tracking-wide"
        >
          {isDe ? 'Datenschutz & Cookie-Einstellungen' : 'Privacy & Cookie Settings'}
        </h2>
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
          <button
            type="button"
            onClick={() => onOpenLegal('privacy')}
            className="text-zinc-200 underline underline-offset-2 hover:text-white transition-colors cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f43f5e]"
          >
            {isDe ? 'Datenschutzerklärung' : 'Privacy Policy'}
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onOpenLegal('imprint')}
            className="text-zinc-200 underline underline-offset-2 hover:text-white transition-colors cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f43f5e]"
          >
            {isDe ? 'Impressum' : 'Imprint'}
          </button>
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
