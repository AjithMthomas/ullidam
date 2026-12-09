import { getImageProps } from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { SPIRAL, SPIRAL_D, type SpiralScene } from "@/data/hero-spiral";
import { FILM_BLUR } from "@/data/photo-blur";
import { cn } from "@/lib/cn";
import { RestHeroMotion } from "./RestHeroMotion";

/** Portrait screens (phones, tall windows) get the portrait crop. */
const PORTRAIT = "(max-aspect-ratio: 4/5)";
const pct = (n: number) => `${(n * 100).toFixed(4)}%`;

/** The rings: a soft halo under a fine line, turning about the centre (see RestHeroMotion). */
function Rings({ scene, viewBox, className }: { scene: SpiralScene; viewBox: string; className: string }) {
  return (
    <svg viewBox={viewBox} aria-hidden="true" className={`hero-rings absolute inset-0 h-full w-full ${className}`}>
      <g transform={`translate(${scene.centre.x} ${scene.centre.y})`}>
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
 * A full-screen photograph with the brand spiral turning slowly around the
 * person in it (homepage and /services). Layers, all on one stage sized like
 * object-fit: cover: the ring-free photo, the rings, then the person's
 * cut-out, so the rings pass behind them. Scrolling the first screen turns,
 * widens and unwinds the spiral while `[data-hero-copy]` lifts away; never
 * pinned. Reduced motion: still rings, no scroll effect.
 */
export function SpiralHero({
  scene,
  label,
  className,
  stack = false,
  children,
}: {
  scene: SpiralScene;
  label: string;
  className?: string;
  /** Phones and tall screens: the photo on top, the words below it (for openings with more to say). */
  stack?: boolean;
  children: ReactNode;
}) {
  const { photo, figure, frame, centre, anchor } = scene;
  const common = { alt: photo.alt, fill: true, sizes: "100vw", quality: 85 } as const;
  const {
    props: { srcSet: portraitSrcSet },
  } = getImageProps({ ...common, src: photo.portraitSrc });
  const {
    props: { srcSet, style, ...img },
  } = getImageProps({ ...common, src: photo.src, loading: "eager", fetchPriority: "high" });
  const {
    props: { srcSet: figureSrcSet, style: _figureStyle, ...figureImg },
  } = getImageProps({ src: figure.src, alt: "", fill: true, sizes: "(max-aspect-ratio: 4/5) 110vw, 40vw", quality: 85, loading: "eager" });
  const wideBlur = FILM_BLUR[photo.src];
  const portraitBlur = FILM_BLUR[photo.portraitSrc];
  const { width: W, height: H, portraitX, portraitWidth } = frame;

  const stageVars = {
    "--wide": wideBlur ? `url(${wideBlur})` : "none",
    "--portrait": portraitBlur ? `url(${portraitBlur})` : "none",
    "--ar-wide": (W / H).toFixed(4),
    "--ar-tall": (portraitWidth / H).toFixed(4),
    "--px-wide": anchor.x,
    "--py-wide": anchor.y,
    "--py-tall": anchor.tallY,
    // the point the stage zooms about (the spiral's centre)
    "--zoom-x": pct(centre.x / W),
    "--zoom-y": pct(centre.y / H),
    "--zoom-x-tall": pct((centre.x - portraitX) / portraitWidth),
    // the cut-out, wide frame and portrait slice
    "--fig-x": pct(figure.x / W),
    "--fig-w": pct(figure.width / W),
    "--fig-x-tall": pct((figure.x - portraitX) / portraitWidth),
    "--fig-w-tall": pct(figure.width / portraitWidth),
    "--fig-y": pct(figure.y / H),
    "--fig-h": pct(figure.height / H),
  } as CSSProperties;

  return (
    <section
      aria-label={label}
      data-header-tone="dark"
      data-stack={stack || undefined}
      className={cn("hero relative isolate h-svh overflow-hidden bg-brand", className)}
    >
      <div className="hero-frame">
      <div className="hero-stage" style={stageVars}>
        <picture>
          <source media={PORTRAIT} srcSet={portraitSrcSet} sizes="100vw" />
          {/* Art direction needs <picture>; getImageProps keeps next/image's optimisation. */}
          <img {...img} srcSet={srcSet} alt={photo.alt} className="h-full w-full object-cover" style={style} />
        </picture>
        <Rings scene={scene} viewBox={`0 0 ${W} ${H}`} className="hero-rings-wide" />
        <Rings scene={scene} viewBox={`${portraitX} 0 ${portraitWidth} ${H}`} className="hero-rings-tall" />
        {/* The person lies or stands above the rings. */}
        <div className="hero-figure">
          {/* eslint-disable-next-line @next/next/no-img-element -- getImageProps output, optimised by next/image */}
          <img {...figureImg} srcSet={figureSrcSet} alt="" className="h-full w-full" />
        </div>
      </div>
      </div>
      {/* Phones and the left of wide screens: the grass or water deepens beneath the words. */}
      <div aria-hidden="true" className="hero-shade absolute inset-0" />
      {children}
      <RestHeroMotion />
    </section>
  );
}
