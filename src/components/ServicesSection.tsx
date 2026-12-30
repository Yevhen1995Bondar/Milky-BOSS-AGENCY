import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Target, BarChart3, Bot, Check, ArrowRight, Megaphone, Share2, Compass, Camera } from 'lucide-react';
import { ServiceItem } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { SERVICE_ROUTE_MAP } from '../data/servicePages';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const { services, dict, language } = useLanguage();
  const [activeServiceId, setActiveServiceId] = useState<string>(services[0].id);

  const activeService = services.find((s) => s.id === activeServiceId) || services[0];

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'shopify':
        return <ShoppingBag className="w-5 h-5" />;
      case 'landingpage':
        return <Target className="w-5 h-5" />;
      case 'photo-video':
        return <Camera className="w-5 h-5" />;
      case 'meta-ads':
        return <Megaphone className="w-5 h-5" />;
      case 'social-audit':
        return <Share2 className="w-5 h-5" />;
      case 'strategic-analysis':
        return <Compass className="w-5 h-5" />;
      case 'crm-ai':
        return <Bot className="w-5 h-5" />;
      default:
        return <BarChart3 className="w-5 h-5" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-[#090a0f] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#f43f5e]">
            {dict.services_section.tag}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-white mt-2 tracking-tight">
            {dict.services_section.heading}
          </h2>
          <p className="text-zinc-400 mt-4 text-base sm:text-lg leading-relaxed block">
            {dict.services_section.subtext}
          </p>
        </div>

        {/* Interactive Service Switcher & Bento Presentation */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Service Selector Tabs */}
          <div className="lg:col-span-5 space-y-3" role="tablist" aria-label={dict.services_section.heading}>
            {services.map((service: ServiceItem) => {
              const isActive = service.id === activeServiceId;
              return (
                <button
                  key={service.id}
                  id={`service-tab-${service.id}`}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`service-panel-${service.id}`}
                  type="button"
                  onClick={() => setActiveServiceId(service.id)}
                  className={`w-full text-left p-5 rounded-xl border transition-colors duration-200 flex items-start gap-4 cursor-pointer relative overflow-hidden ${
                    isActive
                      ? 'bg-white/[0.07] border-[#c81e32] shadow-lg shadow-[#c81e32]/10'
                      : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04] hover:border-white/10'
                  }`}
                >
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#f43f5e]" />
                  )}
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? 'bg-[#c81e32] text-white shadow-md'
                        : 'bg-white/5 text-zinc-400'
                    }`}
                  >
                    {getServiceIcon(service.id)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-zinc-400">
                        {service.number}
                      </span>
                    </div>
                    <div
                      className={`text-base font-semibold mt-1 transition-colors block ${
                        isActive ? 'text-white' : 'text-zinc-200'
                      }`}
                    >
                      {service.title}
                    </div>
                    <p className="text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed block">
                      {service.shortDescription}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Detailed Deep-Dive Panels (all 5 mounted in DOM for SEO; inactive hidden via CSS) */}
          <div className="lg:col-span-7 min-w-0">
            {services.map((service: ServiceItem) => {
              const isActive = service.id === activeService.id;
              return (
                <div
                  key={service.id}
                  id={`service-panel-${service.id}`}
                  role="tabpanel"
                  aria-labelledby={`service-tab-${service.id}`}
                  hidden={!isActive}
                  className={
                    isActive
                      ? 'rounded-2xl border border-white/10 bg-[#11141c] p-6 sm:p-9 shadow-2xl relative min-w-0'
                      : 'hidden'
                  }
                >
                  {/* Metric Highlight Header */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f43f5e]/10 border border-[#f43f5e]/30 text-xs font-semibold text-[#f43f5e] mb-6 max-w-full">
                    <span className="shrink-0" aria-hidden="true">●</span>
                    <span className="break-words">{service.metricsHighlight}</span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold font-display text-white mb-4 block">
                      {service.title}
                    </h3>
                    <p className="text-zinc-300 leading-relaxed text-base block">
                      {service.fullDescription}
                    </p>
                  </div>

                  {/* Deliverables */}
                  <div className="mt-8">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                      {dict.services_section.deliverables_label}
                    </h4>
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-sm text-zinc-200">
                          <Check className="w-4 h-4 text-[#f43f5e] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack & Target audience */}
                  <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:flex-wrap sm:items-end justify-between gap-5 min-w-0">
                    <div className="min-w-0 flex-1">
                      <div className="text-xs text-zinc-400 font-medium">
                        {language === 'de' ? 'Leistungsfokus:' : 'Key Focus:'}
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0 self-start sm:self-auto">
                      {SERVICE_ROUTE_MAP[service.id] && (
                        <Link
                          to={SERVICE_ROUTE_MAP[service.id]}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs uppercase tracking-wider font-semibold text-zinc-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-colors whitespace-nowrap"
                        >
                          <span>{language === 'de' ? 'Mehr Infos' : 'Details'}</span>
                        </Link>
                      )}

                      <button
                        type="button"
                        onClick={() => onSelectService(service.title)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs uppercase tracking-wider font-semibold text-white bg-[#c81e32] hover:bg-[#b01829] rounded-md transition-colors shrink-0 whitespace-nowrap cursor-pointer"
                      >
                        <span>{dict.services_section.details_cta}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
