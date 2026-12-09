import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { FILM_COPY } from "@/data/film";
import { SCENES } from "@/data/hero-spiral";
import { PRIMARY_CTA } from "@/data/site-config";
import { SpiralHero } from "./SpiralHero";

/**
 * The homepage opening, "Restorative Posture" (docs/specs/landing-option-one.md):
 * the photograph fills the screen and the green spiral turns slowly around
 * her (components/home/SpiralHero.tsx).
 */
export function RestHero() {
  return (
    <SpiralHero scene={SCENES.home} label="Welcome" className="landing-host min-h-[36rem]">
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
    </SpiralHero>
  );
}
