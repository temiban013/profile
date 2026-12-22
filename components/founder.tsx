"use client";

import Image from "next/image";
import ExternalLink from "@/components/external-link";
import { homeContent } from "@/lib/data/home-content";
import { CONTACT_CARD } from "@/lib/contact-card";
import { useLanguage } from "@/lib/contexts/language-context";
import { cn } from "@/lib/utils";
import { brand } from "@/components/home/styles";

const Founder = () => {
  const { language } = useLanguage();
  const { founder } = homeContent[language];

  return (
    <section id="fundador" className="scroll-mt-18 bg-white">
      <div
        className={cn(
          brand.container,
          "flex flex-wrap items-center gap-x-16 gap-y-10 py-16 md:py-[88px]"
        )}
      >
        <div className="relative aspect-4/5 w-full max-w-[300px] overflow-hidden rounded-2xl">
          <Image
            src="/mra-profile.jpg"
            alt={founder.photoAlt}
            fill
            sizes="300px"
            className="object-cover object-top"
          />
        </div>
        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-[18px] md:flex-[1_1_400px]">
          <p className={brand.eyebrow}>{founder.eyebrow}</p>
          <h2 className="text-[clamp(1.75rem,3.6vw,2.375rem)] leading-[1.15] font-bold tracking-[-0.02em] text-brand-navy">
            {founder.title}
          </h2>
          <p className="max-w-[38em] text-[17px] leading-[1.65] text-brand-muted">
            {founder.body}
          </p>
          <ul className="flex flex-wrap gap-2.5">
            {founder.facts.map((fact) => (
              <li
                key={fact}
                className="rounded-full border border-brand-line bg-brand-ground px-4 py-2 text-sm font-medium text-brand-navy"
              >
                {fact}
              </li>
            ))}
          </ul>
          <ExternalLink
            href={CONTACT_CARD.linkedinUrl}
            className={cn(brand.link, "self-start")}
          >
            {founder.link}
          </ExternalLink>
        </div>
      </div>
    </section>
  );
};

export default Founder;
