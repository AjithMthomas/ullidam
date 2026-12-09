import Link from "next/link";
import type { MouseEventHandler } from "react";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/cn";
import { HORIZONTAL, HORIZONTAL_TAGLINE, MARK, STACKED, STACKED_TAGLINE } from "./logo-paths";

type Tone = "brand" | "inverse";
type Lockup = { viewBox: string; mark: string; text: string };

/** One lockup from the official bundle: the mark in Vital Leaf, the words in ink (or alabaster on dark). */
function LogoSvg({ lockup, tone, className, label }: { lockup: Lockup; tone: Tone; className?: string; label?: string }) {
  return (
    <svg
      viewBox={lockup.viewBox}
      className={cn("shrink-0", className)}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <path d={lockup.mark} className="fill-leaf" />
      {lockup.text ? (
        <path
          d={lockup.text}
          className={cn("transition-[fill] duration-500", tone === "inverse" ? "fill-logo-word-on-dark" : "fill-logo-word")}
        />
      ) : null}
    </svg>
  );
}

/** The mark alone (bundle 1). */
export function LogoMark({ className }: { className?: string }) {
  return <LogoSvg lockup={MARK} tone="brand" className={className} />;
}

/** Mark beside the wordmark (bundle 11 / 12), optionally with the tagline (9 / 10). Set its height. */
export function LogoHorizontal({ tone = "brand", tagline = false, className }: { tone?: Tone; tagline?: boolean; className?: string }) {
  return <LogoSvg lockup={tagline ? HORIZONTAL_TAGLINE : HORIZONTAL} tone={tone} className={cn("w-auto", className)} />;
}

/** Mark over the wordmark (bundle 5 / 6), with the tagline by default (7 / 8). Set its width. */
export function LogoStacked({ tone = "brand", tagline = true, className }: { tone?: Tone; tagline?: boolean; className?: string }) {
  return (
    <LogoSvg
      lockup={tagline ? STACKED_TAGLINE : STACKED}
      tone={tone}
      className={cn("h-auto", className)}
      label={tagline ? `${siteConfig.name}. ${siteConfig.tagline}.` : siteConfig.name}
    />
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
      <LogoHorizontal tone={tone} className="h-[1.75rem] sm:h-[1.875rem]" />
    </Link>
  );
}
