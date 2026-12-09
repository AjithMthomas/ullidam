import { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { FILM_COPY, HERO } from "@/data/film";
import { HERO_FIGURE, HERO_FRAME, SPIRAL, SPIRAL_D } from "@/data/hero-spiral";
import { FILM_BLUR } from "@/data/photo-blur";
import { PRIMARY_CTA } from "@/data/site-config";
import { RestHeroMotion } from "./RestHeroMotion";

/** Portrait screens (phones, tall windows) get the portrait crop. */
const PORTRAIT = "(max-aspect-ratio: 4/5)";
const pct = (n: number) => `${(n * 100).toFixed(4)}%`;

/** The rings: a soft halo under a fine line, turning about her centre (see RestHeroMotion). */
function Rings({ viewBox, className }: { viewBox: string; className: string }) {
  return (
    <svg viewBox={viewBox} aria-hidden="true" className={`hero-rings absolute inset-0 h-full w-full ${className}`}>
      <g transform={`translate(${SPIRAL.cx} ${SPIRAL.cy})`}>
        <g className="hero-spin">
          <g className="hero-scroll">
            <path d={SPIRAL_D} className="hero-ring-halo" fill="none" strokeWidth={SPIRAL.strokeWidth * 3} strokeLinecap="round" />
            <path d={SPIRAL_D} className="hero-ring" fill="none" strokeWidth={SPIRAL.strokeWidth} strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  );
}

/**
 * The homepage opening, "Restorative Posture" (docs/specs/landing-option-one.md):
 * the photograph fills the screen and the green spiral turns slowly around her.
 * Scrolling turns it further and lets it widen and unwind, carrying the eye to
 * the next section; the page is never pinned. Layers, all on one stage sized
 * like object-fit: cover: the ring-free photo, the rings, then her cut-out, so
 * the rings pass behind her. Reduced motion: still rings, no scroll effect.
 */
export function RestHero() {
  const common = { alt: HERO.alt, fill: true, sizes: "100vw", quality: 85 } as const;
  const {
    props: { srcSet: portraitSrcSet },
  } = getImageProps({ ...common, src: HERO.portraitSrc });
  const {
    props: { srcSet, style, ...img },
  } = getImageProps({ ...common, src: HERO.src, loading: "eager", fetchPriority: "high" });
  const {
    props: { srcSet: figureSrcSet, style: _figureStyle, ...figure },
  } = getImageProps({ src: HERO.figureSrc, alt: "", fill: true, sizes: "(max-aspect-ratio: 4/5) 90vw, 32vw", quality: 85, loading: "eager" });
  const wideBlur = FILM_BLUR[HERO.src];
  const portraitBlur = FILM_BLUR[HERO.portraitSrc];
  const { width: W, height: H, portrait } = HERO_FRAME;

  const stageVars = {
    "--wide": wideBlur ? `url(${wideBlur})` : "none",
    "--portrait": portraitBlur ? `url(${portraitBlur})` : "none",
    // where the photo stays anchored, and the point the stage zooms about (her centre)
    "--zoom-x": pct(SPIRAL.cx / W),
    "--zoom-y": pct(SPIRAL.cy / H),
    "--zoom-x-tall": pct((SPIRAL.cx - portrait.x) / portrait.width),
    // her cut-out, wide frame and portrait slice
    "--fig-x": pct(HERO_FIGURE.x / W),
    "--fig-w": pct(HERO_FIGURE.width / W),
    "--fig-x-tall": pct((HERO_FIGURE.x - portrait.x) / portrait.width),
    "--fig-w-tall": pct(HERO_FIGURE.width / portrait.width),
    "--fig-y": pct(HERO_FIGURE.y / H),
    "--fig-h": pct(HERO_FIGURE.height / H),
  } as CSSProperties;

  return (
    <section aria-label="Welcome" data-header-tone="dark" className="landing-host hero relative isolate h-svh min-h-[36rem] overflow-hidden bg-brand">
      <div className="hero-stage" style={stageVars}>
        <picture>
          <source media={PORTRAIT} srcSet={portraitSrcSet} sizes="100vw" />
          {/* Art direction needs <picture>; getImageProps keeps next/image's optimisation. */}
          <img {...img} srcSet={srcSet} alt={HERO.alt} className="h-full w-full object-cover" style={style} />
        </picture>
        <Rings viewBox={`0 0 ${W} ${H}`} className="hero-rings-wide" />
        <Rings viewBox={`${portrait.x} 0 ${portrait.width} ${H}`} className="hero-rings-tall" />
        {/* She lies above the rings. */}
        <div className="hero-figure">
          {/* eslint-disable-next-line @next/next/no-img-element -- getImageProps output, optimised by next/image */}
          <img {...figure} srcSet={figureSrcSet} alt="" className="h-full w-full" />
        </div>
      </div>
      {/* Phones only: the words sit over her feet, so the grass deepens beneath them. */}
      <div aria-hidden="true" className="hero-shade absolute inset-0" />

      <Container className="relative flex h-full flex-col justify-end pb-12 sm:pb-14 lg:pb-14">
        <div data-hero-copy>
          <h1 className="max-w-3xl font-display text-[clamp(2.75rem,1rem+4.3vw,5rem)] leading-[0.98] font-[340] tracking-[-0.012em] text-balance text-on-brand motion-safe:animate-settle">
            {FILM_COPY.title}
          </h1>
          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6 motion-safe:animate-settle [animation-delay:120ms]">
            <ButtonLink href={PRIMARY_CTA.href} variant="inverse" className="self-start">
              {PRIMARY_CTA.label}
              <ArrowRight />
            </ButtonLink>
            <p className="max-w-[21rem] text-[0.875rem] leading-relaxed text-pretty text-on-brand">{FILM_COPY.lead}</p>
          </div>
        </div>
      </Container>
      <RestHeroMotion />
    </section>
  );
}
