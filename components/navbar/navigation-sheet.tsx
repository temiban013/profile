// components/navbar/navigation-sheet.tsx
"use client";

import { JSX, useState } from "react";
import { Menu } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { homeContent } from "@/lib/data/home-content";
import { CONTACT_CARD } from "@/lib/contact-card";
import { useLanguage } from "@/lib/contexts/language-context";
import {
  useActiveSection,
  scrollToSection,
} from "@/lib/hooks/use-active-section";
import { cn } from "@/lib/utils";
import { brand } from "@/components/home/styles";
import { Logo } from "./logo";
import { SECTION_IDS, getNavItems, isNavItemActive } from "./nav-items";

export const NavigationSheet = (): JSX.Element => {
  const [isOpen, setIsOpen] = useState(false);
  const { language } = useLanguage();
  const { nav, bookCall } = homeContent[language];
  const activeSection = useActiveSection({ sectionIds: SECTION_IDS });
  const pathname = usePathname();
  const router = useRouter();
  const items = getNavItems(language);

  const handleClick = (e: React.MouseEvent, href: string): void => {
    e.preventDefault();
    setIsOpen(false);
    if (!href.startsWith("#")) {
      router.push(href);
      return;
    }
    if (pathname !== "/") router.push("/");
    // Wait for the sheet to release its scroll lock before scrolling
    setTimeout(() => scrollToSection(href.slice(1)), 350);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger
        type="button"
        aria-label={nav.openMenu}
        className={cn(
          "inline-flex size-11 items-center justify-center rounded-full text-brand-navy transition-colors duration-200 hover:bg-brand-ground",
          brand.focusRing
        )}
      >
        <Menu className="size-6" aria-hidden="true" />
      </SheetTrigger>

      <SheetContent
        side="right"
        closeLabel={nav.closeMenu}
        className="w-80 max-w-[88vw] gap-8 overflow-y-auto border-brand-line bg-white px-6 pt-3 pb-8"
      >
        <SheetTitle className="sr-only">{nav.menu}</SheetTitle>
        <SheetDescription className="sr-only">
          {items.map(({ label }) => label).join(", ")}
        </SheetDescription>
        <Logo />
        <nav aria-label={nav.label}>
          <ul className="flex flex-col">
            {items.map(({ label, href }) => {
              const isActive = isNavItemActive(href, pathname, activeSection);
              const isPage = !href.startsWith("#");
              return (
                <li key={href} className="border-b border-brand-line">
                  <a
                    href={isPage ? href : `/${href}`}
                    onClick={(e) => handleClick(e, href)}
                    aria-current={
                      isActive ? (isPage ? "page" : "location") : undefined
                    }
                    className={cn(
                      "flex min-h-14 items-center text-lg font-medium text-brand-navy transition-colors duration-200 hover:text-brand-blue",
                      brand.focusRing,
                      isActive && "font-semibold text-brand-blue"
                    )}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <a
          href={CONTACT_CARD.calendlyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(brand.primary, "min-h-12 shrink-0 px-6 text-base")}
        >
          {bookCall}
        </a>
      </SheetContent>
    </Sheet>
  );
};
