/**
 * The homepage opening (components/home/RestHero.tsx): "Restorative Posture",
 * option one of the client's landing page design (Ullidam_Landing_Page.pdf,
 * 8 December 2026). A still photograph, no scroll animation.
 *
 * The photograph is a stand-in cut from that PDF (its screenshot, with the
 * baked-in header and headline removed): about 1600 px wide, enlarged. When
 * the designer's original file arrives, replace both files below and run
 * `npm run photos:blur`.
 */
export const HERO = {
  src: "/photos/hero-rest.jpg",
  /** Phones: a portrait crop centred on her. */
  portraitSrc: "/photos/hero-rest-portrait.jpg",
  alt: "A woman lies at rest on dark green grass, eyes closed, one hand over her middle, white petals scattered around her.",
  /** Where the frame stays anchored when the screen is narrower than the photograph. */
  position: "62% 50%",
} as const;

export const FILM_COPY = {
  title: "A calm space for your mind.",
  lead: "Confidential online counselling and psychiatric care, in Malayalam and English.",
} as const;
