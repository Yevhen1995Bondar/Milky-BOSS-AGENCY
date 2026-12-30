import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { AboutSection } from '../components/AboutSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { useLanguage } from '../context/LanguageContext';
import { getRouteMeta } from '../seo/routesMeta';

export const AboutPage: React.FC = () => {
  const { language } = useLanguage();
  const routeMeta = getRouteMeta('/ueber-uns/');

  return (
    <div className="bg-[#090a0f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {routeMeta && <Breadcrumb items={routeMeta.breadcrumbs} />}
        <h1 className="sr-only">
          {language === 'de'
            ? 'Über Milky BOSS Agency Köln – Yevhen Bondar & Team'
            : 'About Milky BOSS Agency Cologne – Yevhen Bondar & Team'}
        </h1>
      </div>

      <AboutSection />

      {/* Honest 4-step workflow & 4 verifiable trust facts (#process) */}
      <TestimonialsSection />

      <section className="py-16 bg-[#0c0e15] border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-white">
            {language === 'de'
              ? 'Direktkontakt in Köln statt anonymem Callcenter.'
              : 'Direct contact in Cologne—no anonymous call center.'}
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/kontakt/"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#c81e32] hover:bg-[#b01829] rounded-md transition-colors"
            >
              <span>{language === 'de' ? 'Gespräch vereinbaren' : 'Book a call'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/projekte/"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-zinc-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-colors"
            >
              <span>{language === 'de' ? 'Referenzen ansehen' : 'View projects'}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
