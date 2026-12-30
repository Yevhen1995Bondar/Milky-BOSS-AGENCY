import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { FaqSection } from '../components/FaqSection';
import { useLanguage } from '../context/LanguageContext';
import { getRouteMeta } from '../seo/routesMeta';

export const FaqPage: React.FC = () => {
  const { language } = useLanguage();
  const routeMeta = getRouteMeta('/faq/');

  return (
    <div className="bg-[#090a0f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {routeMeta && <Breadcrumb items={routeMeta.breadcrumbs} />}
        <h1 className="sr-only">
          {language === 'de'
            ? 'Häufige Fragen (FAQ) | Milky BOSS Agency Köln'
            : 'Frequently Asked Questions (FAQ) | Milky BOSS Agency'}
        </h1>
      </div>

      {/* All 5 FAQ answers stay mounted in DOM */}
      <FaqSection />

      <section className="py-16 bg-[#0c0e15] border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-white">
            {language === 'de'
              ? 'Ihre Frage war nicht dabei?'
              : 'Didn’t find your question?'}
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            {language === 'de'
              ? 'Schreiben Sie uns kurz per Formular oder WhatsApp – wir antworten werktags meist innerhalb von 1–2 Stunden.'
              : 'Reach out via form or WhatsApp—we typically reply within 1–2 business hours.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/kontakt/"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#c81e32] hover:bg-[#b01829] rounded-md transition-colors"
            >
              <span>{language === 'de' ? 'Kontakt aufnehmen' : 'Contact us'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/tarife/"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-zinc-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-colors"
            >
              <span>{language === 'de' ? 'Tarife & Kalkulator' : 'Pricing & Estimator'}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FaqPage;
