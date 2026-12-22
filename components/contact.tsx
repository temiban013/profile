"use client";

import ExternalLink from "@/components/external-link";
import { homeContent } from "@/lib/data/home-content";
import { CONTACT_CARD } from "@/lib/contact-card";
import { useLanguage } from "@/lib/contexts/language-context";
import { formatSocialUrl } from "@/lib/social-links";
import { cn } from "@/lib/utils";
import { brand } from "@/components/home/styles";

const { office } = CONTACT_CARD.phones;
const WHATSAPP_URL = formatSocialUrl("whatsapp", office.whatsapp);

const Contact = () => {
  const { language } = useLanguage();
  const { contact, bookCall } = homeContent[language];

  return (
    <section id="contacto" className="scroll-mt-18 bg-brand-tint text-brand-navy">
      <div
        className={cn(
          brand.container,
          "flex flex-col items-start gap-[22px] py-16 md:py-[88px]"
        )}
      >
        <h2 className="max-w-[16em] text-[clamp(2rem,4.6vw,3.125rem)] leading-[1.08] font-bold tracking-[-0.025em]">
          {contact.title}
        </h2>
        <p className="max-w-[36em] text-lg leading-relaxed">{contact.lead}</p>
        <div className="mt-1.5 flex flex-wrap gap-3">
          <ExternalLink
            href={CONTACT_CARD.calendlyUrl}
            className={cn(brand.navy, "min-h-12 px-[26px] text-base")}
          >
            {bookCall}
          </ExternalLink>
          <ExternalLink
            href={WHATSAPP_URL}
            className={cn(brand.outline, "min-h-12 px-[26px] text-base")}
          >
            WhatsApp {office.display}
          </ExternalLink>
        </div>
        {/* Navy, not blue: blue on the tint is 4.33:1 */}
        <a
          href={formatSocialUrl("gmail", CONTACT_CARD.email)}
          className={cn(
            "inline-flex min-h-11 items-center font-medium underline underline-offset-4",
            brand.focusRing
          )}
        >
          {CONTACT_CARD.email}
        </a>
      </div>
    </section>
  );
};

export default Contact;
