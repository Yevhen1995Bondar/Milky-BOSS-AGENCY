import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  CheckCircle,
  ArrowRight,
  MapPin,
  Calendar,
  Clock,
  ExternalLink,
  MessageCircle,
  Sparkles,
  TrendingUp,
  Layers,
  Target,
} from 'lucide-react';
import { ProjectCaseStudy } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { resolveAssetUrl } from '../utils/assets';
import { buildWhatsAppInquiryUrl } from '../utils/pricing';
import { CONTACT_PHONE } from '../data/content';

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onRequestSimilar: (title: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onRequestSimilar,
}) => {
  const { language } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const presentation = project.caseStudyPresentation;
  const ctaTargetService = presentation?.ctaServiceTitle || project.title;
  const ctaButtonLabel =
    presentation?.ctaLabel ||
    (language === 'de' ? 'Ähnliches Projekt anfragen' : 'Inquire Similar Project');

  const whatsappUrl = buildWhatsAppInquiryUrl({
    phone: CONTACT_PHONE,
    language,
    basePackageLabel: `${language === 'de' ? 'Ähnliches Projekt wie' : 'Similar project to'}: ${project.title}`,
  });

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Glassmorphism Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 18 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl bg-[#11141c]/90 backdrop-blur-xl border border-white/15 rounded-2xl shadow-2xl shadow-black/80 overflow-hidden z-10 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 px-4 sm:px-6 py-4 border-b border-white/10 bg-white/[0.03]">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#f43f5e]/15 border border-[#f43f5e]/30 text-[#f43f5e] truncate max-w-full">
                {project.categoryLabel}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-zinc-200 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10">
                <Sparkles className="w-3 h-3 text-[#f43f5e]" aria-hidden="true" />
                <span>{project.ownershipBadge || 'Case Study'}</span>
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              aria-label={language === 'de' ? 'Modal schließen' : 'Close modal'}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content Body */}
          <div className="overflow-y-auto p-5 sm:p-8 space-y-8">
            {/* Title, Header Subtitle (Client · Location) & Metadata Strip */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                {presentation?.headerSubtitle && (
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-rose-300 mb-2">
                    <MapPin className="w-3.5 h-3.5 text-[#f43f5e]" aria-hidden="true" />
                    <span>{presentation.headerSubtitle}</span>
                  </div>
                )}
                <h3
                  id="project-modal-title"
                  className="text-2xl sm:text-3xl font-bold font-display text-white tracking-tight"
                >
                  {project.title}
                </h3>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-3 text-xs text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#f43f5e]" aria-hidden="true" />
                    <span>{project.location}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                    <span>{project.year}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                    <span>
                      {language === 'de' ? `Zeitraum: ${project.duration}` : `Timeline: ${project.duration}`}
                    </span>
                  </span>
                </div>
              </div>

              {project.liveUrl && (
                <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-auto">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel={project.linkRel || 'noopener noreferrer nofollow'}
                    aria-label={`Live-Website öffnen: ${project.client}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-bold uppercase tracking-wider border border-white/15 transition-colors cursor-pointer"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                    <span>{language === 'de' ? 'Live-Website öffnen' : 'Open Live Website'}</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            {/* Structured KPI Highlight Cards (for Case Study Presentations) */}
            {presentation && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4" data-testid="case-study-kpis">
                {presentation.kpiCards.map((kpi, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-md border border-white/15 shadow-lg"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider text-rose-300">
                      <span>{kpi.label}</span>
                      <TrendingUp className="w-3.5 h-3.5 text-[#f43f5e] shrink-0" aria-hidden="true" />
                    </div>
                    <div className="text-lg sm:text-xl font-bold font-display text-white mt-1.5">
                      {kpi.value}
                    </div>
                    {kpi.detail && (
                      <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">{kpi.detail}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Visual Media Showcase */}
            <div className="relative rounded-xl overflow-hidden border border-white/15 bg-black aspect-[16/9] max-h-80">
              <img
                src={resolveAssetUrl(project.image)}
                alt={project.title}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11141c]/80 via-transparent to-transparent" />
            </div>

            {presentation ? (
              /* Structured Bilingual Case Study Breakdown */
              <div className="space-y-6">
                {/* 1. Ausgangslage / Initial Audit */}
                <div className="p-5 sm:p-6 rounded-xl bg-white/[0.04] backdrop-blur-md border border-white/10">
                  <h4 className="text-sm font-bold font-display text-white flex items-center gap-2">
                    <Target className="w-4 h-4 text-[#f43f5e] shrink-0" aria-hidden="true" />
                    <span>{presentation.auditTitle}</span>
                  </h4>
                  <ul className="mt-3.5 space-y-2.5">
                    {presentation.auditPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f43f5e] shrink-0 mt-2" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 2. Strategie & Content-Säulen */}
                <div className="p-5 sm:p-6 rounded-xl bg-white/[0.04] backdrop-blur-md border border-white/10">
                  <h4 className="text-sm font-bold font-display text-white flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#f43f5e] shrink-0" aria-hidden="true" />
                    <span>{presentation.strategyTitle}</span>
                  </h4>
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {presentation.strategyPillars.map((pillar, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-[#0c0e15]/80 border border-white/10"
                      >
                        <div className="text-xs font-bold font-mono text-rose-300">
                          {pillar.title}
                        </div>
                        <p className="text-xs sm:text-sm text-zinc-300 mt-1.5 leading-relaxed">
                          {pillar.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Ergebnisse & Empfehlungen */}
                <div className="p-5 sm:p-6 rounded-xl bg-emerald-950/20 backdrop-blur-md border border-emerald-500/25">
                  <h4 className="text-sm font-bold font-display text-emerald-300 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                    <span>{presentation.resultsTitle}</span>
                  </h4>
                  <p className="text-sm text-zinc-200 mt-2.5 leading-relaxed">
                    {presentation.resultsSummary}
                  </p>
                  <div className="mt-4 pt-4 border-t border-emerald-500/20 grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {project.results.map((res, i) => (
                      <div key={i} className="p-3 rounded-lg bg-black/30 border border-white/10">
                        <div className="text-lg font-bold text-white font-display tabular-nums">
                          {res.value}
                        </div>
                        <div className="text-[11px] text-zinc-400 mt-0.5">{res.label}</div>
                      </div>
                    ))}
                  </div>
                  <ul className="mt-4 space-y-2">
                    {presentation.recommendations.map((rec, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                        <ArrowRight className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-1" aria-hidden="true" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              /* Standard Web / Shopify / Corporate Breakdown */
              <>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
                    {language === 'de' ? 'Projektdetails & Features:' : 'Project Scope & Features:'}
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {project.results.map((res, i) => (
                      <div key={i} className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                        <div className="text-2xl font-bold text-white font-display tabular-nums">
                          {res.value}
                        </div>
                        <div className="text-xs text-zinc-400 mt-1">{res.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-5 rounded-xl bg-red-950/15 border border-red-900/30">
                    <h5 className="text-sm font-bold text-red-200 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#f43f5e]" aria-hidden="true" />
                      {language === 'de' ? 'Ausgangslage & Herausforderung' : 'Initial Problem & Challenge'}
                    </h5>
                    <p className="text-sm text-zinc-300 mt-2 leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-emerald-950/15 border border-emerald-900/30">
                    <h5 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                      {language === 'de' ? 'Milky BOSS Lösung & Umsetzung' : 'Milky BOSS Solution & Architecture'}
                    </h5>
                    <p className="text-sm text-zinc-300 mt-2 leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                </div>
              </>
            )}

            {/* Performance Analytics Showcase */}
            {project.metricsImage && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
                  {language === 'de'
                    ? 'Detaillierter 60-Tage Performance-Report (Reels & Reach):'
                    : 'Detailed 60-Day Performance Audit (Reels & Reach):'}
                </h4>
                <div className="relative rounded-xl overflow-hidden border border-white/15 bg-black aspect-[16/9] max-h-96 shadow-lg">
                  <img
                    src={resolveAssetUrl(project.metricsImage)}
                    alt={`${project.client} Performance Report`}
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                </div>
              </div>
            )}

            {/* Tech Stack / Methodik */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                {presentation
                  ? language === 'de'
                    ? 'Eingesetzte Methodik & Werkzeuge:'
                    : 'Methodology & Stack:'
                  : language === 'de'
                    ? 'Eingesetzte Technologien & Integrationen:'
                    : 'Tech Stack & Integrations:'}
              </h4>

              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1.5 rounded-md bg-white/[0.06] border border-white/10 text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Action */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-4 border-t border-white/10 bg-white/[0.03]">
            <span className="text-xs text-zinc-400 hidden lg:inline">
              {language === 'de'
                ? 'Möchten Sie ein vergleichbares Ergebnis für Ihr Unternehmen?'
                : 'Looking for comparable results for your business?'}
            </span>
            <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2 text-xs font-medium text-zinc-300 hover:text-white cursor-pointer transition-colors"
              >
                {language === 'de' ? 'Schließen' : 'Close'}
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs uppercase tracking-wider font-semibold text-emerald-300 bg-emerald-600/15 hover:bg-emerald-600/25 border border-emerald-500/30 rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  onRequestSimilar(ctaTargetService);
                  onClose();
                }}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs uppercase tracking-wider font-semibold text-white bg-[#c81e32] hover:bg-[#b01829] rounded-md transition-colors cursor-pointer shadow-lg shadow-[#c81e32]/25"
              >
                <span>{ctaButtonLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
