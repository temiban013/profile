"use client";

import { homeContent } from "@/lib/data/home-content";
import { CONTACT_CARD } from "@/lib/contact-card";
import { useLanguage } from "@/lib/contexts/language-context";
import { scrollToSection } from "@/lib/hooks/use-active-section";
import { cn } from "@/lib/utils";
import { brand } from "@/components/home/styles";

const OCTAGON =
  "M1023.11,987.26 617.29,1155.36 211.47,987.26 43.37,581.44 211.47,175.62 617.29,7.53 1023.11,175.62 1191.20,581.44Z";
const ringTransform = (scale: number) =>
  `translate(617.29 581.44) scale(${scale}) translate(-617.29 -581.44)`;

// Decorative emblem: same shapes as public/nitaino-mark.svg, plus two rings.
const Emblem = () => (
  <svg
    aria-hidden="true"
    viewBox="-140 -176 1515 1515"
    className="block h-auto w-full max-w-[460px]"
  >
    <path fill="none" stroke="#CDEAF6" strokeWidth="4" transform={ringTransform(1.3)} d={OCTAGON} />
    <path fill="none" stroke="#E4F4FB" strokeWidth="4" transform={ringTransform(1.15)} d={OCTAGON} />
    <path className="fill-brand-tint" d={OCTAGON} />
    <path className="fill-brand-cyan" d="M99.81,582.59 976.32,232.46 619.14,1078.42Z" />
    <path className="fill-brand-navy" d="M252.55,232.46 252.55,932.73 612.09,582.59Z" />
    <path className="fill-brand-blue" d="M619.14,91.46 619.14,577.89 1133.77,577.89Z" />
  </svg>
);

const Hero = () => {
  const { language } = useLanguage();
  const { hero, bookCall } = homeContent[language];

  return (
    <section id="inicio" className="bg-white">
      <div
        className={cn(
          brand.container,
          "flex flex-wrap items-center gap-x-14 gap-y-12 pt-14 pb-16 md:pt-[84px] md:pb-[76px]"
        )}
      >
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
          <p className={brand.eyebrow}>{hero.eyebrow}</p>
          <h1 className="text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.04] font-bold tracking-[-0.03em] text-brand-navy">
            {hero.title}
          </h1>
          <p className="max-w-[34em] text-[19px] leading-relaxed text-brand-muted">
            {hero.lead}
          </p>
          <div className="mt-1 flex flex-wrap gap-3">
            <a
              href={CONTACT_CARD.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(brand.primary, "min-h-12 px-[26px] text-base")}
            >
              {bookCall}
            </a>
            <a
              href="#casos-de-estudio"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("casos-de-estudio");
              }}
              className={cn(brand.outline, "min-h-12 px-[26px] text-base")}
            >
              {hero.seeCases}
            </a>
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2.5 border-t border-brand-line pt-5 text-sm font-medium text-brand-navy">
            {hero.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
        <div className="flex min-w-0 flex-[1_1_300px] justify-center lg:flex-[1_1_360px]">
          <Emblem />
        </div>
      </div>
    </section>
  );
};

export default Hero;
