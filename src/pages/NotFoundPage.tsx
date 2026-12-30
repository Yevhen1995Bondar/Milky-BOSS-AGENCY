import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Home } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';

export const NotFoundPage: React.FC = () => {
  const { language } = useLanguage();
  const location = useLocation();

  usePageMeta(location.pathname, {
    title: 'Seite nicht gefunden (404) | Milky BOSS Agency',
    description:
      'Die angeforderte Seite wurde nicht gefunden. Zurück zur Startseite, unseren Leistungen oder direkt zum Kontakt.',
    noIndex: true,
  });

  return (
    <section className="py-24 sm:py-32 bg-[#090a0f]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="text-xs font-semibold uppercase tracking-widest text-[#f43f5e]">
          404 · {language === 'de' ? 'NICHT GEFUNDEN' : 'NOT FOUND'}
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold font-display text-white tracking-tight">
          {language === 'de'
            ? 'Diese Seite existiert leider nicht.'
            : 'This page could not be found.'}
        </h1>
        <p className="text-base text-zinc-400 leading-relaxed max-w-xl mx-auto">
          {language === 'de'
            ? 'Möglicherweise wurde der Link geändert oder die Adresse enthält einen Tippfehler. Hier geht es direkt zu den wichtigsten Bereichen.'
            : 'The link may have moved or contains a typo. Jump straight to our main pages below.'}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#c81e32] hover:bg-[#b01829] rounded-md transition-colors"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>{language === 'de' ? 'Zur Startseite' : 'Back to home'}</span>
          </Link>
          <Link
            to="/leistungen/"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-zinc-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-colors"
          >
            <span>{language === 'de' ? 'Leistungen' : 'Services'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/kontakt/"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-zinc-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-colors"
          >
            <span>{language === 'de' ? 'Kontakt' : 'Contact'}</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFoundPage;
