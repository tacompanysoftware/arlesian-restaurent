import React from 'react';
import { ExternalLink, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import type { Language, SiteCopy } from '../utils/i18n';
import { ArlesienEmblem } from './ArlesienLogo';

interface ContactAndFooterProps {
  lang: Language;
  contactCopy: SiteCopy['contact'];
  navCopy: SiteCopy['nav'];
  footerCopy: SiteCopy['footer'];
}

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export const ContactAndFooter: React.FC<ContactAndFooterProps> = ({
  lang,
  contactCopy,
  navCopy,
  footerCopy,
}) => {
  const address =
    lang === 'ar' ? RESTAURANT_INFO.addressAr : RESTAURANT_INFO.addressFr;

  const navItems = [
    { href: '#accueil', label: navCopy.home },
    { href: '#univers', label: navCopy.univers },
    { href: '#cuisine', label: navCopy.cuisine },
    { href: '#galerie', label: navCopy.gallery },
    { href: '#contact', label: navCopy.contact },
  ];

  return (
    <>
      {/* SECTION 12 & 13: LOCATION, CONTACT & SOCIAL */}
      <section
        id="contact"
        className="relative border-t border-[#F3EEE7]/8 bg-[#101010] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Contact Information & Action Buttons */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[1px] w-10 bg-[#B83A2B]" />
                  <span className="text-xs font-medium tracking-[0.16em] text-[#B69A70]">
                    {contactCopy.eyebrow}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-3xl sm:text-5xl font-medium text-[#F3EEE7]">
                  {contactCopy.title}
                </h2>

                <div className="mt-9 space-y-6 border-t border-[#F3EEE7]/10 pt-8">
                  <div className="flex items-start gap-4">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#B83A2B]" />
                    <div>
                      <p className="text-xs text-[#A5A19B]">
                        {contactCopy.addressLabel}
                      </p>
                      <p className="mt-1 text-base text-[#F3EEE7]">{address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="mt-1 h-5 w-5 shrink-0 text-[#B83A2B]" />
                    <div>
                      <p className="text-xs text-[#A5A19B]">
                        {contactCopy.phoneLabel}
                      </p>
                      <a
                        href={RESTAURANT_INFO.phoneHref}
                        dir="ltr"
                        className="mt-1 inline-block text-base tabular-nums text-[#F3EEE7] transition-colors hover:text-[#B69A70]"
                      >
                        {RESTAURANT_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="mt-1 h-5 w-5 shrink-0 text-[#B83A2B]" />
                    <div>
                      <p className="text-xs text-[#A5A19B]">
                        {contactCopy.emailLabel}
                      </p>
                      <a
                        href={RESTAURANT_INFO.emailHref}
                        className="mt-1 inline-block text-base text-[#F3EEE7] transition-colors hover:text-[#B69A70]"
                      >
                        {RESTAURANT_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-9 flex flex-wrap gap-3">
                  <a
                    href={RESTAURANT_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#B83A2B] px-5 py-2.5 text-sm font-medium text-[#F3EEE7] transition-colors hover:bg-[#9D3023] whitespace-nowrap shrink-0"
                  >
                    <Navigation className="h-4 w-4" />
                    <span>{contactCopy.directionsBtn}</span>
                  </a>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#F3EEE7]/20 px-5 py-2.5 text-sm font-medium text-[#F3EEE7] transition-colors hover:border-[#B69A70] whitespace-nowrap shrink-0"
                  >
                    <Phone className="h-4 w-4 text-[#B69A70]" />
                    <span>{contactCopy.callBtn}</span>
                  </a>
                  <a
                    href={RESTAURANT_INFO.emailHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#F3EEE7]/20 px-5 py-2.5 text-sm font-medium text-[#F3EEE7] transition-colors hover:border-[#B69A70] whitespace-nowrap shrink-0"
                  >
                    <Mail className="h-4 w-4 text-[#B69A70]" />
                    <span>{contactCopy.emailBtn}</span>
                  </a>
                </div>
              </div>

              {/* Social Media Block: "Suivez l'univers Arlésien" */}
              <div className="mt-12 border-t border-[#F3EEE7]/12 pt-8">
                <h3 className="font-display text-2xl text-[#F3EEE7]">
                  {contactCopy.socialTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A5A19B]">
                  {contactCopy.socialDescription}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={RESTAURANT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2.5 rounded-sm border border-[#F3EEE7]/20 bg-[#101010] px-4 py-2.5 text-xs font-medium text-[#F3EEE7] transition-colors hover:border-[#B83A2B] hover:bg-[#B83A2B]"
                  >
                    <InstagramIcon className="h-4 w-4" />
                    <span>{contactCopy.instagramLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-65" />
                  </a>
                  <a
                    href={RESTAURANT_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2.5 rounded-sm border border-[#F3EEE7]/20 bg-[#101010] px-4 py-2.5 text-xs font-medium text-[#F3EEE7] transition-colors hover:border-[#B83A2B] hover:bg-[#B83A2B]"
                  >
                    <FacebookIcon className="h-4 w-4" />
                    <span>{contactCopy.facebookLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-65" />
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Google Maps Frame with Editorial Map Backdrop */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="relative h-full min-h-[380px] sm:min-h-[480px] overflow-hidden border border-[#F3EEE7]/12 bg-[#171717]">
                {/* Fallback architectural map canvas behind iframe */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center bg-[#151414]"
                >
                  <svg
                    viewBox="0 0 640 480"
                    className="h-full w-full opacity-55"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0 120 H640 M0 240 H640 M0 360 H640 M140 0 V480 M320 0 V480 M500 0 V480"
                      stroke="#F3EEE7"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <path
                      d="M-20 310 C150 265, 290 250, 660 185"
                      stroke="#B69A70"
                      strokeOpacity="0.28"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M210 -10 L355 490"
                      stroke="#F3EEE7"
                      strokeOpacity="0.1"
                      strokeWidth="1.5"
                    />
                    <circle cx="320" cy="240" r="56" stroke="#B83A2B" strokeOpacity="0.25" strokeWidth="1" />
                    <circle cx="320" cy="240" r="24" fill="#B83A2B" fillOpacity="0.18" />
                    <circle cx="320" cy="240" r="8" fill="#B83A2B" />
                  </svg>
                  <div className="absolute flex flex-col items-center text-center px-6 mt-24">
                    <span className="font-display italic text-2xl text-[#F3EEE7]">
                      Arlésien · Jijel
                    </span>
                    <span className="mt-1 text-xs text-[#B69A70]">{address}</span>
                  </div>
                </div>

                <iframe
                  title="Localisation Arlésien Jijel"
                  src={RESTAURANT_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="relative z-10 h-full w-full min-h-[380px] sm:min-h-[480px] border-0 grayscale-[25%] contrast-[1.05]"
                />
                <div className="absolute bottom-4 start-4 end-4 z-20 flex flex-wrap items-center justify-between gap-3 border border-[#F3EEE7]/15 bg-[#101010]/92 px-4 py-3 backdrop-blur-md">
                  <span className="text-xs text-[#F3EEE7]">{address}</span>
                  <a
                    href={RESTAURANT_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B69A70] hover:text-[#F3EEE7] whitespace-nowrap"
                  >
                    <span>{contactCopy.directionsBtn}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14: PREMIUM FOOTER */}
      <footer className="border-t border-[#F3EEE7]/10 bg-[#171717] py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-4">
                <ArlesienEmblem size={56} className="shrink-0" />
                <div>
                  <p className="font-display italic text-2xl text-[#F3EEE7]">
                    {RESTAURANT_INFO.brandName}
                  </p>
                  <p className="mt-1 text-sm text-[#A5A19B]">{footerCopy.tagline}</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-medium tracking-[0.15em] text-[#B69A70]">
                {footerCopy.navTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A5A19B]">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="transition-colors hover:text-[#F3EEE7]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-medium tracking-[0.15em] text-[#B69A70]">
                {footerCopy.contactTitle}
              </h3>
              <div className="mt-4 space-y-2.5 text-sm text-[#A5A19B]">
                <p>{address}</p>
                <p>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    dir="ltr"
                    className="tabular-nums transition-colors hover:text-[#F3EEE7]"
                  >
                    {RESTAURANT_INFO.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={RESTAURANT_INFO.emailHref}
                    className="transition-colors hover:text-[#F3EEE7]"
                  >
                    {RESTAURANT_INFO.email}
                  </a>
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href={RESTAURANT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Arlésien"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#F3EEE7]/15 text-[#A5A19B] transition-colors hover:border-[#B83A2B] hover:text-[#F3EEE7]"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href={RESTAURANT_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Arlésien"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#F3EEE7]/15 text-[#A5A19B] transition-colors hover:border-[#B83A2B] hover:text-[#F3EEE7]"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14 border-t border-[#F3EEE7]/8 pt-7 text-center text-xs text-[#A5A19B]">
            <p>{footerCopy.copyright}</p>
          </div>
        </div>
      </footer>
    </>
  );
};
