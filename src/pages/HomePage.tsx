import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Hero } from '../components/Hero';
import { Marquee } from '../components/Marquee';
import { ServicesSection } from '../components/ServicesSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { FaqSection } from '../components/FaqSection';
import { useLanguage } from '../context/LanguageContext';
import { resolveAssetUrl } from '../utils/assets';

export const HomePage: React.FC = () => {
  const { projects, language } = useLanguage();
  const navigate = useNavigate();

  const handleOpenContact = () => navigate('/kontakt/');
  const handleGoToPricing = () => navigate('/tarife/');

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

  // Show a concise featured preview of 3 verified projects (all opacity: 1)
  const featuredProjects = projects.slice(0, 3);

  const pricingPreview = [
    {
      name: language === 'de' ? 'Web-Start Landingpage' : 'Web-Start Landing Page',
      price: '500 €',
      timeline: language === 'de' ? '5–7 Werktage' : '5–7 business days',
      to: '/leistungen/webdesign-koeln/',
      points:
        language === 'de'
          ? ['Mobile-First Design & deutsche Texte', '1-Klick WhatsApp & Formular', 'Google Maps & DSGVO-Einbindung']
          : ['Mobile-first design & clear copy', '1-click WhatsApp & form', 'Google Maps & GDPR setup'],
    },
    {
      name: language === 'de' ? 'Website + Google Ads Start' : 'Website + Google Ads Start',
      price: '750 €',
      timeline: language === 'de' ? '7–10 Werktage' : '7–10 business days',
      recommended: true,
      to: '/leistungen/google-meta-ads-koeln/',
      points:
        language === 'de'
          ? ['Komplette Landingpage inklusive', 'Bis zu 15 lokale Keywords', 'Conversion-Tracking & Umkreis-Targeting']
          : ['Full landing page included', 'Up to 15 local keywords', 'Conversion tracking & radius targeting'],
    },
    {
      name: language === 'de' ? 'Shopify Onlineshop Setup' : 'Shopify Online Store Setup',
      price: 'ab 950 €',
      timeline: language === 'de' ? '7–12 Werktage' : '7–12 business days',
      to: '/leistungen/shopify-onlineshop/',
      points:
        language === 'de'
          ? ['Bis zu 15 Produkte & Kategorien', 'PayPal, Klarna & Stripe Setup', 'Google Merchant XML/CSV Feed-Sync']
          : ['Up to 15 products & collections', 'PayPal, Klarna & Stripe setup', 'Google Merchant XML/CSV feed sync'],
    },
  ];

  return (
    <div className="bg-[#090a0f]">
      {/* 1. Hero (eager above-the-fold) */}
      <Hero onOpenContact={handleOpenContact} onScrollToPricing={handleGoToPricing} />

      {/* 2. Tech & Partner Marquee */}
      <Marquee />

      {/* 3. Interactive Services Overview (all 5 panels mounted in DOM) */}
      <ServicesSection onSelectService={handleSelectService} />

      {/* Compact Link to full Services Hub */}
      <div className="bg-[#090a0f] pb-14 -mt-10 text-center">
        <Link
          to="/leistungen/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#f43f5e] hover:text-white transition-colors underline underline-offset-4"
        >
          <span>
            {language === 'de'
              ? 'Alle 5 Leistungen & Vergleich im Detail ansehen'
              : 'Explore all 5 services & comparison'}
          </span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      {/* 4. Featured Portfolio Preview (links to full /projekte/) */}
      <section id="projects-preview" className="py-20 bg-[#0c0e15] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#f43f5e]">
                {language === 'de' ? 'AUSGEWÄHLTE REFERENZEN' : 'FEATURED PROJECTS'}
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-display text-white mt-2 tracking-tight">
                {language === 'de'
                  ? 'Echte Projekte & verifizierte Case Studies.'
                  : 'Real projects & verified case studies.'}
              </h2>
            </div>
            <Link
              to="/projekte/"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-wider font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-colors self-start sm:self-auto whitespace-nowrap"
            >
              <span>{language === 'de' ? 'Alle Projekte ansehen' : 'View all projects'}</span>
              <ArrowRight className="w-4 h-4 text-[#f43f5e]" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                to="/projekte/"
                className="group rounded-2xl border border-white/10 bg-[#11141c] overflow-hidden flex flex-col hover:border-[#f43f5e]/50 transition-colors shadow-xl"
              >
                <div className="relative h-48 overflow-hidden bg-zinc-900">
                  <img
                    src={resolveAssetUrl(project.image)}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    width={640}
                    height={360}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11141c] via-black/15 to-transparent" />
                  {project.ownershipBadge && (
                    <span className="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-md bg-black/75 border border-white/15 text-zinc-100">
                      {project.ownershipBadge}
                    </span>
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#f43f5e] font-semibold">
                      {project.categoryLabel}
                    </div>
                    <h3 className="text-lg font-bold font-display text-white mt-1 group-hover:text-[#f43f5e] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1.5 line-clamp-2 leading-relaxed">
                      {project.overview}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-white/5">
                    {project.results.slice(0, 2).map((res) => (
                      <div key={res.label} className="text-[11px] text-zinc-300">
                        <span className="font-semibold text-white">{res.value}</span>{' '}
                        <span className="text-zinc-400">{res.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Honest 4-Step Process & Trust Bar (#process) */}
      <TestimonialsSection />

      {/* 6. Compact Pricing Summary */}
      <section className="py-20 bg-[#0c0e15] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#f43f5e]">
                {language === 'de' ? 'TRANSPARENTE FESTPREISE (§ 19 USTG)' : 'FIXED PRICING (§ 19 USTG)'}
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-display text-white mt-2 tracking-tight">
                {language === 'de'
                  ? 'Klare Pakete ohne Abo-Zwang.'
                  : 'Clear packages with no lock-in.'}
              </h2>
            </div>
            <Link
              to="/tarife/"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-wider font-semibold text-white bg-[#c81e32] hover:bg-[#b01829] rounded-md transition-colors self-start sm:self-auto whitespace-nowrap"
            >
              <span>{language === 'de' ? 'Zum Live-Kalkulator' : 'Open Live Estimator'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingPreview.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-6 border flex flex-col justify-between gap-5 ${
                  plan.recommended
                    ? 'border-[#c81e32] bg-[#141824] shadow-lg shadow-[#c81e32]/10'
                    : 'border-white/10 bg-[#11141c]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold font-display text-white">{plan.name}</h3>
                    <span className="text-xs text-zinc-400 whitespace-nowrap">{plan.timeline}</span>
                  </div>
                  <div className="text-3xl font-bold font-display text-white tabular-nums">
                    {plan.price}
                  </div>
                  <ul className="space-y-2.5 text-xs text-zinc-300">
                    {plan.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#f43f5e] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  to={plan.to}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs uppercase tracking-wider font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-colors"
                >
                  <span>{language === 'de' ? 'Details ansehen' : 'View details'}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ Preview (all 5 mounted in DOM) */}
      <FaqSection />

      {/* 8. Compact Final CTA Band */}
      <section className="py-16 bg-[#0c0e15] border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="text-2xl sm:text-4xl font-bold font-display text-white">
            {language === 'de'
              ? 'Lassen Sie uns Ihr Projekt unverbindlich besprechen.'
              : 'Let’s discuss your project with zero obligation.'}
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto">
            {language === 'de'
              ? 'Kostenloses Erstgespräch (ca. 15 Min.) per Telefon oder WhatsApp direkt mit Ihrem Ansprechpartner in Köln.'
              : 'Free 15-minute discovery call via phone or WhatsApp directly with our team in Cologne.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/kontakt/"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#c81e32] hover:bg-[#b01829] rounded-md transition-colors"
            >
              <span>{language === 'de' ? 'Jetzt Projekt anfragen' : 'Request a quote'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/ueber-uns/"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-zinc-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-colors"
            >
              <span>{language === 'de' ? 'Team Köln kennenlernen' : 'Meet our Cologne team'}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
