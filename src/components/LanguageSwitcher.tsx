import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageSwitcherProps {
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ className = '' }) => {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={`relative inline-flex items-center p-1 rounded-full bg-white/5 border border-white/10 ${className}`}
      role="group"
      aria-label="Language selection"
    >
      <Globe className="w-3.5 h-3.5 text-zinc-400 ml-1.5 mr-1 shrink-0" aria-hidden="true" />

      <button
        type="button"
        onClick={() => setLanguage('de')}
        className={`relative z-10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider rounded-full transition-colors duration-150 cursor-pointer ${
          language === 'de'
            ? 'bg-[#c81e32] text-white shadow-sm'
            : 'text-zinc-400 hover:text-zinc-200'
        }`}
        aria-pressed={language === 'de'}
        aria-label="Deutsch"
      >
        DE
      </button>

      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`relative z-10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider rounded-full transition-colors duration-150 cursor-pointer ${
          language === 'en'
            ? 'bg-[#c81e32] text-white shadow-sm'
            : 'text-zinc-400 hover:text-zinc-200'
        }`}
        aria-pressed={language === 'en'}
        aria-label="English"
      >
        EN
      </button>
    </div>
  );
};
