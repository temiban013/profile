// components/navbar/navbar.tsx
"use client";

import type { JSX } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "@/components/language-switcher";
import { homeContent } from "@/lib/data/home-content";
import { CONTACT_CARD } from "@/lib/contact-card";
import { useLanguage } from "@/lib/contexts/language-context";
import { cn } from "@/lib/utils";
import { brand } from "@/components/home/styles";
import { Logo } from "./logo";
import { NavMenu } from "./nav-menu";
import { NavigationSheet } from "./navigation-sheet";
import { ScrollProgress } from "./scroll-progress";

// Fixed, 72 px tall. Every page clears it with its own top padding.
const Navbar = (): JSX.Element => {
  const { language } = useLanguage();
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-brand-line bg-white">
      <div
        className={cn(
          brand.container,
          "flex h-[71px] items-center justify-between gap-x-4 px-4 sm:px-6"
        )}
      >
        <Link
          href="/"
          className={cn("inline-flex min-h-11 items-center", brand.focusRing)}
        >
          <Logo />
        </Link>
        <NavMenu className="hidden lg:block" />
        <div className="flex items-center gap-1 sm:gap-4">
          <LanguageSwitcher />
          <a
            href={CONTACT_CARD.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(brand.primary, "hidden px-5 text-[15px] md:inline-flex")}
          >
            {homeContent[language].bookCall}
          </a>
          <div className="lg:hidden">
            <NavigationSheet />
          </div>
        </div>
      </div>
      {/* Reading progress, on articles only */}
      {pathname.startsWith("/blog/") && <ScrollProgress />}
    </header>
  );
};

export default Navbar;
