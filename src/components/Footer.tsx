import React from 'react';
import { CONTACT_EMAIL, CONTACT_PHONE, LOCATION_CITY } from '../data/content';
import { MilkyBossLogo } from './MilkyBossLogo';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onOpenLegal?: (type: 'imprint' | 'privacy') => void;
  onOpenCookieSettings?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal, onOpenCookieSettings }) => {
  const { dict, language } = useLanguage();
  const f = dict.footer;

  const email = CONTACT_EMAIL;
  const phone = CONTACT_PHONE;

  return (
    <footer className="bg-[#07080c] border-t border-white/10 text-zinc-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <a href="#" className="inline-flex items-center group" aria-label="Milky BOSS Agency Home">
              <MilkyBossLogo size="md" />
            </a>
            <p className="text-zinc-400 max-w-sm leading-relaxed block">{f.desc}</p>
            <div className="text-zinc-400">
              {language === 'de' ? 'Standort:' : 'Region:'} {LOCATION_CITY}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-white font-semibold uppercase tracking-wider text-[11px]">
              {f.services_title}
            </div>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {language === 'de' ? 'Websites & Landingpages' : 'Websites & Landing Pages'}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {language === 'de' ? 'Shopify Onlineshops' : 'Shopify Online Stores'}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {language === 'de' ? 'Foto & Video vor Ort (NRW)' : 'On-Site Photo & Video (NRW)'}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {language === 'de' ? 'Google & Meta Ads Lokal' : 'Local Google & Meta Ads'}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  {language === 'de' ? 'Über uns (Team Köln)' : 'About Us (Cologne Team)'}
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation & Contact */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-white font-semibold uppercase tracking-wider text-[11px]">
              {language === 'de' ? 'Direkter Kontakt' : 'Direct Contact'}
            </div>
            <div className="space-y-2 text-zinc-300">
              <div>
                {language === 'de' ? 'E-Mail:' : 'Email:'}{' '}
                <a href={`mailto:${email}`} className="text-white hover:underline">
                  {email}
                </a>
              </div>
              <div>
                {language === 'de' ? 'Telefon & WhatsApp:' : 'Phone & WhatsApp:'}{' '}
                <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="text-white hover:underline">
                  {phone}
                </a>
              </div>
              <div className="text-zinc-400 text-[11px] pt-1">
                {language === 'de'
                  ? 'Kostenlose Erstberatung (ca. 20 Min. per Telefon oder WhatsApp)'
                  : 'Free discovery consultation (approx. 20 min via Phone or WhatsApp)'}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 space-y-5">
          <p className="text-zinc-400 text-[11px] leading-relaxed">{f.tax_notice}</p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-zinc-400 text-[11px] text-center sm:text-left">
              &copy; {new Date().getFullYear()} Milky BOSS Agency · Yevhen Bondar. {f.rights}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 text-[11px]">
              <button
                type="button"
                onClick={() => onOpenLegal?.('imprint')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {f.imprint}
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal?.('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {f.privacy}
              </button>
              <button
                type="button"
                onClick={() => onOpenCookieSettings?.()}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {language === 'de' ? 'Cookie-Einstellungen' : 'Cookie Settings'}
              </button>
              <a href="#" className="hover:text-white transition-colors">
                {language === 'de' ? 'Nach oben ↑' : 'Back to top ↑'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
