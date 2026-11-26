import React from 'react';
import { Code2, Palette, Camera, MessageCircle, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import { CONTACT_PHONE } from '../data/content';
import { EditableText } from './EditableText';

export const AboutSection: React.FC = () => {
  const { language, dict } = useLanguage();
  const { getText } = useCms();
  const a = dict.about;

  const phone = getText('contact.phone', CONTACT_PHONE, true);
  const waNumber = phone.replace(/[^\d]/g, '');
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
      {/* Subtle ambient accent glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#c81e32]/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <EditableText
            as="div"
            contentKey="about.tag"
            defaultValue={a.tag}
            label="Тег секции Über uns"
            className="text-xs font-semibold uppercase tracking-wider text-[#c81e32]"
          />
          <EditableText
            as="h2"
            contentKey="about.heading"
            defaultValue={a.heading}
            label="Заголовок Über uns"
            className="text-3xl sm:text-4xl font-bold font-display text-white mt-2 tracking-tight text-balance"
          />
          <EditableText
            as="p"
            contentKey="about.intro"
            defaultValue={a.intro}
            multiline
            label="Вводный текст Über uns"
            className="text-zinc-300 mt-4 text-base sm:text-lg leading-relaxed block"
          />
        </div>

        {/* 3 Team Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {teamCards.map((card, idx) => {
            const Icon = card.icon;
            const num = idx + 1;
            return (
              <div
                key={card.id}
                className={`p-6 sm:p-7 rounded-2xl bg-[#11141c] flex flex-col justify-between transition-colors ${
                  card.highlight
                    ? 'border border-[#c81e32]/40 hover:border-[#c81e32]/70'
                    : 'border border-white/10 hover:border-white/25'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-zinc-400 tracking-wide">
                      <EditableText
                        contentKey={`about.card${num}.kicker`}
                        defaultValue={card.kicker}
                        label={`Карточка команды ${num} — подпись`}
                      />
                    </span>
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                        card.highlight
                          ? 'bg-[#c81e32]/15 text-[#c81e32] border border-[#c81e32]/30'
                          : 'bg-white/5 text-zinc-200 border border-white/10'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <EditableText
                    as="h3"
                    contentKey={`about.card${num}.title`}
                    defaultValue={card.title}
                    label={`Карточка команды ${num} — заголовок`}
                    className="text-xl font-bold text-white font-display leading-snug block"
                  />

                  <EditableText
                    as="p"
                    contentKey={`about.card${num}.desc`}
                    defaultValue={card.desc}
                    multiline
                    label={`Карточка команды ${num} — описание`}
                    className="text-sm text-zinc-400 leading-relaxed block"
                  />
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
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-md transition-all shadow-lg shadow-emerald-950/40 min-h-[44px] text-center"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <EditableText
              contentKey="about.cta"
              defaultValue={a.cta}
              label="Кнопка WhatsApp в Über uns"
            />
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>

          <span className="text-xs text-zinc-400">
            <EditableText
              contentKey="about.cta_note"
              defaultValue={a.cta_note}
              label="Подпись рядом с WhatsApp-кнопкой"
            />
          </span>
        </div>
      </div>
    </section>
  );
};
