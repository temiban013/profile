// components/navbar/logo.tsx
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { JSX } from "react";

interface LogoProps {
  variant?: "header" | "footer";
  className?: string;
}

// public/nitaino-logo.png is rendered at this size from the vector master
// (scripts/brand/build-icons.cjs). width/height MUST keep that exact ratio.
const LOGO_INTRINSIC = { width: 1600, height: 644 } as const;

/**
 * - header: the emblem plus the name as real text. The full logo needs at
 *   least 240 px of width to stay readable, which a navbar cannot give it.
 * - footer: the full logo, 264 px wide.
 */
export const Logo = ({ variant = "header", className }: LogoProps): JSX.Element => {
  if (variant === "footer") {
    return (
      <Image
        src="/nitaino-logo.png"
        alt="Nitaíno Digital"
        width={LOGO_INTRINSIC.width}
        height={LOGO_INTRINSIC.height}
        sizes="264px"
        className={cn("h-auto w-[264px]", className)}
      />
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5 sm:gap-3", className)}>
      <Image
        src="/nitaino-mark.svg"
        alt=""
        width={44}
        height={44}
        unoptimized
        priority
        className="size-10 sm:size-11"
      />
      <span className="text-[17px] font-semibold tracking-[-0.01em] whitespace-nowrap text-brand-navy sm:text-[19px]">
        Nitaíno Digital
      </span>
    </span>
  );
};
