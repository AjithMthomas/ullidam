/**
 * ULLIDAM THEME: the one file that colours the entire site.
 *
 * To retheme, change the palette below (and, if you like, which palette
 * colour plays which role). Everything else follows automatically: Tailwind
 * utilities, buttons, cards, the illustrated scenes, the rain, the clinician
 * badges, the favicon and the browser's address-bar colour.
 *
 * After changing a role, run `npm run verify`: contrast against the page
 * surface matters for anxious and low-vision readers (text needs 4.5:1).
 */

/* 1. THE PALETTE: the raw colours, from the Ullidam Visual Identity (29 November 2026). */
export const palette = {
  /** Primary: the signature mark. 2.6:1 on the page, so never text or a lone control edge on light. */
  vitalLeaf: "#65AD27",
  /** Primary: the institutional anchor. */
  deepForest: "#05472A",
  /** Primary: the reading canvas. */
  softAlabaster: "#F6F7F2",
  /** Secondary: cards, callouts and active booking slots. */
  meadowTint: "#E4EEDB",
  /** Secondary: framing and dividers, the one warm note. */
  warmOat: "#D8CFC2",
  /** Secondary: body text. */
  deepSlate: "#212623",
  white: "#FFFFFF",
  /** The logo's own inks and the pattern on Deep Forest, as drawn in the identity (pages 3, 4, 13). */
  logoBlack: "#000000",
  logoTagline: "#183D32",
  patternLeaf: "#1E741C",
  /** Functional signals (not in the identity): keep these recognisable whatever the palette. */
  available: "#2E7D5B",
  fillingFast: "#C27803",
  /** WhatsApp's own brand green, for the floating chat button only. */
  whatsapp: "#25D366",
  unavailable: "#858D89",
  danger: "#A4402B",
} as const;

/* Helpers for derived shades (pure maths, identical on server and client). */
const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
/** Blend `a` toward `b` by `amount` (0 to 1). */
export function mix(a: string, b: string, amount: number): string {
  const from = channels(a);
  const to = channels(b);
  return `#${from.map((v, i) => Math.round(v + (to[i] - v) * amount).toString(16).padStart(2, "0")).join("")}`;
}
const BLACK = "#000000";
const p = palette;

/* 2. THE ROLES: what each colour does. Change these to re-cast the palette. */
export const theme = {
  /** Headings, primary buttons, dark bands, the footer, the logo. */
  primary: p.deepForest,
  primaryHover: mix(p.deepForest, p.vitalLeaf, 0.18),
  /** The exact brand green, for the mark and decoration only (see vitalLeaf above). */
  leaf: p.vitalLeaf,
  /** The wordmark on light and on dark, the tagline under the primary logo, and the brand pattern. */
  logoWord: mix(p.deepSlate, p.meadowTint, 0.28),
  logoWordOnDark: p.meadowTint,
  logoTagline: p.logoTagline,
  pattern: p.patternLeaf,
  /** Links, icons, active lines, focus rings: Vital Leaf deepened until it passes 4.5:1 as text. */
  secondary: mix(p.vitalLeaf, p.deepForest, 0.55),
  /** Secondary for small text (labels): a little deeper. */
  secondaryInk: mix(p.vitalLeaf, p.deepForest, 0.75),
  /** Soft backgrounds: portrait wells, accent pills. Text on it must be ink or primary. */
  tertiary: mix(p.meadowTint, p.vitalLeaf, 0.55),
  tertiarySoft: mix(p.meadowTint, p.vitalLeaf, 0.14),
  /** Leaf highlight: active fills behind dark text only (too pale for lines or text). */
  highlight: mix(p.meadowTint, p.vitalLeaf, 0.3),

  /** The page itself. */
  surface: p.softAlabaster,
  /** Alternate sections and quiet cards, so long pages breathe. */
  surfaceMuted: p.meadowTint,
  /** Cards and panels that sit above the page. */
  surfaceRaised: p.white,
  line: p.warmOat,
  /** Control and chip borders: Warm Oat deepened to 3:1. */
  lineStrong: mix(p.warmOat, p.deepSlate, 0.45),

  /** Text: strongest to quietest. All pass 4.5:1 on surface and surfaceMuted. */
  ink: p.deepSlate,
  inkSoft: mix(p.deepSlate, p.meadowTint, 0.2),
  inkMuted: mix(p.deepSlate, p.meadowTint, 0.28),

  /** Text and accents on primary or night backgrounds. */
  onPrimary: p.softAlabaster,
  onPrimaryMuted: p.meadowTint,
  /** Vital Leaf lightened: the pure colour is only 3.9:1 on Deep Forest. */
  accentOnDark: mix(p.vitalLeaf, p.white, 0.4),

  /** Darkness under text that sits over the film. */
  night: mix(p.deepForest, BLACK, 0.5),
  nightSoft: mix(p.deepForest, BLACK, 0.25),

  /** Warm light and thin warm accents. */
  glow: p.warmOat,

  /** Status beacons and errors. */
  statusOpen: p.available,
  statusFast: p.fillingFast,
  statusGone: p.unavailable,
  danger: p.danger,

  /** The floating WhatsApp button once the visitor has scrolled past the landing. */
  whatsapp: p.whatsapp,

  /** Shadow tint (used at low opacity). */
  shadow: mix(p.deepForest, BLACK, 0.45),

  /** Materials of the therapist badges on the homepage. */
  lanyard: p.deepForest,
  lanyardTwist: p.vitalLeaf,
  clipLight: p.white,
  clipMid: p.warmOat,
  clipDark: mix(p.warmOat, p.deepSlate, 0.55),
} as const;

export type ThemeRole = keyof typeof theme;

/** CSS custom properties for every role: `--theme-primary`, `--theme-surface-muted`, ... */
export function themeCss(): string {
  const toKebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
  const vars = Object.entries(theme)
    .map(([role, value]) => `--theme-${toKebab(role)}:${value};`)
    .join("");
  return `:root{${vars}}`;
}
