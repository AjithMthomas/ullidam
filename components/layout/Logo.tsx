import Link from "next/link";
import type { MouseEventHandler } from "react";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/cn";
import { HORIZONTAL, MARK, STACKED, TAGLINE, WORDMARK } from "./logo-paths";

type Tone = "brand" | "inverse";

/** The mark alone (identity, page 5): a spiral resting on its line. Coloured with `className` (fill-*). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${MARK.width} ${MARK.height}`} aria-hidden="true" className={cn("shrink-0 fill-leaf", className)}>
      <path d={MARK.d} />
    </svg>
  );
}

/** The secondary logo (page 4): mark beside wordmark. Set its height; the width follows. */
export function LogoHorizontal({ tone = "brand", className }: { tone?: Tone; className?: string }) {
  return (
    <svg viewBox={`0 0 ${HORIZONTAL.width} ${HORIZONTAL.height}`} aria-hidden="true" className={cn("w-auto shrink-0", className)}>
      <path d={MARK.d} className="fill-leaf" />
      <path
        d={WORDMARK.d}
        transform={`translate(${HORIZONTAL.word.x} ${HORIZONTAL.word.y})`}
        className={cn("transition-[fill] duration-500", tone === "inverse" ? "fill-logo-word-on-dark" : "fill-logo-word")}
      />
    </svg>
  );
}

/** The primary logo (page 3): mark, wordmark and tagline, stacked. */
export function LogoStacked({ tone = "brand", className }: { tone?: Tone; className?: string }) {
  const inverse = tone === "inverse";
  return (
    <svg
      viewBox={`0 0 ${STACKED.width} ${STACKED.height}`}
      role="img"
      aria-label={`${siteConfig.name}. ${siteConfig.tagline}.`}
      className={cn("h-auto shrink-0", className)}
    >
      <path d={MARK.d} transform={`translate(${STACKED.mark.x} ${STACKED.mark.y})`} className="fill-leaf" />
      <path
        d={WORDMARK.d}
        transform={`translate(${STACKED.word.x} ${STACKED.word.y})`}
        className={inverse ? "fill-on-brand" : "fill-logo-word"}
      />
      <path
        d={TAGLINE.d}
        transform={`translate(${STACKED.tagline.x} ${STACKED.tagline.y})`}
        className={inverse ? "fill-on-brand" : "fill-logo-tagline"}
      />
    </svg>
  );
}

interface LogoProps {
  tone?: Tone;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

/** The site logo as a link home (header, mobile menu). */
export function Logo({ tone = "brand", className, onClick }: LogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${siteConfig.name}, home`}
      className={cn("inline-flex min-h-11 items-center rounded-lg", className)}
    >
      <LogoHorizontal tone={tone} className="h-[1.875rem] sm:h-9" />
    </Link>
  );
}
