import type { ReactNode } from "react";
import { RestHeroMotion } from "@/components/home/RestHeroMotion";
import PhotoImage from "@/components/ui/PhotoImage";
import { SPIRAL, SPIRAL_D } from "@/data/hero-spiral";
import { PHOTOS } from "@/data/photos";

const PHOTO = PHOTOS.nriHero;

/**
 * The /diaspora opening's picture: a photograph in a tall arch on the white
 * page, the brand spiral turning slowly behind it (the same spiral as the
 * homepage, centred on the arch and faded before it reaches the words), and
 * `children` (the example chat) leaning in front of the arch's lower corner,
 * clear of her face. Phones stack the arch above the chat. The section around
 * it carries the `hero` class so RestHeroMotion can pause the turn off screen
 * and unwind the rings as the page scrolls.
 */
export function ArchPicture({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      <div className="relative mx-auto w-[min(82%,19rem)] lg:absolute lg:top-0 lg:right-0 lg:w-[18rem] xl:-right-10 xl:w-[21rem]">
        <svg
          viewBox="-1000 -1000 2000 2000"
          aria-hidden="true"
          className="nri-rings pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[44rem] -translate-x-1/2 -translate-y-1/2 lg:size-[64rem] xl:size-[72rem]"
        >
          <g className="hero-spin">
            <g className="hero-scroll">
              <path d={SPIRAL_D} className="hero-ring-halo" fill="none" strokeWidth={SPIRAL.strokeWidth * 3} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              <path d={SPIRAL_D} className="hero-ring" fill="none" strokeWidth={1.75} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </g>
          </g>
        </svg>
        <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[2rem] bg-canvas-muted shadow-card lg:aspect-auto lg:h-[24.5rem] xl:h-[28.5rem]">
          <PhotoImage
            src={PHOTO.src}
            alt={PHOTO.alt}
            fill
            preload
            sizes="(min-width: 1280px) 336px, (min-width: 1024px) 288px, 82vw"
            className="object-cover"
            style={{ objectPosition: PHOTO.position }}
          />
        </div>
      </div>

      <div className="relative z-10 -mt-16 lg:mt-0 lg:w-[19rem] lg:pt-[9.5rem] xl:w-[20rem] xl:pt-[11rem]">{children}</div>
      <RestHeroMotion />
    </div>
  );
}
