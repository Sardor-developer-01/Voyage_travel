import React from 'react';
import brandLogoImg from '../assets/images/voyage_brand_logo_1789476832187.jpg';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'navbar' | 'footer' | 'standalone';
  className?: string;
  showSubtitle?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  variant = 'navbar',
  className = '',
  showSubtitle = true,
}) => {
  const sizeMap = {
    sm: {
      img: 'w-8 h-8 rounded-lg',
      title: 'text-base tracking-[0.16em]',
      sub: 'text-[8.5px] tracking-[0.24em]',
    },
    md: {
      img: 'w-10 h-10 rounded-xl',
      title: 'text-xl tracking-[0.18em]',
      sub: 'text-[9.5px] tracking-[0.26em]',
    },
    lg: {
      img: 'w-12 h-12 rounded-2xl',
      title: 'text-2xl tracking-[0.2em]',
      sub: 'text-[11px] tracking-[0.28em]',
    },
  };

  const currentSize = sizeMap[size];

  const titleColor =
    variant === 'footer'
      ? 'text-white'
      : 'text-slate-900 dark:text-white';

  const subtitleColor =
    variant === 'footer'
      ? 'text-amber-400 dark:text-amber-300'
      : 'text-teal-600 dark:text-teal-400';

  return (
    <div className={`flex items-center gap-3 group select-none ${className}`}>
      {/* Brand Logo Emblem */}
      <div className="relative shrink-0">
        {/* Ambient Ring Glow */}
        <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-tr from-teal-500/50 via-amber-400/40 to-teal-400/50 blur-[2px] opacity-70 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Emblem Image Container */}
        <div
          className={`relative ${currentSize.img} overflow-hidden border border-amber-300/40 dark:border-teal-400/30 shadow-md shadow-teal-900/10 group-hover:scale-105 transition-transform duration-300 bg-slate-950 flex items-center justify-center`}
        >
          <img
            src={brandLogoImg}
            alt="Voyage Expeditions Logo"
            className="w-full h-full object-cover transform group-hover:rotate-3 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col text-left justify-center">
        <div className="flex items-center gap-1.5">
          <span
            className={`font-black font-sans uppercase leading-none transition-colors duration-200 ${currentSize.title} ${titleColor}`}
          >
            Voyage
          </span>
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 shadow-sm animate-pulse" />
        </div>
        {showSubtitle && (
          <span
            className={`font-bold uppercase mt-1 transition-colors duration-200 ${currentSize.sub} ${subtitleColor}`}
          >
            Expeditions
          </span>
        )}
      </div>
    </div>
  );
};
