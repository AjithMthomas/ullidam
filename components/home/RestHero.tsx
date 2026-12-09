import { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { FILM_COPY, HERO } from "@/data/film";
import { FILM_BLUR } from "@/data/photo-blur";
import { PRIMARY_CTA } from "@/data/site-config";

/** Portrait screens (phones, tall windows) get the portrait crop. */
const PORTRAIT = "(max-aspect-ratio: 4/5)";

/**
 * The homepage opening, "Restorative Posture" (docs/specs/landing-option-one.md):
 * one still photograph filling the screen, the header over it, the headline
 * and the booking action at the bottom left. No scroll animation; the words
 * settle in once (skipped under reduced motion).
 */
export function RestHero() {
  const common = { alt: HERO.alt, fill: true, sizes: "100vw", quality: 85 } as const;
  const {
    props: { srcSet: portraitSrcSet },
  } = getImageProps({ ...common, src: HERO.portraitSrc });
  const {
    props: { srcSet, style, ...img },
  } = getImageProps({ ...common, src: HERO.src, loading: "eager", fetchPriority: "high" });
  const wideBlur = FILM_BLUR[HERO.src];
  const portraitBlur = FILM_BLUR[HERO.portraitSrc];

  return (
    <section aria-label="Welcome" data-header-tone="dark" className="landing-host relative isolate h-svh min-h-[36rem] overflow-hidden bg-brand">
      {wideBlur && portraitBlur ? (
        <div
          aria-hidden="true"
          className="hero-first-light absolute inset-0 -z-10"
          style={{ "--wide": `url(${wideBlur})`, "--portrait": `url(${portraitBlur})`, "--position": HERO.position } as CSSProperties}
        />
      ) : null}
      <picture>
        <source media={PORTRAIT} srcSet={portraitSrcSet} sizes="100vw" />
        {/* Art direction needs <picture>; getImageProps keeps next/image's optimisation. */}
        <img
          {...img}
          srcSet={srcSet}
          alt={HERO.alt}
          className="-z-10 object-cover [object-position:var(--position)] [@media(max-aspect-ratio:4/5)]:[object-position:50%_30%]"
          style={{ ...style, "--position": HERO.position } as CSSProperties}
        />
      </picture>
      {/* Phones only: the words sit over her feet, so the grass deepens beneath them. */}
      <div aria-hidden="true" className="hero-shade absolute inset-0 -z-10" />

      <Container className="flex h-full flex-col justify-end pb-12 sm:pb-14 lg:pb-14">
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
      </Container>
    </section>
  );
}
