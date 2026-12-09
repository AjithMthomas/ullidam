/**
 * The homepage opening's spiral rings (components/home/RestHero.tsx), drawn
 * as a vector over the ring-free photograph so they can turn.
 *
 * Coordinates are the photograph's own (1606 x 899, the site area cut from
 * the landing design PDF). The spiral is logarithmic, centred on the hand
 * resting over her middle, and grows by `growth` each turn, close to the ring
 * spacing in the design. Pure maths, so server and browser draw the same path.
 */
export const HERO_FRAME = {
  width: 1606,
  height: 899,
  /** Phones and tall windows show this slice (the portrait photo). */
  portrait: { x: 940, width: 560 },
} as const;

/** Her cut-out (public/photos/hero-rest-figure.png), in the same coordinates. */
export const HERO_FIGURE = { x: 979, y: 139, width: 480, height: 692 } as const;

// Three or four rings in view, spaced like the design's (about 245, 430 and 750 from her centre).
export const SPIRAL = { cx: 1175, cy: 400, r0: 80, growth: 1.75, rMax: 2300, strokeWidth: 2.4 } as const;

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
