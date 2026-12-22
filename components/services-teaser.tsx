"use client";

import Link from "next/link";
import { Bot, Clapperboard, Globe, GraduationCap } from "lucide-react";
import { homeContent } from "@/lib/data/home-content";
import { useLanguage } from "@/lib/contexts/language-context";
import { cn } from "@/lib/utils";
import { brand } from "@/components/home/styles";
import type { ServiceOffering } from "@/app/servicios/types";

const ICONS = [Bot, Globe, Clapperboard, GraduationCap];

type Price = ServiceOffering["price"];

export interface HomePrices {
  menu: Price;
  website: Price;
  store: Price;
}

/** `prices` comes from app/servicios/data/services-content.ts via app/page.tsx */
const ServicesTeaser = ({ prices }: { prices: HomePrices }) => {
  const { language } = useLanguage();
  const { services } = homeContent[language];
  const show = (price: Price) =>
    price === "quote"
      ? services.quoteValue
      : `${services.priceFrom} $${price.toLocaleString("en-US")}`;
  const priceItems = [
    { label: services.priceLabels.menu, value: show(prices.menu) },
    { label: services.priceLabels.website, value: show(prices.website) },
    { label: services.priceLabels.store, value: show(prices.store) },
    { label: services.quoteLabel, value: services.quoteValue },
  ];

  return (
    <section
      id="que-hacemos"
      className="scroll-mt-18 border-y border-brand-line bg-brand-ground"
    >
      <div className={cn(brand.container, "flex flex-col gap-10 py-16 md:py-20")}>
        <div className="flex max-w-[40em] flex-col gap-3">
          <p className={brand.eyebrow}>{services.eyebrow}</p>
          <h2 className={brand.h2}>{services.title}</h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.pillars.map(({ title, description }, index) => {
            const Icon = ICONS[index];
            return (
              <div
                key={title}
                className="flex flex-col gap-3 rounded-2xl border border-brand-line bg-white p-7"
              >
                <Icon
                  className="size-8 text-brand-blue"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <h3 className="text-[19px] font-semibold text-brand-navy">{title}</h3>
                <p className="text-[15px] leading-relaxed text-brand-muted">
                  {description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-2xl border border-brand-line bg-white px-7 py-5">
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[15px] text-brand-muted">
            {priceItems.map(({ label, value }) => (
              <li key={label}>
                {label} <strong className="text-brand-navy">{value}</strong>
              </li>
            ))}
          </ul>
          <Link href="/servicios" className={cn(brand.link, "text-[15px]")}>
            {services.link}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesTeaser;
