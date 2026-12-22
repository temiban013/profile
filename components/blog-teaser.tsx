"use client";

import Link from "next/link";
import { homeContent } from "@/lib/data/home-content";
import { useLanguage } from "@/lib/contexts/language-context";
import { cn, formatDate } from "@/lib/utils";
import { brand } from "@/components/home/styles";
import type { LanguageKey } from "@/lib/i18n";

export interface TeaserPost {
  title: string;
  slug: string;
  /** ISO date from the post's frontmatter */
  date: string;
}

/** Newest published post per language, read on the server by app/page.tsx. */
const BlogTeaser = ({
  posts,
}: {
  posts: Record<LanguageKey, TeaserPost | null>;
}) => {
  const { language } = useLanguage();
  const { blog } = homeContent[language];
  const post = posts[language];

  if (!post) return null;

  return (
    <section className="border-t border-brand-line bg-brand-ground">
      <div
        className={cn(
          brand.container,
          "flex flex-wrap items-center justify-between gap-x-12 gap-y-6 py-16"
        )}
      >
        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-2.5 md:flex-[1_1_520px]">
          <p className={brand.eyebrow}>
            {blog.eyebrow} ·{" "}
            <time dateTime={post.date}>
              {formatDate(new Date(post.date), language === "es" ? "es-PR" : "en-US")}
            </time>
          </p>
          <h2 className="text-[clamp(1.5rem,3vw,1.875rem)] leading-tight font-bold tracking-[-0.015em] text-brand-navy">
            <Link
              href={`/blog/${post.slug}`}
              className={cn(
                "inline-flex min-h-11 items-center transition-colors duration-200 hover:text-brand-blue",
                brand.focusRing
              )}
            >
              {post.title}
            </Link>
          </h2>
          <p className="max-w-[40em] leading-relaxed text-brand-muted">
            {blog.description}
          </p>
        </div>
        <Link
          href="/blog"
          className={cn(brand.outline, "min-h-12 px-[26px] text-base")}
        >
          {blog.link}
        </Link>
      </div>
    </section>
  );
};

export default BlogTeaser;
