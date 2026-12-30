import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { useLanguage } from '../context/LanguageContext';
import { SERVICE_PAGES, ServicePageSlug } from '../data/servicePages';
import { getRouteMeta } from '../seo/routesMeta';
import { CONTACT_PHONE } from '../data/content';

interface ServiceDetailPageProps {
  serviceSlug: ServicePageSlug;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ serviceSlug }) => {
  const { language } = useLanguage();
  const navigate = useNavigate();

  const config = SERVICE_PAGES[serviceSlug];
  const copy = config.content[language];
  const routeMeta = getRouteMeta(config.routePath);

  const cleanPhone = CONTACT_PHONE.replace(/[^\d+]/g, '');
  const whatsappNumber = cleanPhone.replace(/^\+/, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    language === 'de'
      ? `Hallo Milky BOSS Team, ich interessiere mich für: ${copy.prefillService}. Bitte um kurze Rückmeldung.`
      : `Hello Milky BOSS Team, I am interested in: ${copy.prefillService}. Please get in touch.`
  )}`;

  const handleInquiry = () => {
    navigate('/kontakt/', {
      state: {
        service: copy.prefillService,
        budget: copy.prefillBudget,
        total: copy.prefillTotal,
        message:
          language === 'de'
            ? `Hallo Milky BOSS Team, ich interessiere mich für "${copy.prefillService}". Bitte kontaktieren Sie mich für ein kostenloses Erstgespräch.`
            : `Hello Milky BOSS Team, I am interested in "${copy.prefillService}". Please contact me for a free consultation.`,
      },
    });
  };

  return (
    <div className="bg-[#090a0f]">
      {/* Hero Band */}
      <section className="py-12 sm:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {routeMeta && <Breadcrumb items={routeMeta.breadcrumbs} className="mb-6" />}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#f43f5e]">
                {copy.eyebrow}
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold font-display text-white leading-[1.12] tracking-tight text-balance">
                {copy.h1}
              </h1>
              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-3xl">
                {copy.lead}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleInquiry}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#c81e32] hover:bg-[#b01829] rounded-md transition-colors cursor-pointer"
                >
                  <span>{copy.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-zinc-100 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <Link
                  to="/tarife/"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors underline underline-offset-4"
                >
                  {language === 'de' ? 'Alle Preise & Kalkulator' : 'All pricing & calculator'}
                </Link>
              </div>
            </div>

            {/* Key Facts Card */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-white/10 bg-[#11141c] p-6 space-y-5 shadow-2xl">
                <div className="pb-4 border-b border-white/10">
                  <div className="text-xs uppercase tracking-wider text-zinc-400">
                    {copy.priceLabel}
                  </div>
                  <div className="text-3xl sm:text-4xl font-bold font-display text-white mt-1 tabular-nums">
                    {copy.priceValue}
                  </div>
                  <p className="text-xs text-zinc-400 mt-1.5">{copy.priceNote}</p>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#f43f5e] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-zinc-400">{copy.timelineLabel}</div>
                    <div className="text-sm font-semibold text-white">{copy.timelineValue}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {language === 'de'
                      ? '100 % Eigentum an Domain, Website & Werbekonten. Kein Callcenter, direkter Kontakt in Köln.'
                      : '100% ownership of your domain, site & ad accounts. Direct contact in Cologne.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & Highlights */}
      <section className="py-16 sm:py-20 bg-[#0c0e15] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-white">
                {copy.deliverablesTitle}
              </h2>
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {copy.deliverables.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#11141c] p-4 text-sm text-zinc-200 leading-relaxed"
                  >
                    <Check className="w-4 h-4 text-[#f43f5e] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
                  {copy.highlightsTitle}
                </h2>
                <div className="mt-4 space-y-3">
                  {copy.highlights.map((hl, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-white/10 bg-[#11141c] p-4"
                    >
                      <h3 className="text-sm font-semibold text-white">{hl.title}</h3>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{hl.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#141824] p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#f43f5e]">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.idealForTitle}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {copy.idealFor.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-zinc-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed pt-1">{copy.regionNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proof / Cross-Links (when available) */}
      {copy.proofSection && (
        <section className="py-14 bg-[#090a0f] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold font-display text-white">
                {copy.proofSection.title}
              </h2>
              <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                {copy.proofSection.description}
              </p>
            </div>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {copy.proofSection.links.map((item) =>
                item.external ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel={item.rel || 'noopener noreferrer'}
                    className="group rounded-xl border border-white/10 bg-[#11141c] p-5 hover:border-[#f43f5e]/50 transition-colors flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-semibold text-white group-hover:text-[#f43f5e] transition-colors">
                        {item.label}
                      </span>
                      <ExternalLink className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" aria-hidden="true" />
                    </div>
                    <span className="text-xs text-zinc-400">{item.meta}</span>
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    to={item.href}
                    className="group rounded-xl border border-white/10 bg-[#11141c] p-5 hover:border-[#f43f5e]/50 transition-colors flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-semibold text-white group-hover:text-[#f43f5e] transition-colors">
                        {item.label}
                      </span>
                      <ArrowRight className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" aria-hidden="true" />
                    </div>
                    <span className="text-xs text-zinc-400">{item.meta}</span>
                  </Link>
                )
              )}
            </div>
          </div>
        </section>
      )}

      {/* Local Service FAQ (all answers mounted in DOM) */}
      <section className="py-16 bg-[#0c0e15] border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-white">
            {copy.faqTitle}
          </h2>
          <div className="mt-8 space-y-4">
            {copy.faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl border border-white/10 bg-[#11141c] p-5 sm:p-6"
              >
                <h3 className="text-base font-semibold text-white font-display">{faq.q}</h3>
                <p className="text-sm text-zinc-300 leading-relaxed mt-2">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="py-16 bg-[#090a0f]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-white">
            {language === 'de'
              ? 'Bereit für ein unverbindliches Erstgespräch (15 Min.)?'
              : 'Ready for a free 15-minute discovery call?'}
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto">
            {language === 'de'
              ? 'Senden Sie uns kurz Ihre Eckdaten – wir melden uns werktags meist innerhalb von 1–2 Stunden direkt aus Köln.'
              : 'Send over a quick summary of your project—we typically respond within 1–2 business hours directly from Cologne.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleInquiry}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#c81e32] hover:bg-[#b01829] rounded-md transition-colors cursor-pointer"
            >
              <span>{copy.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <Link
              to="/leistungen/"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-zinc-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-colors"
            >
              <span>{language === 'de' ? 'Alle Leistungen ansehen' : 'All services'}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetailPage;
