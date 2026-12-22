// components/language-switcher.tsx
"use client";

import { useLanguage } from "@/lib/contexts/language-context";
import { cn } from "@/lib/utils";
import { brand } from "@/components/home/styles";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    const newLanguage = language === "en" ? "es" : "en";
    setLanguage(newLanguage);
    document.documentElement.lang = newLanguage;
  };

  const current = "font-bold text-brand-navy";

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className={cn(
        "inline-flex min-h-11 items-center px-2 text-sm font-medium whitespace-nowrap text-brand-muted transition-colors duration-200 hover:text-brand-navy",
        brand.focusRing
      )}
    >
      <span className={cn(language === "es" && current)}>ES</span>
      <span className="whitespace-pre"> / </span>
      <span className={cn(language === "en" && current)}>EN</span>
      <span className="sr-only">
        {language === "en" ? ", cambiar a español" : ", switch to English"}
      </span>
    </button>
  );
}
