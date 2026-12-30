import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ServicesSection } from '../components/ServicesSection';
import { useLanguage } from '../context/LanguageContext';
import { SERVICE_PAGE_LIST } from '../data/servicePages';
import { getRouteMeta } from '../seo/routesMeta';

export const ServicesPage: React.FC = () => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const routeMeta = getRouteMeta('/leistungen/');

  const handleSelectService = (serviceTitle: string) => {
    navigate('/kontakt/', {
      state: {
        service: serviceTitle,
        message:
          language === 'de'
            ? `Hallo Milky BOSS Team, ich interessiere mich für das Leistungsfeld "${serviceTitle}". Bitte kontaktieren Sie mich für ein unverbindliches Erstgespräch.`
            : `Hello Milky BOSS Team, I am interested in "${serviceTitle}". Please contact me for a free introductory consultation.`,
      },
    });
  };

  return (
    <div className="bg-[#090a0f]">
      {/* Hub Header */}
      <section className="pt-12 pb-10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {routeMeta && <Breadcrumb items={routeMeta.breadcrumbs} className="mb-6" />}
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#f43f5e]">
              {language === 'de' ? 'LEISTUNGEN · KÖLN & NRW' : 'SERVICES · COLOGNE & NRW'}
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold font-display text-white leading-[1.12] tracking-tight">
              {language === 'de'
                ? 'Alle Leistungen mit klaren Festpreisen (§ 19 UStG).'
                : 'All services with transparent fixed pricing (§ 19 UStG).'}
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              {language === 'de'
                ? 'Wählen Sie den passenden Baustein – von der schnellen Landingpage über Shopify Onlineshops bis zu lokalen Ads, Vor-Ort-Shootings und Social-Media-Strategie.'
                : 'Pick the exact module you need—from fast landing pages and Shopify stores to local ads, on-site shoots, and social media strategy.'}
            </p>
          </div>

          {/* 5 Dedicated Service Cards */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_PAGE_LIST.map((service) => (
              <Link
                key={service.slug}
                to={service.routePath}
                className="group rounded-2xl border border-white/10 bg-[#11141c] p-6 hover:border-[#f43f5e]/50 transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#f43f5e]">{service.cardPrice[language]}</span>
                    <span className="text-zinc-400">{service.cardTimeline[language]}</span>
                  </div>
                  <h2 className="text-xl font-bold font-display text-white group-hover:text-[#f43f5e] transition-colors">
                    {service.cardTitle[language]}
                  </h2>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {service.cardSummary[language]}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-200 group-hover:text-white">
                  <span>{language === 'de' ? 'Details ansehen' : 'View details'}</span>
                  <ArrowRight className="w-4 h-4 text-[#f43f5e]" aria-hidden="true" />
                </div>
              </Link>
            ))}

            {/* Calculator Link Card */}
            <Link
              to="/tarife/"
              className="group rounded-2xl border border-[#c81e32]/40 bg-[#c81e32]/10 p-6 hover:border-[#f43f5e] transition-colors flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#f43f5e]">
                  {language === 'de' ? 'Live-Kalkulator' : 'Live Estimator'}
                </span>
                <h2 className="text-xl font-bold font-display text-white">
                  {language === 'de' ? 'Pakete kombinieren & Preis berechnen' : 'Combine packages & calculate'}
                </h2>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {language === 'de'
                    ? 'Stellen Sie Website, Ads, Shooting oder Strategie flexibel zusammen und senden Sie uns Ihre Wunschauswahl direkt per Formular oder WhatsApp.'
                    : 'Mix website, ads, shoot, or strategy modules and send your exact selection directly via form or WhatsApp.'}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white">
                <span>{language === 'de' ? 'Zu Tarifen & Kalkulator' : 'Go to Pricing'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Full Mounted Interactive Services Detail Section */}
      <ServicesSection onSelectService={handleSelectService} />

      {/* Compact Comparison Table */}
      <section className="py-16 bg-[#0c0e15] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-white">
            {language === 'de' ? 'Schnellvergleich unserer Pakete' : 'Quick Package Comparison'}
          </h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-[#11141c]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-zinc-400">
                <tr>
                  <th className="py-4 px-5">{language === 'de' ? 'Leistung' : 'Service'}</th>
                  <th className="py-4 px-5">{language === 'de' ? 'Preis (§ 19 UStG)' : 'Price (§ 19 UStG)'}</th>
                  <th className="py-4 px-5">{language === 'de' ? 'Dauer' : 'Timeline'}</th>
                  <th className="py-4 px-5">{language === 'de' ? 'Eigentum' : 'Ownership'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-zinc-200">
                {SERVICE_PAGE_LIST.map((service) => (
                  <tr key={service.slug} className="hover:bg-white/[0.02]">
                    <td className="py-4 px-5 font-semibold text-white">
                      <Link to={service.routePath} className="hover:text-[#f43f5e] transition-colors">
                        {service.cardTitle[language]}
                      </Link>
                    </td>
                    <td className="py-4 px-5 tabular-nums">{service.cardPrice[language]}</td>
                    <td className="py-4 px-5 text-zinc-300">{service.cardTimeline[language]}</td>
                    <td className="py-4 px-5">
                      <span className="inline-flex items-center gap-1.5 text-emerald-400 text-xs font-medium">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        {language === 'de' ? '100 % beim Kunden' : '100% client-owned'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
