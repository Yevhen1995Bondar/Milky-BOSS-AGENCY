import React from 'react';
import { ArrowRight, ShoppingBag, Bot, TrendingUp, Sparkles, CheckCircle2 } from 'lucide-react';
import { HeroParticleBackground } from './HeroParticleBackground';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onOpenContact: () => void;
  onScrollToPricing: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact, onScrollToPricing }) => {
  const { dict, language } = useLanguage();
  const h = dict.hero;

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      {/* Lightweight interactive particle background (respects reduced motion, starts post-paint) */}
      <HeroParticleBackground />

      {/* Lightweight CSS radial ambient glow (no expensive GPU blur filters) */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(200, 30, 50, 0.16) 0%, rgba(9, 10, 15, 0) 70%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Value Proposition & CTAs (Immediate LCP render, zero opacity/animation delay) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Location & Trust text kicker */}
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-300">
              <span className="text-[#f43f5e]" aria-hidden="true">●</span>
              <span>{h.kicker_service}</span>
              <span className="text-zinc-500" aria-hidden="true">·</span>
              <span className="text-zinc-200">{h.kicker_location}</span>
            </div>

            <h1 className="text-[2rem] sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-display leading-[1.12] text-balance">
              {h.title_part1}
              <span className="bg-gradient-to-r from-white via-zinc-100 to-[#f43f5e] bg-clip-text text-transparent">
                {h.title_highlight}
              </span>
              {h.title_part2}
            </h1>

            <p className="text-lg sm:text-xl text-zinc-300 max-w-2xl font-normal leading-relaxed block">
              {h.subtext}
            </p>

            {/* Core Capability Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-zinc-200">
              {h.checkpoints.map((cp, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#f43f5e] shrink-0" aria-hidden="true" />
                  <span>{cp}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#c81e32] hover:bg-[#b01829] rounded-md transition-colors shadow-lg shadow-[#c81e32]/20 cursor-pointer"
              >
                <span>{h.cta_primary}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onScrollToPricing}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-zinc-100 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-colors cursor-pointer"
              >
                <TrendingUp className="w-4 h-4 text-[#f43f5e]" aria-hidden="true" />
                <span>{h.cta_secondary}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Ecosystem Flow Card (no backdrop-blur for instant first paint) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-white/10 bg-[#11141c] p-6 sm:p-7 shadow-2xl">
              {/* Card Header */}
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-[#f43f5e]" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-wider uppercase text-zinc-200">
                    {h.growth_engine_badge}
                  </span>
                </div>
                <span className="text-xs font-mono text-zinc-400">
                  {h.growth_engine_sub}
                </span>
              </div>

              {/* Flow Diagram */}
              <div className="py-6 space-y-4">
                {/* Step 1: Paid Traffic */}
                <div className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.03] border border-white/5 transition-transform duration-150 hover:translate-x-1 hover:border-[#f43f5e]/40">
                  <div className="w-10 h-10 rounded-lg bg-[#f43f5e]/15 flex items-center justify-center text-[#f43f5e] shrink-0">
                    <TrendingUp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-zinc-400">{h.step1_title}</div>
                    <div className="text-sm font-semibold text-white leading-snug break-words">
                      {h.step1_desc}
                    </div>
                  </div>
                  <span className="text-xs font-mono text-[#f43f5e] font-semibold shrink-0 whitespace-nowrap">
                    {h.step1_badge}
                  </span>
                </div>

                {/* Step 2: Conversion Engine */}
                <div className="flex items-center gap-3.5 sm:gap-4 p-3 rounded-xl bg-white/[0.03] border border-white/5 transition-transform duration-150 hover:translate-x-1 hover:border-[#f43f5e]/40">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                    <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-zinc-400">{h.step2_title}</div>
                    <div className="text-sm font-semibold text-white leading-snug break-words">
                      {h.step2_desc}
                    </div>
                  </div>
                  <span className="text-xs font-mono text-emerald-400 font-semibold shrink-0 whitespace-nowrap">
                    {h.step2_badge}
                  </span>
                </div>

                {/* Step 3: Direct Inquiries */}
                <div className="flex items-center gap-3.5 sm:gap-4 p-3 rounded-xl bg-[#c81e32]/15 border border-[#c81e32]/40 transition-transform duration-150 hover:translate-x-1">
                  <div className="w-10 h-10 rounded-lg bg-[#c81e32] flex items-center justify-center text-white shrink-0">
                    <Bot className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-zinc-300">{h.step3_title}</div>
                    <div className="text-sm font-semibold text-white leading-snug break-words">
                      {h.step3_desc}
                    </div>
                  </div>
                  <span className="text-xs font-mono text-white font-semibold shrink-0 whitespace-nowrap">
                    {h.step3_badge}
                  </span>
                </div>
              </div>

              {/* Bottom Result Highlight */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#f43f5e] shrink-0" aria-hidden="true" />
                  <span>{h.flow_footer_left}</span>
                </span>
                <span className="text-zinc-200 font-semibold whitespace-nowrap">
                  {h.flow_footer_right}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Proof & KPI Strip Below Hero Split */}
        <div className="mt-14 sm:mt-16 pt-10 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <div className="text-2xl sm:text-4xl font-bold font-display text-white tabular-nums tracking-tight">
              {language === 'de' ? '5–7 Tage' : '5–7 Days'}
            </div>
            <div className="text-xs text-zinc-400 mt-1 uppercase tracking-wider">
              {language === 'de' ? 'Startklar bis Launch' : 'Fast Launch Timeline'}
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-4xl font-bold font-display text-white tabular-nums tracking-tight">
              ab 500 €
            </div>
            <div className="text-xs text-zinc-400 mt-1 uppercase tracking-wider">
              {language === 'de' ? 'Festpreise gem. § 19 UStG' : 'Fixed Prices (§ 19 UStG)'}
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-4xl font-bold font-display text-white tabular-nums tracking-tight">
              &lt; 1.0s
            </div>
            <div className="text-xs text-zinc-400 mt-1 uppercase tracking-wider">
              {language === 'de' ? 'Ladezeit auf Smartphones' : 'Mobile Load Speed'}
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-4xl font-bold font-display text-white tabular-nums tracking-tight">
              Köln &amp; NRW
            </div>
            <div className="text-xs text-zinc-400 mt-1 uppercase tracking-wider">
              {language === 'de' ? 'Persönlich vor Ort' : 'Local On-Site Support'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
