"use client";

import { homeContent } from "@/lib/data/home-content";
import { useLanguage } from "@/lib/contexts/language-context";
import { cn } from "@/lib/utils";
import { brand } from "@/components/home/styles";

const HowWeWork = () => {
  const { language } = useLanguage();
  const { how } = homeContent[language];

  return (
    <section className="bg-brand-navy text-white">
      <div className={cn(brand.container, "flex flex-col gap-11 py-16 md:py-[84px]")}>
        <div className="flex max-w-[40em] flex-col gap-3">
          <p className={cn(brand.eyebrow, "text-brand-cyan")}>{how.eyebrow}</p>
          <h2 className={cn(brand.h2, "text-white")}>{how.title}</h2>
        </div>
        <ol className="grid gap-x-10 gap-y-8 md:grid-cols-3">
          {how.steps.map(({ title, description }, index) => (
            <li
              key={title}
              className="flex flex-col gap-2.5 border-t-2 border-brand-cyan pt-5"
            >
              <span className="text-sm font-semibold text-brand-cyan" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[21px] font-semibold">{title}</h3>
              <p className="leading-relaxed text-[#D5E0F5]">{description}</p>
            </li>
          ))}
        </ol>
        <p className="max-w-[44em] text-[17px] leading-relaxed">{how.closing}</p>
      </div>
    </section>
  );
};

export default HowWeWork;
