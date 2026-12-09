/**
 * The spiral heroes (components/home/SpiralHero.tsx): a photograph from the
 * client's landing design PDF with its printed rings and text removed, the
 * brand spiral drawn over it as a vector so it can turn, and the person cut
 * out above it so the rings pass behind them.
 *
 * Each scene uses its photograph's own coordinates (1606 x 899, the site area
 * cut from the PDF). The spiral is logarithmic and grows by `growth` each
 * turn, close to the ring spacing in the design. Pure maths, so server and
 * browser draw the same path.
 */
export interface SpiralScene {
  photo: { src: string; portraitSrc: string; alt: string };
  /** The person, cut out (a transparent PNG), and where that crop sits in the frame. */
  figure: { src: string; x: number; y: number; width: number; height: number };
  /** Phones and tall windows show the slice starting at `portraitX` (the portrait photo). */
  frame: { width: number; height: number; portraitX: number; portraitWidth: number };
  /** The spiral's centre, in frame coordinates. */
  centre: { x: number; y: number };
  /** Where the frame stays anchored when the screen crops it (0 to 1): across, down, and down on tall screens. */
  anchor: { x: number; y: number; tallY: number };
}

/**
 * Photographs carry "-v2" or a new name whenever their content changes, so no
 * browser or image cache keeps showing an old one.
 */
export const SCENES = {
  /** Homepage, option one: resting on the grass. Centred on the hand over her middle. */
  home: {
    photo: {
      src: "/photos/hero-rest-v2.jpg",
      portraitSrc: "/photos/hero-rest-portrait-v2.jpg",
      alt: "A woman lies at rest on dark green grass, eyes closed, one hand over her middle, white petals scattered around her.",
    },
    figure: { src: "/photos/hero-rest-figure.png", x: 979, y: 139, width: 480, height: 692 },
    frame: { width: 1606, height: 899, portraitX: 940, portraitWidth: 560 },
    centre: { x: 1175, y: 400 },
    anchor: { x: 0.62, y: 0.5, tallY: 0.3 },
  },
  /** Services, option two: a steadying breath by the water. Centred on her head. */
  services: {
    photo: {
      src: "/photos/hero-services.jpg",
      portraitSrc: "/photos/hero-services-portrait.jpg",
      alt: "A woman by still water and soft green trees, eyes closed, face tilted up to the light.",
    },
    figure: { src: "/photos/hero-services-figure.png", x: 983, y: 325, width: 623, height: 574 },
    frame: { width: 1606, height: 899, portraitX: 900, portraitWidth: 560 },
    centre: { x: 1180, y: 455 },
    anchor: { x: 0.7, y: 0.5, tallY: 0.25 },
  },
} as const satisfies Record<string, SpiralScene>;

// Three or four rings in view, spaced like the design's (about 245, 430 and 750 from the centre).
export const SPIRAL = { r0: 80, growth: 1.75, rMax: 2300, strokeWidth: 2.4 } as const;

/** The spiral as cubic curves, drawn around (0, 0): eight segments per turn, from the centre outwards. */
function spiralPath({ r0, growth, rMax }: { r0: number; growth: number; rMax: number }): string {
  const b = Math.log(growth) / (2 * Math.PI);
  const end = Math.log(rMax / r0) / b;
  const step = Math.PI / 4;
  const at = (t: number) => {
    const r = r0 * Math.exp(b * t);
    return { x: r * Math.cos(t), y: r * Math.sin(t), dx: r * (b * Math.cos(t) - Math.sin(t)), dy: r * (b * Math.sin(t) + Math.cos(t)) };
  };
  const f = (n: number) => n.toFixed(1);
  let p = at(0);
  let d = `M${f(p.x)} ${f(p.y)}`;
  for (let t = step; t <= end + 1e-9; t += step) {
    const q = at(t);
    // Hermite to Bezier: control points a third of the step along each tangent.
    d += `C${f(p.x + (p.dx * step) / 3)} ${f(p.y + (p.dy * step) / 3)} ${f(q.x - (q.dx * step) / 3)} ${f(q.y - (q.dy * step) / 3)} ${f(q.x)} ${f(q.y)}`;
    p = q;
  }
  return d;
}

export const SPIRAL_D = spiralPath(SPIRAL);
