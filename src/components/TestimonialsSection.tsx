import React from 'react';
import { CheckCircle2, Gauge, MessageCircle, ShieldCheck, Receipt } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const TestimonialsSection: React.FC = () => {
  const { dict } = useLanguage();
  const process = dict.process;

  const trustIcons = [ShieldCheck, Receipt, Gauge, MessageCircle];

  return (
    <section
      id="process"
      className="py-24 bg-[#090a0f] border-t border-white/10 relative overflow-hidden"
    >
      {/* Lightweight CSS radial lighting */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(200, 30, 50, 0.12) 0%, rgba(9, 10, 15, 0) 70%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#f43f5e]">
            {process.tag}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-white mt-2 tracking-tight">
            {process.heading}
          </h2>
          <p className="text-zinc-400 mt-3 text-base block">
            {process.subtext}
          </p>
        </div>

        {/* 4 Numbered Process Steps */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {process.steps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-white/10 bg-[#11141c] p-6 sm:p-7 flex flex-col justify-between shadow-xl hover:border-[#f43f5e]/40 transition-colors"
            >
              <div>
                <div className="text-sm font-mono font-bold text-[#f43f5e] tracking-wider">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold font-display text-white mt-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Compact 4-Item Verifiable Trust Bar */}
        <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {process.trust.map((label, idx) => {
            const Icon = trustIcons[idx] || CheckCircle2;
            return (
              <div
                key={label}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#11141c]/80 px-4 py-3.5 text-xs sm:text-[13px] font-medium text-zinc-200"
              >
                <Icon className="w-4 h-4 text-[#f43f5e] shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
