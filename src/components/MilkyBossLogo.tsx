import React from 'react';
import { resolveAssetUrl } from '../utils/assets';

export interface MilkyBossLogoProps {
  className?: string;
  variant?: 'full' | 'horizontal' | 'stacked' | 'mark' | 'badge';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  priority?: boolean;
}

export const MilkyBossLogo: React.FC<MilkyBossLogoProps> = ({
  className = '',
  variant = 'horizontal',
  size = 'md',
  showTagline = true,
  priority = true,
}) => {
  const emblemSizeMap = {
    sm: 'h-8 sm:h-9 w-auto',
    md: 'h-9 sm:h-10 md:h-11 w-auto',
    lg: 'h-14 sm:h-16 w-auto',
    xl: 'h-20 sm:h-24 w-auto',
  };

  const textSizes = {
    sm: { title: 'text-base sm:text-lg', badge: 'text-[9px]' },
    md: { title: 'text-lg sm:text-xl md:text-2xl', badge: 'text-[10px]' },
    lg: { title: 'text-2xl sm:text-3xl', badge: 'text-xs' },
    xl: { title: 'text-4xl sm:text-5xl', badge: 'text-sm' },
  };

  // Serve logo emblem responsively (160w/308w/616w) with explicit dimensions & sizes
  const renderResponsiveEmblem = (customClass: string) => (
    <picture className="inline-flex items-center shrink-0">
      <source
        type="image/avif"
        srcSet={`${resolveAssetUrl('/assets/milkyboss-emblem-160.avif')} 160w, ${resolveAssetUrl('/assets/milkyboss-emblem-1x.avif')} 308w, ${resolveAssetUrl('/assets/milkyboss-emblem-2x.avif')} 616w`}
        sizes="(max-width: 640px) 160px, 308px"
      />
      <source
        type="image/webp"
        srcSet={`${resolveAssetUrl('/assets/milkyboss-emblem-160.webp')} 160w, ${resolveAssetUrl('/assets/milkyboss-emblem-1x.webp')} 308w, ${resolveAssetUrl('/assets/milkyboss-emblem-2x.webp')} 616w`}
        sizes="(max-width: 640px) 160px, 308px"
      />
      <img
        src={resolveAssetUrl('/assets/milkyboss-emblem-1x.webp')}
        srcSet={`${resolveAssetUrl('/assets/milkyboss-emblem-160.webp')} 160w, ${resolveAssetUrl('/assets/milkyboss-emblem-1x.webp')} 308w, ${resolveAssetUrl('/assets/milkyboss-emblem-2x.webp')} 616w`}
        sizes="(max-width: 640px) 160px, 308px"
        alt="Milky BOSS Agency Emblem"
        width={308}
        height={168}
        {...(priority ? { fetchPriority: 'high' as const } : {})}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`${customClass} object-contain`}
      />
    </picture>
  );

  if (variant === 'badge') {
    return (
      <div className={`inline-flex items-center shrink-0 ${className}`}>
        <img
          src={resolveAssetUrl('/assets/milkyboss-dog-icon-squircle.png')}
          alt="Milky BOSS Agency"
          width={128}
          height={128}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={`${emblemSizeMap[size]} object-contain rounded-2xl transition-transform duration-200 hover:scale-105`}
        />
      </div>
    );
  }

  if (variant === 'mark') {
    return (
      <div className={`inline-flex items-center shrink-0 ${className}`}>
        {renderResponsiveEmblem(
          `${emblemSizeMap[size]} transition-transform duration-200 hover:scale-105`
        )}
      </div>
    );
  }

  if (variant === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center justify-center text-center shrink-0 ${className}`}>
        <div className="relative mb-3 flex items-center justify-center">
          <div className="relative z-10">
            {renderResponsiveEmblem(
              `${size === 'lg' ? 'h-24 sm:h-28' : 'h-16 sm:h-20'} w-auto`
            )}
          </div>
        </div>
        <div className="flex items-baseline gap-2 leading-none">
          <span className="font-display font-bold tracking-tight text-white text-2xl sm:text-3xl">
            Milky
          </span>
          <span className="font-display font-bold tracking-tight text-white text-2xl sm:text-3xl">
            BOSS
          </span>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#f43f5e]" />
          <span className="text-[11px] tracking-[0.28em] font-mono font-bold uppercase text-[#f43f5e] leading-none">
            AGENCY
          </span>
          <span className="h-px w-6 bg-gradient-to-l from-transparent to-[#f43f5e]" />
        </div>
      </div>
    );
  }

  // Horizontal lockup (Default / Full)
  return (
    <div className={`inline-flex items-center gap-3 shrink-0 select-none group ${className}`}>
      <div className="relative flex items-center justify-center shrink-0">
        {renderResponsiveEmblem(
          `${emblemSizeMap[size]} transition-transform duration-200 group-hover:scale-105`
        )}
      </div>

      <div className="flex flex-col justify-center">
        <div className="flex items-baseline gap-1.5 leading-none">
          <span className={`font-display font-bold tracking-tight text-white ${textSizes[size].title}`}>
            Milky
          </span>
          <span className={`font-display font-bold tracking-tight text-white ${textSizes[size].title}`}>
            BOSS
          </span>
        </div>
        {showTagline && (
          <div className="flex items-center gap-1.5 mt-1">
            <span className={`font-mono font-bold tracking-[0.24em] uppercase text-[#f43f5e] ${textSizes[size].badge} leading-none`}>
              AGENCY
            </span>
            <span className="w-1 h-1 rounded-full bg-[#f43f5e]" aria-hidden="true" />
            <span className="text-[9px] tracking-wider font-mono text-zinc-400 uppercase leading-none hidden sm:inline">
              Digital &amp; E-Com
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
