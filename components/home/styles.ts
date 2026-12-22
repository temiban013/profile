// components/home/styles.ts
// Shared class names of the brand-first home page, navbar and footer.
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";

const pill = `inline-flex items-center justify-center min-h-11 rounded-full font-semibold transition-colors duration-200 ${focusRing}`;

export const brand = {
  container: "mx-auto w-full max-w-[1160px] px-6",
  eyebrow: "text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-blue",
  h2: "text-[clamp(1.875rem,4vw,2.625rem)] leading-[1.12] font-bold tracking-[-0.02em] text-brand-navy",
  focusRing,
  /** Text link, 44 px tall */
  link: `inline-flex items-center min-h-11 font-semibold text-brand-blue transition-colors duration-200 hover:text-brand-navy ${focusRing}`,
  primary: `${pill} bg-brand-blue text-white hover:bg-brand-navy`,
  navy: `${pill} bg-brand-navy text-white hover:bg-brand-blue`,
  outline: `${pill} border-[1.5px] border-brand-navy bg-white text-brand-navy hover:bg-brand-ground`,
} as const;
