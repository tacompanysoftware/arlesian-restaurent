import React from 'react';
import { UNIVERS_IMAGE } from '../data/restaurant';
import type { SiteCopy } from '../utils/i18n';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

interface UniversSectionProps {
  copy: SiteCopy['univers'];
}

export const UniversSection: React.FC<UniversSectionProps> = ({ copy }) => {
  return (
    <section id="univers" className="relative bg-[#101010] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Photograph */}
          <Reveal className="lg:col-span-6 flex flex-col">
            <div className="relative h-full min-h-[380px] sm:min-h-[480px] lg:min-h-[540px] border border-[#F3EEE7]/10">
              <EditorialImage
                src={UNIVERS_IMAGE}
                alt={copy.imageCaption}
                className="h-full w-full"
                imgClassName="transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101010]/70 via-transparent to-transparent"
              />
              <p className="absolute bottom-5 start-5 text-xs tracking-wide text-[#F3EEE7]/80">
                {copy.imageCaption}
              </p>
            </div>
          </Reveal>

          {/* Editorial Copy */}
          <Reveal delayMs={100} className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[1px] w-10 bg-[#B83A2B]" />
              <span className="text-xs font-medium tracking-[0.16em] text-[#B69A70]">
                {copy.eyebrow}
              </span>
            </div>

            <h2 className="mt-5 font-display text-3xl sm:text-5xl font-medium leading-[1.12] text-[#F3EEE7]">
              {copy.title}
            </h2>

            <p className="mt-4 font-display italic text-xl sm:text-2xl text-[#B69A70]">
              {copy.subtitle}
            </p>

            <p className="mt-6 max-w-xl text-base leading-[1.8] text-[#A5A19B]">
              {copy.body}
            </p>

            {/* Unboxed editorial pillars separated by hairline dividers */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#F3EEE7]/12 pt-8 sm:grid-cols-3">
              {copy.pillars.map((pillar) => (
                <div key={pillar.label}>
                  <p className="text-xs tracking-wide text-[#A5A19B]">{pillar.label}</p>
                  <p className="mt-1.5 font-display text-lg text-[#F3EEE7]">{pillar.value}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
