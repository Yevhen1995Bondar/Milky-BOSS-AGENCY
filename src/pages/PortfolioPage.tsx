import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { PortfolioSection } from '../components/PortfolioSection';
import { useLanguage } from '../context/LanguageContext';
import { getRouteMeta } from '../seo/routesMeta';

export const PortfolioPage: React.FC = () => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const routeMeta = getRouteMeta('/projekte/');

  const handleRequestProject = (projectTitle: string) => {
    navigate('/kontakt/', {
      state: {
        service: projectTitle,
        message:
          language === 'de'
            ? `Hallo Milky BOSS Team, ich interessiere mich für ein Projekt ähnlich wie "${projectTitle}". Bitte kontaktieren Sie mich für ein Erstgespräch.`
            : `Hello Milky BOSS Team, I am interested in a project similar to "${projectTitle}". Please get in touch.`,
      },
    });
  };

  return (
    <div className="bg-[#090a0f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        {routeMeta && <Breadcrumb items={routeMeta.breadcrumbs} />}
        <h1 className="sr-only">
          {language === 'de'
            ? 'Projekte & Verifizierte Case Studies | Milky BOSS Agency'
            : 'Projects & Verified Case Studies | Milky BOSS Agency'}
        </h1>
      </div>

      {/* Untouched PortfolioSection (all verified stats, badges, rel policies & opacity: 1) */}
      <PortfolioSection onRequestProject={handleRequestProject} />

      <section className="py-16 bg-[#090a0f] border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-white">
            {language === 'de'
              ? 'Ähnliches Projekt für Ihren Betrieb geplant?'
              : 'Planning a similar project for your business?'}
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/kontakt/"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#c81e32] hover:bg-[#b01829] rounded-md transition-colors"
            >
              <span>{language === 'de' ? 'Projekt unverbindlich anfragen' : 'Request a quote'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/tarife/"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-zinc-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-colors"
            >
              <span>{language === 'de' ? 'Preise & Kalkulator' : 'Pricing & Estimator'}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PortfolioPage;
