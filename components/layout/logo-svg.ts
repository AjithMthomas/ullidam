import { theme } from "@/theme";
import { MARK, PATTERN, STACKED, TAGLINE, WORDMARK } from "./logo-paths";

/** Generated images (link previews, icons) take the logo as an <img> source, not as inline SVG. */
const dataUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

const svg = (width: number, height: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`;

export const markUri = (fill: string = theme.leaf) => dataUri(svg(MARK.width, MARK.height, `<path fill="${fill}" d="${MARK.d}"/>`));

/** The primary logo for dark backgrounds (identity, page 3). */
export const stackedOnDarkUri = () =>
  dataUri(
    svg(
      STACKED.width,
      STACKED.height,
      `<path fill="${theme.leaf}" transform="translate(${STACKED.mark.x} ${STACKED.mark.y})" d="${MARK.d}"/>` +
        `<path fill="${theme.onPrimary}" transform="translate(${STACKED.word.x} ${STACKED.word.y})" d="${WORDMARK.d}"/>` +
        `<path fill="${theme.onPrimary}" transform="translate(${STACKED.tagline.x} ${STACKED.tagline.y})" d="${TAGLINE.d}"/>`,
    ),
  );

/** One row of the brand pattern, `width` px wide and `height` px tall. */
export const patternRowUri = (width: number, height: number) => {
  const scale = height / PATTERN.rowHeight;
  const count = Math.ceil(width / (PATTERN.tileWidth * scale)) + 1;
  const spirals = Array.from({ length: count }, (_, i) => `<path transform="translate(${i * PATTERN.tileWidth} 0)" d="${PATTERN.spiral.d}"/>`).join("");
  return dataUri(
    svg(
      width,
      height,
      `<g fill="${theme.pattern}" transform="scale(${scale})">${spirals}<rect y="${PATTERN.line.y}" width="${width / scale}" height="${PATTERN.line.height}"/></g>`,
    ),
  );
};
