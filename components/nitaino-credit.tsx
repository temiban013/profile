/**
 * NitainoCredit — Portfolio branding footer
 *
 * Adapted from the embeddable client-site credit component.
 * Since this IS the portfolio, there's no link (self-redirect is pointless),
 * no browser tooltip, and the tagline is always visible.
 */

// ──────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────

type CreditLang = "es" | "en";

interface NitainoCreditProps {
  lang?: CreditLang;
  className?: string;
}

// ──────────────────────────────────────────────
// Bilingual content
// ──────────────────────────────────────────────

const CONTENT = {
  es: {
    craftedIn: "Hecho con orgullo en",
    location: "Borikén",
    tagline: "Soluciones digitales con raíces taínas",
    by: "por",
    brandName: "Nitaíno Digital",
  },
  en: {
    craftedIn: "Crafted with pride in",
    location: "Puerto Rico",
    tagline: "Digital solutions rooted in heritage",
    by: "by",
    brandName: "Nitaíno Digital",
  },
} as const;

// ──────────────────────────────────────────────
// Inline SVG: same shapes as public/nitaino-mark.svg
// ──────────────────────────────────────────────

function NitainoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="43.37 7.53 1147.83 1147.83"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M1023.11,987.26 617.29,1155.36 211.47,987.26 43.37,581.44 211.47,175.62 617.29,7.53 1023.11,175.62 1191.20,581.44Z"
        fill="#daf6fc"
      />
      <path d="M99.81,582.59 976.32,232.46 619.14,1078.42Z" fill="#53d5f6" />
      <path d="M252.55,232.46 252.55,932.73 612.09,582.59Z" fill="#183673" />
      <path d="M619.14,91.46 619.14,577.89 1133.77,577.89Z" fill="#286ce0" />
    </svg>
  );
}

// ──────────────────────────────────────────────
// Puerto Rico flag accent — thin tricolor line
// ──────────────────────────────────────────────

function PRAccent() {
  return (
    <span className="inline-flex items-center gap-0 mx-2" aria-hidden="true">
      <span className="w-3 h-0.5 rounded-full bg-red-500" />
      <span className="w-3 h-0.5 bg-white dark:bg-gray-200" />
      <span className="w-3 h-0.5 rounded-full bg-blue-600" />
    </span>
  );
}

// ──────────────────────────────────────────────
// Main component
// ──────────────────────────────────────────────

export function NitainoCredit({ lang = "es", className = "" }: NitainoCreditProps) {
  const t = CONTENT[lang];

  return (
    <div
      className={`border-t border-border py-5 px-4 text-muted-foreground ${className}`}
    >
      <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs tracking-wide">
        <span className="inline-flex items-center gap-2">
          <NitainoMark className="w-5 h-5" />
          <span>
            {t.craftedIn}{" "}
            <span className="font-semibold">{t.location}</span>
          </span>
          <PRAccent />
          <span>
            {t.by}{" "}
            <span className="font-semibold">{t.brandName}</span>
          </span>
        </span>

        <span className="text-[10px] italic">
          — {t.tagline}
        </span>
      </div>
    </div>
  );
}

export default NitainoCredit;
