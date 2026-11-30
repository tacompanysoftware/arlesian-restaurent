import React from 'react';
import { EXPERIENCE_IMAGES } from '../data/restaurant';
import type { SiteCopy } from '../utils/i18n';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

interface ExperienceSectionProps {
  copy: SiteCopy['experience'];
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ copy }) => {
  const photos = [
    EXPERIENCE_IMAGES.atmosphere,
    EXPERIENCE_IMAGES.hospitality,
    EXPERIENCE_IMAGES.moments,
  ];

  return (
    <section
      id="experience"
      className="relative border-t border-[#F3EEE7]/8 bg-[#101010] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium tracking-[0.18em] text-[#B69A70]">
            {copy.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-medium text-[#F3EEE7]">
            {copy.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A5A19B]">{copy.intro}</p>
        </div>

        <div className="mt-16 space-y-16 sm:space-y-24">
          {copy.blocks.map((block, index) => {
            const isReversed = index % 2 === 1;
            return (
              <Reveal key={block.index}>
                <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#F3EEE7]/10">
                      <EditorialImage
                        src={photos[index]}
                        alt={block.title}
                        className="h-full w-full"
                        imgClassName="transition-transform duration-700 hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101010]/45 via-transparent to-transparent"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-display text-base tabular-nums text-[#B83A2B]">
                        {block.index}
                      </span>
                      <span aria-hidden="true" className="h-[1px] w-8 bg-[#B83A2B]/60" />
                    </div>
                    <h3 className="mt-4 font-display text-3xl sm:text-4xl font-medium text-[#F3EEE7]">
                      {block.title}
                    </h3>
                    <p className="mt-4 text-base leading-[1.8] text-[#A5A19B]">
                      {block.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
