import React from 'react';
import { ChevronDown } from 'lucide-react';
import { HERO_IMAGE } from '../data/restaurant';
import type { SiteCopy } from '../utils/i18n';
import { ArlesienEmblem } from './ArlesienLogo';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  copy: SiteCopy['hero'];
}

export const HeroSection: React.FC<HeroSectionProps> = ({ copy }) => {
  return (
    <section
      id="accueil"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#101010] pt-20 pb-16"
    >
      {/* Full-bleed atmospheric photography */}
      <div className="absolute inset-0">
        <EditorialImage
          src={HERO_IMAGE}
          alt="Salle et table dressée du restaurant Arlésien à Jijel"
          priority
          className="h-full w-full"
          imgClassName="scale-[1.03] object-[center_72%] brightness-[0.78] contrast-[1.05] saturate-[0.95]"
        />
        {/* Cinematic dark gradient scrim & warm candlelight radial glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#101010]/85 via-[#101010]/45 to-[#101010]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(182,154,112,0.12)_0%,rgba(100,30,36,0.16)_45%,rgba(16,16,16,0.72)_100%)]"
        />
      </div>

      {/* Centered Editorial Hero Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <div className="animate-hero-in mb-6" style={{ animationDelay: '0ms' }}>
          <ArlesienEmblem
            size={88}
            className="shadow-[0_14px_40px_rgba(0,0,0,0.55)] rounded-full"
          />
        </div>

        <p
          className="animate-hero-in mb-5 text-xs sm:text-[13px] tracking-[0.14em] text-[#B69A70]"
          style={{ animationDelay: '90ms' }}
        >
          {copy.locationTag}
        </p>

        <h1
          className="animate-hero-in font-display text-[clamp(2.4rem,5.2vw,4.35rem)] font-medium leading-[1.1] tracking-tight text-[#F3EEE7]"
          style={{ animationDelay: '160ms' }}
        >
          <span className="block">{copy.headlineLine1}</span>
          <span className="block italic text-[#F3EEE7]/92 mt-1">
            {copy.headlineLine2}
          </span>
        </h1>

        <p
          className="animate-hero-in mt-5 font-display italic text-xl sm:text-2xl text-[#B69A70]"
          style={{ animationDelay: '240ms' }}
        >
          {copy.tagline}
        </p>

        <p
          className="animate-hero-in mt-3 max-w-2xl text-balance text-sm sm:text-base leading-relaxed text-[#F3EEE7]/82"
          style={{ animationDelay: '310ms' }}
        >
          {copy.description}
        </p>

        <div
          className="animate-hero-in mt-9 flex flex-wrap items-center justify-center gap-4"
          style={{ animationDelay: '380ms' }}
        >
          <a
            href="#univers"
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#B83A2B] px-7 py-3 text-sm font-medium tracking-wide text-[#F3EEE7] transition-all duration-200 hover:bg-[#9D3023] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EEE7]"
          >
            {copy.primaryCta}
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#F3EEE7]/35 bg-[#101010]/45 px-7 py-3 text-sm font-medium tracking-wide text-[#F3EEE7] backdrop-blur-sm transition-all duration-200 hover:border-[#B69A70] hover:bg-[#171717]/80 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69A70]"
          >
            {copy.secondaryCta}
          </a>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <a
        href="#univers"
        aria-label={copy.scrollLabel}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[11px] tracking-[0.14em] text-[#A5A19B] hover:text-[#F3EEE7] transition-colors"
      >
        <span>{copy.scrollLabel}</span>
        <ChevronDown className="h-4 w-4 animate-scroll-hint text-[#B69A70]" />
      </a>
    </section>
  );
};
