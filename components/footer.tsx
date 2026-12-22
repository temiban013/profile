// components/footer.tsx
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import ExternalLink from "@/components/external-link";
import {
  GithubLogo,
  LinkedInLogo,
  GmailLogo,
  YoutubeLogo,
  WhatsappLogo,
} from "./icons";
import { homeContent } from "@/lib/data/home-content";
import { CONTACT_CARD } from "@/lib/contact-card";
import { useLanguage } from "@/lib/contexts/language-context";
import { translations } from "@/lib/i18n";
import { getFormattedSocialLinks } from "@/lib/social-links";
import { scrollToSection } from "@/lib/hooks/use-active-section";
import { cn } from "@/lib/utils";
import { brand } from "@/components/home/styles";
import { Logo } from "./navbar/logo";
import { NitainoCredit } from "./nitaino-credit";

const footerLink = cn(
  "inline-flex min-h-11 items-center text-[15px] text-brand-navy transition-colors duration-200 hover:text-brand-blue",
  brand.focusRing
);
const smallLink = cn(
  "inline-flex min-h-11 items-center text-brand-muted underline underline-offset-4 transition-colors duration-200 hover:text-brand-navy",
  brand.focusRing
);
const socialLink = cn(
  "inline-flex size-11 items-center justify-center rounded-full text-brand-muted transition-colors duration-200 hover:bg-brand-ground hover:text-brand-blue",
  brand.focusRing
);

const Footer = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const { nav, footer } = homeContent[language];
  const socialLinks = getFormattedSocialLinks();
  const pathname = usePathname();
  const router = useRouter();
  const { office } = CONTACT_CARD.phones;

  // Section links scroll hash-less (same behavior as the navbar)
  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    if (pathname !== "/") router.push("/");
    scrollToSection(sectionId);
  };

  return (
    <footer className="border-t border-brand-line bg-white">
      <div className={cn(brand.container, "flex flex-col gap-9 pt-14 pb-8")}>
        <div className="flex flex-wrap justify-between gap-x-16 gap-y-8">
          <div className="flex flex-col gap-4">
            <Logo variant="footer" />
            <p className="max-w-[22em] text-[15px] leading-relaxed text-brand-muted">
              {footer.tagline}
            </p>
          </div>
          <div className="flex flex-wrap gap-x-16 gap-y-6">
            <nav aria-label={footer.site} className="flex flex-col items-start">
              <Link href="/servicios" className={footerLink}>
                {nav.services}
              </Link>
              <Link
                href="/#casos-de-estudio"
                onClick={(e) => handleSectionClick(e, "casos-de-estudio")}
                className={footerLink}
              >
                {nav.caseStudies}
              </Link>
              <Link href="/blog" className={footerLink}>
                {nav.blog}
              </Link>
            </nav>
            <nav aria-label={footer.contact} className="flex flex-col items-start">
              <a href={`tel:${office.e164}`} className={footerLink}>
                {office.display}
              </a>
              <a href={`mailto:${CONTACT_CARD.email}`} className={footerLink}>
                {CONTACT_CARD.email}
              </a>
              <ExternalLink href={CONTACT_CARD.linkedinUrl} className={footerLink}>
                LinkedIn
              </ExternalLink>
            </nav>
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          {/* Business identity block — indexable operational proof (WP-3) */}
          <address className="text-sm leading-relaxed text-brand-muted not-italic">
            Mario Rafael Ayala DBA Nitaíno Digital
            <br />
            Las Marías, PR 00670
            <br />
            {t.merchantRegistration}: 1641272-0011
            <br />
            <a href="tel:+17874585702" className={smallLink}>
              +1 (787) 458-5702
            </a>
          </address>

          <div className="-mx-3 flex items-center gap-1">
            <ExternalLink
              href={socialLinks.github}
              aria-label={t.githubaccount}
              className={socialLink}
            >
              <GithubLogo className="h-5 w-5" />
            </ExternalLink>
            <ExternalLink
              href={socialLinks.linkedin}
              aria-label={t.linkedinaccount}
              className={socialLink}
            >
              <LinkedInLogo className="h-5 w-5" />
            </ExternalLink>
            <Link
              href={socialLinks.gmail}
              aria-label={t.sendemail}
              className={socialLink}
            >
              <GmailLogo className="h-5 w-5" />
            </Link>
            <ExternalLink
              href={socialLinks.youtube}
              aria-label={t.youtubeaccount}
              className={socialLink}
            >
              <YoutubeLogo className="h-5 w-5" />
            </ExternalLink>
            <ExternalLink
              href={socialLinks.whatsapp}
              aria-label={t.whatsappaccount}
              className={socialLink}
            >
              <WhatsappLogo className="h-5 w-5" />
            </ExternalLink>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-brand-line pt-4 text-sm text-brand-muted">
          <span>&copy; {new Date().getFullYear()} Nitaíno Digital</span>
          {/* Legal links — reachable in one click from every page (WP-4) */}
          <span className="flex gap-6">
            <Link
              href={language === "en" ? "/terms" : "/terminos"}
              className={smallLink}
            >
              {t.terms}
            </Link>
            <Link
              href={language === "en" ? "/privacy" : "/privacidad"}
              className={smallLink}
            >
              {t.privacy}
            </Link>
          </span>
        </div>
      </div>

      <NitainoCredit lang={language} />
    </footer>
  );
};

export default Footer;
