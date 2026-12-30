import React, { Suspense, lazy, useState } from 'react';
import { ProjectCaseStudy } from '../types';
import { ArrowUpRight, BookOpen, ExternalLink, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { resolveAssetUrl } from '../utils/assets';

const ProjectModal = lazy(() =>
  import('./ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

interface PortfolioSectionProps {
  onRequestProject: (projectTitle: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onRequestProject }) => {
  const { projects, dict, language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalProject, setActiveModalProject] = useState<ProjectCaseStudy | null>(null);

  const categories = [
    { id: 'all', label: language === 'de' ? 'Alle Projekte' : 'All Projects' },
    { id: 'landingpage', label: language === 'de' ? 'Landingpages & Studios' : 'Landing Pages & Studios' },
    { id: 'smm', label: language === 'de' ? 'SMM & Content' : 'SMM & Content Strategy' },
    { id: 'shopify', label: language === 'de' ? 'Shopify Stores' : 'Shopify Stores' },
    { id: 'corporate', label: language === 'de' ? 'Corporate & Web Apps' : 'Corporate & Web Apps' },
  ].filter((cat) => cat.id === 'all' || projects.some((p) => p.category === cat.id));

  const filteredProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 bg-[#0c0e15] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#f43f5e]">
              {dict.portfolio.tag}
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-white mt-2 tracking-tight">
              {dict.portfolio.heading}
            </h2>
            <p className="text-zinc-400 mt-3 text-base block">
              {dict.portfolio.subtext}
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#141824] rounded-xl border border-white/5 self-start md:self-end">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#c81e32] text-white shadow-sm'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Uniform Project Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group h-full rounded-2xl border border-white/10 bg-[#11141c] overflow-hidden flex flex-col hover:border-[#f43f5e]/50 transition-[border-color,box-shadow] duration-300 shadow-xl"
            >
              {/* Thumbnail Image + Glassmorphism Pills + Holographic Hover Overlay */}
              <div className="relative h-56 shrink-0 overflow-hidden bg-zinc-900">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel={project.linkRel || 'noopener noreferrer nofollow'}
                    aria-label={`${project.title} – ${language === 'de' ? 'Live-Website öffnen' : 'Open live website'}`}
                    className="block w-full h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f43f5e]"
                  >
                    <img
                      src={resolveAssetUrl(project.image)}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      width={640}
                      height={360}
                      className="w-full h-full object-cover object-top scale-105 group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveModalProject(project)}
                    aria-label={`Case Study: ${project.client}`}
                    className="block w-full h-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f43f5e]"
                  >
                    <img
                      src={resolveAssetUrl(project.image)}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      width={640}
                      height={360}
                      className="w-full h-full object-cover object-top scale-105 group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    />
                  </button>
                )}

                {/* Top & Bottom Contrast Scrims */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-transparent" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11141c] via-black/15 to-transparent" />

                {/* Top Glassmorphism Pill & Action Badges */}
                <div className="pointer-events-none absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                  <span className="pointer-events-auto px-3 py-1 rounded-full text-[11px] font-semibold bg-black/65 backdrop-blur-md text-white border border-white/15 truncate max-w-[65%] shadow-lg">
                    {project.categoryLabel}
                  </span>
                  <div className="pointer-events-auto flex items-center gap-1.5 shrink-0">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel={project.linkRel || 'noopener noreferrer nofollow'}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Live-Website: ${project.client}`}
                        className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#c81e32] hover:bg-[#e5253e] text-white shadow-lg shadow-[#c81e32]/40 flex items-center gap-1 transition-colors shrink-0"
                        title={language === 'de' ? 'Live-Website im neuen Tab öffnen' : 'Open live website in new tab'}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-white" aria-hidden="true" />
                        <span>Live</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                    {project.caseStudyPresentation && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveModalProject(project);
                        }}
                        aria-label={`Case Study: ${project.client}`}
                        className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#c81e32] hover:bg-[#e5253e] text-white shadow-lg shadow-[#c81e32]/40 flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                        title={language === 'de' ? 'Interaktive Case Study öffnen' : 'Open interactive Case Study'}
                      >
                        <BookOpen className="w-3 h-3" aria-hidden="true" />
                        <span>Case Study</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Holographic Hover Metric Overlay */}
                {project.hoverMetric && (
                  <div className="pointer-events-none absolute inset-x-3.5 bottom-3 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-[transform,opacity] duration-300">
                    <div className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#0d1018]/90 via-[#1b1020]/85 to-[#0d1018]/90 backdrop-blur-md border border-[#f43f5e]/40 shadow-lg shadow-black/60 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-white truncate">
                        <Sparkles className="w-3.5 h-3.5 text-[#f43f5e] shrink-0" aria-hidden="true" />
                        <span className="truncate">{project.hoverMetric}</span>
                      </span>
                      {project.liveUrl ? (
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-rose-300 shrink-0">
                          {language === 'de' ? 'Live ansehen →' : 'View Live →'}
                        </span>
                      ) : project.caseStudyPresentation ? (
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-rose-300 shrink-0">
                          {language === 'de' ? 'Case öffnen →' : 'Open Case →'}
                        </span>
                      ) : null}
                    </div>
                  </div>
                )}
              </div>

              {/* Content Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-zinc-400 uppercase tracking-wider font-mono">
                    <span>{project.client}</span>
                    <span className="text-zinc-600" aria-hidden="true">·</span>
                    <span className="text-zinc-400 normal-case">{project.location}</span>
                  </div>
                  {project.ownershipBadge && (
                    <div className="mt-1.5">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold tracking-wide border ${
                          project.category === 'smm'
                            ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                            : project.id === 'milkyboss-dog-streetwear'
                              ? 'bg-rose-500/10 text-rose-300 border-rose-500/25'
                              : 'bg-white/[0.06] text-zinc-300 border-white/15'
                        }`}
                      >
                        {project.ownershipBadge}
                      </span>
                    </div>
                  )}

                  {project.liveUrl ? (
                    <h3 className="text-lg font-bold text-white font-display mt-1.5">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel={project.linkRel || 'noopener noreferrer nofollow'}
                        className="group-hover:text-rose-400 hover:underline underline-offset-4 transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>{project.title}</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 shrink-0" aria-hidden="true" />
                      </a>
                    </h3>
                  ) : (
                    <h3 className="text-lg font-bold text-white font-display mt-1.5">
                      <button
                        type="button"
                        onClick={() => setActiveModalProject(project)}
                        className="text-left group-hover:text-rose-400 hover:underline underline-offset-4 transition-colors cursor-pointer"
                      >
                        {project.title}
                      </button>
                    </h3>
                  )}

                  <p className="text-zinc-400 text-xs mt-2.5 line-clamp-2 leading-relaxed block">
                    {project.overview}
                  </p>
                </div>

                {/* Key Metric Highlights */}
                <div className="mt-6 pt-5 border-t border-white/10">
                  <div className="grid grid-cols-2 gap-3">
                    {project.results.slice(0, 2).map((res, i) => (
                      <div key={i}>
                        <div className="text-lg font-bold font-display text-white tabular-nums">
                          {res.value}
                        </div>
                        <div className="text-xs text-zinc-400 truncate">
                          {res.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveModalProject(project)}
                      className="text-xs font-semibold text-zinc-300 hover:text-white hover:underline underline-offset-4 cursor-pointer inline-flex items-center gap-1 shrink-0 transition-colors"
                    >
                      <span>{language === 'de' ? 'Details & Metriken' : 'Case Study & Stack'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel={project.linkRel || 'noopener noreferrer nofollow'}
                          aria-label={`Live-Website öffnen: ${project.client}`}
                          className="text-xs px-2.5 py-1.5 rounded bg-[#c81e32]/20 hover:bg-[#c81e32] text-white border border-[#c81e32]/40 transition-colors inline-flex items-center gap-1 font-medium"
                        >
                          <span>Live</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                      {project.caseStudyPresentation && (
                        <button
                          type="button"
                          onClick={() => setActiveModalProject(project)}
                          aria-label={`Case Study ansehen: ${project.client}`}
                          className="text-xs px-2.5 py-1.5 rounded bg-[#c81e32]/20 hover:bg-[#c81e32] text-white border border-[#c81e32]/40 transition-colors inline-flex items-center gap-1 font-medium cursor-pointer"
                        >
                          <BookOpen className="w-3 h-3" aria-hidden="true" />
                          <span>Case Study</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onRequestProject(project.title)}
                        className="text-xs px-3 py-1.5 rounded bg-white/5 hover:bg-[#c81e32] text-zinc-200 hover:text-white transition-colors cursor-pointer"
                      >
                        {language === 'de' ? 'Anfragen' : 'Inquire'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lazy-Loaded Detail Modal */}
      {activeModalProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={activeModalProject}
            onClose={() => setActiveModalProject(null)}
            onRequestSimilar={onRequestProject}
          />
        </Suspense>
      )}
    </section>
  );
};
