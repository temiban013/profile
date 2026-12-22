"use client";

import Image from "next/image";
import Link from "next/link";
import ExternalLink from "@/components/external-link";
import { homeContent } from "@/lib/data/home-content";
import { projectData } from "@/lib/data/projects";
import { useLanguage } from "@/lib/contexts/language-context";
import { cn } from "@/lib/utils";
import { brand } from "@/components/home/styles";

const Projects = () => {
  const { language } = useLanguage();
  const { cases } = homeContent[language];
  const { featured, items } = cases;

  // Image and live URL come from the project data; the copy is the home page's.
  const projectOf = (id: string) => {
    const project = projectData[language].find((p) => p.id === id);
    if (!project) throw new Error(`Unknown case study: ${id}`);
    return project;
  };

  return (
    <section id="casos-de-estudio" className="scroll-mt-18 bg-white">
      <div className={cn(brand.container, "flex flex-col gap-10 py-16 md:py-[88px]")}>
        <div className="flex max-w-[40em] flex-col gap-3">
          <p className={brand.eyebrow}>{cases.eyebrow}</p>
          <h2 className={brand.h2}>{cases.title}</h2>
        </div>

        <article className="flex flex-wrap items-center gap-x-12 gap-y-9 rounded-[20px] border border-brand-line bg-brand-ground p-5 sm:p-8">
          <div className="relative aspect-16/10 min-w-0 flex-[1_1_260px] overflow-hidden rounded-xl lg:flex-[1_1_440px]">
            <Image
              src={projectOf(featured.id).imagen}
              alt={featured.imageAlt}
              fill
              sizes="(max-width: 1023px) 100vw, 540px"
              className="object-cover object-top"
            />
          </div>
          <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-4 lg:flex-[1_1_400px]">
            <p className="text-sm font-semibold text-brand-muted">{featured.kicker}</p>
            <h3 className="text-2xl leading-tight font-bold tracking-[-0.015em] text-brand-navy sm:text-[28px]">
              {featured.title}
            </h3>
            <p className="leading-relaxed text-brand-muted">{featured.description}</p>
            <ul className="flex flex-wrap gap-x-10 gap-y-4 pt-1">
              {featured.stats.map(({ value, label }) => (
                <li key={label} className="flex flex-col gap-0.5">
                  <span className="text-4xl font-bold tracking-[-0.02em] text-brand-navy">
                    {value}
                  </span>{" "}
                  <span className="text-sm text-brand-muted">{label}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/casos-de-exito/papamin"
              className={cn(brand.link, "self-start")}
            >
              {featured.link}
            </Link>
          </div>
        </article>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const { imagen, urlSitio } = projectOf(item.id);
            return (
              <article
                key={item.id}
                className="relative flex min-w-0 flex-col gap-2.5 rounded-2xl border border-brand-line p-4 pb-6 transition-colors duration-200 hover:border-brand-blue"
              >
                <div className="relative aspect-16/10 overflow-hidden rounded-[10px]">
                  <Image
                    src={imagen}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 260px"
                    className="object-cover object-top"
                  />
                </div>
                <p className="mt-1.5 text-[13px] font-semibold text-brand-muted">
                  {item.kicker}
                </p>
                <h3 className="text-[19px] leading-snug font-semibold text-brand-navy">
                  {/* ::after stretches the link over the whole card */}
                  <ExternalLink
                    href={urlSitio ?? ""}
                    className={cn(
                      "inline-flex min-h-11 items-center after:absolute after:inset-0 after:rounded-2xl",
                      "focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand-blue"
                    )}
                  >
                    {item.title}
                  </ExternalLink>
                </h3>
                <p className="text-[15px] leading-[1.55] text-brand-muted">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
