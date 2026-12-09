/**
 * The homepage opening (components/home/RestHero.tsx): "Restorative Posture",
 * option one of the client's landing page design (Ullidam_Landing_Page.pdf,
 * 8 December 2026). A still photograph with a slowly turning spiral (no pinned scroll scene).
 *
 * The photograph is cut from that PDF (its screenshot, with the baked-in
 * header, headline and spiral rings removed): about 1600 px wide, enlarged.
 * The rings are drawn as a vector instead (data/hero-spiral.ts) so they can
 * turn, and her cut-out sits above them. After replacing any of the three
 * files, keep the same frame and run `npm run photos:blur`.
 */
export const HERO = {
  // "-v2": the ring-free photo. A new name, so no browser or image cache keeps showing the old one.
  src: "/photos/hero-rest-v2.jpg",
  /** Phones: a portrait crop centred on her. */
  portraitSrc: "/photos/hero-rest-portrait-v2.jpg",
  /** Her cut-out, so the spiral rings can pass behind her (data/hero-spiral.ts). */
  figureSrc: "/photos/hero-rest-figure.png",
  alt: "A woman lies at rest on dark green grass, eyes closed, one hand over her middle, white petals scattered around her.",
  /** Where the frame stays anchored when the screen is narrower than the photograph. */
  position: "62% 50%",
} as const;

export const FILM_COPY = {
  title: "A calm space for your mind.",
  lead: "Confidential online counselling and psychiatric care, in Malayalam and English.",
} as const;
