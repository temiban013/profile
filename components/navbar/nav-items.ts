// components/navbar/nav-items.ts
// Single list of navigation items for the navbar and the mobile menu.
import { homeContent } from "@/lib/data/home-content";
import type { LanguageKey } from "@/lib/i18n";

export interface NavItem {
  label: string;
  /** Page path, or "#section" for a section of the home page */
  href: string;
}

// Module scope: a stable array identity keeps useActiveSection's effect from
// re-binding on every render.
export const SECTION_IDS = ["inicio", "casos-de-estudio", "contacto"];

export function getNavItems(language: LanguageKey): NavItem[] {
  const { nav } = homeContent[language];
  return [
    { label: nav.services, href: "/servicios" },
    { label: nav.caseStudies, href: "#casos-de-estudio" },
    { label: nav.blog, href: "/blog" },
    { label: nav.contact, href: "#contacto" },
  ];
}

export function isNavItemActive(
  href: string,
  pathname: string,
  activeSection: string
): boolean {
  if (href.startsWith("#")) {
    return pathname === "/" && activeSection === href.slice(1);
  }
  if (href === "/servicios") {
    return pathname.startsWith("/servicios") || pathname.startsWith("/services");
  }
  return pathname.startsWith(href);
}
