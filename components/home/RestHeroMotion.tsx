"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * The spiral openings' motion (components/home/SpiralHero.tsx). At rest the spiral
 * turns slowly (CSS, globals.css .hero-spin), paused whenever the opening is
 * off screen. Scrolling the first screen turns it further, widens it and
 * unwinds it from the centre outwards, while the words lift away: the loop
 * opens and hands the eye to the next section. No pinning; phones get a
 * gentler version; reduced motion gets none of it. Openings without a photo
 * stage or lifting words (the /diaspora arch) only turn and unwind the rings.
 */
export function RestHeroMotion() {
  const anchor = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const hero = anchor.current?.closest<HTMLElement>(".hero");
    if (!hero) return;

    // Rest the idle turn while nobody can see it.
    const watch = new IntersectionObserver(([entry]) => {
      hero.dataset.still = entry.isIntersecting ? "false" : "true";
    });
    watch.observe(hero);

    const rings = Array.from(hero.querySelectorAll<SVGPathElement>(".hero-ring, .hero-ring-halo"));
    const turners = Array.from(hero.querySelectorAll<SVGGElement>(".hero-scroll"));
    const stage = hero.querySelector<HTMLElement>(".hero-stage");
    const copy = hero.querySelector<HTMLElement>("[data-hero-copy]");
    const length = rings[0]?.getTotalLength() ?? 0;
    rings.forEach((ring) => {
      ring.style.strokeDasharray = `${length} ${length}`;
    });

    const mm = gsap.matchMedia();
    mm.add({ motion: MOTION_OK, small: "(max-width: 767px), (max-aspect-ratio: 4/5)", tall: "(max-aspect-ratio: 4/5)" }, (context) => {
      const { motion, small, tall } = context.conditions as { motion: boolean; small: boolean; tall: boolean };
      // Stacked openings on tall screens put the words below the photo: they must stay readable while scrolling.
      const keepCopy = tall && hero.dataset.stack !== undefined;
      if (!motion || !length) return;
      // How far the loop turns, widens and unwinds over the first screen of scrolling.
      const move = small ? { turn: -55, grow: 0.4, unwind: 0.3, zoom: 0.03 } : { turn: -110, grow: 0.85, unwind: 0.5, zoom: 0.06 };

      const apply = (p: number) => {
        const e = p * p * (3 - 2 * p); // smooth start and finish
        turners.forEach((g) => {
          g.style.transform = `rotate(${(move.turn * e).toFixed(2)}deg) scale(${(1 + move.grow * e).toFixed(4)})`;
        });
        rings.forEach((ring) => {
          ring.style.strokeDashoffset = (-move.unwind * length * e).toFixed(1);
        });
        hero.style.setProperty("--ring-fade", (1 - 0.65 * e).toFixed(3));
        stage?.style.setProperty("--zoom", (1 + move.zoom * e).toFixed(4));
        if (keepCopy || !copy) return;
        const lift = Math.min(1, p / 0.55);
        copy.style.opacity = (1 - lift).toFixed(3);
        copy.style.transform = `translateY(${(-36 * lift).toFixed(1)}px)`;
      };

      apply(0);
      ScrollTrigger.create({
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
        onUpdate: (self) => apply(self.progress),
        onRefresh: (self) => apply(self.progress),
      });
      return () => {
        apply(0);
        if (!copy) return;
        copy.style.opacity = "";
        copy.style.transform = "";
      };
    });

    return () => {
      watch.disconnect();
      mm.revert();
    };
  });

  return <span ref={anchor} hidden />;
}
