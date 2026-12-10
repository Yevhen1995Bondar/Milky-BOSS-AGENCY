import React from 'react';
import { Code2, Palette, Camera, MessageCircle, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_PHONE } from '../data/content';

export const AboutSection: React.FC = () => {
  const { language, dict } = useLanguage();
  const a = dict.about;

  const waNumber = CONTACT_PHONE.replace(/[^\d]/g, '');
  const waMessage = encodeURIComponent(
    language === 'de'
      ? 'Hallo Yevhen & Team, ich möchte gerne über mein Projekt sprechen.'
      : 'Hello Yevhen & Team, I would like to discuss my project.'
  );
  const waHref = `https://wa.me/${waNumber}?text=${waMessage}`;

  const teamCards = [
    {
      id: 'yevhen',
      kicker: a.card1_kicker,
      title: a.card1_title,
      desc: a.card1_desc,
      icon: Code2,
      highlight: true,
    },
    {
      id: 'design',
      kicker: a.card2_kicker,
      title: a.card2_title,
      desc: a.card2_desc,
      icon: Palette,
      highlight: false,
    },
    {
      id: 'content',
      kicker: a.card3_kicker,
      title: a.card3_title,
      desc: a.card3_desc,
      icon: Camera,
      highlight: false,
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#090a0f] relative overflow-hidden">
      {/* Lightweight ambient accent glow */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at center, rgba(200, 30, 50, 0.1) 0%, rgba(9, 10, 15, 0) 70%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#f43f5e]">
            {a.tag}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-white mt-2 tracking-tight text-balance">
            {a.heading}
          </h2>
          <p className="text-zinc-300 mt-4 text-base sm:text-lg leading-relaxed block">
            {a.intro}
          </p>
        </div>

        {/* 3 Team Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {teamCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className={`p-6 sm:p-7 rounded-2xl bg-[#11141c] flex flex-col justify-between transition-colors ${
                  card.highlight
                    ? 'border border-[#c81e32]/40 hover:border-[#f43f5e]/70'
                    : 'border border-white/10 hover:border-white/25'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-zinc-400 tracking-wide">
                      {card.kicker}
                    </span>
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                        card.highlight
                          ? 'bg-[#f43f5e]/15 text-[#f43f5e] border border-[#f43f5e]/30'
                          : 'bg-white/5 text-zinc-200 border border-white/10'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white font-display leading-snug block">
                    {card.title}
                  </h3>

                  <p className="text-sm text-zinc-400 leading-relaxed block">
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* WhatsApp CTA */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-md transition-colors shadow-lg shadow-emerald-950/40 min-h-[44px] text-center"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{a.cta}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>

          <span className="text-xs text-zinc-400">{a.cta_note}</span>
        </div>
      </div>
    </section>
  );
};
