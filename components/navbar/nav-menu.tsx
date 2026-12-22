// components/navbar/nav-menu.tsx
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { homeContent } from "@/lib/data/home-content";
import { useLanguage } from "@/lib/contexts/language-context";
import {
  useActiveSection,
  scrollToSection,
} from "@/lib/hooks/use-active-section";
import { cn } from "@/lib/utils";
import { brand } from "@/components/home/styles";
import { SECTION_IDS, getNavItems, isNavItemActive } from "./nav-items";

/**
 * Desktop navigation. Hash hrefs get smart routing:
 *
 * 1. On the home page (/): smooth-scroll to the section (works on repeat clicks)
 * 2. On another page: navigate home, then scroll to the section
 * 3. Page hrefs (/servicios, /blog): standard Next.js navigation
 */
export const NavMenu = ({ className }: { className?: string }) => {
  const { language } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const activeSection = useActiveSection({ sectionIds: SECTION_IDS });

  const handleClick = (e: React.MouseEvent, href: string) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    // Navigate hash-less (keeps the URL clean); scrollToSection retries
    // until the section exists.
    if (pathname !== "/") router.push("/");
    scrollToSection(href.slice(1));
  };

  return (
    <nav aria-label={homeContent[language].nav.label} className={className}>
      <ul className="flex items-center gap-x-7">
        {getNavItems(language).map(({ label, href }) => {
          const isActive = isNavItemActive(href, pathname, activeSection);
          const isPage = !href.startsWith("#");
          return (
            <li key={href}>
              <Link
                href={isPage ? href : `/${href}`}
                onClick={(e) => handleClick(e, href)}
                aria-current={isActive ? (isPage ? "page" : "location") : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center px-0.5 text-[15px] font-medium whitespace-nowrap text-brand-navy",
                  "border-b-2 border-transparent transition-colors duration-200 hover:text-brand-blue",
                  brand.focusRing,
                  isActive && "border-brand-blue"
                )}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
