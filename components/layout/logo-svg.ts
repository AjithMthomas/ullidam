import { theme } from "@/theme";
import { HORIZONTAL, MARK, PATTERN, STACKED_TAGLINE } from "./logo-paths";

/** Generated images (link previews, icons) take the logo as an <img> source, not as inline SVG. */
const dataUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

const svg = (viewBox: string, width: number, height: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${viewBox}">${body}</svg>`;

export const markUri = (fill: string = theme.leaf) =>
  dataUri(svg(MARK.viewBox, MARK.width, MARK.height, `<path fill="${fill}" d="${MARK.mark}"/>`));

/** The primary logo with its tagline, for dark backgrounds (bundle 8). */
export const stackedOnDarkUri = () =>
  dataUri(
    svg(
      STACKED_TAGLINE.viewBox,
      STACKED_TAGLINE.width,
      STACKED_TAGLINE.height,
      `<path fill="${theme.leaf}" d="${STACKED_TAGLINE.mark}"/><path fill="${theme.onPrimary}" d="${STACKED_TAGLINE.text}"/>`,
    ),
  );

/** Mark beside the wordmark, for dark backgrounds (bundle 12). */
export const horizontalOnDarkUri = () =>
  dataUri(
    svg(
      HORIZONTAL.viewBox,
      HORIZONTAL.width,
      HORIZONTAL.height,
      `<path fill="${theme.leaf}" d="${HORIZONTAL.mark}"/><path fill="${theme.onPrimary}" d="${HORIZONTAL.text}"/>`,
    ),
  );

/** One row of the brand pattern, `width` px wide and `height` px tall. */
export const patternRowUri = (width: number, height: number) => {
  const scale = height / PATTERN.rowHeight;
  const count = Math.ceil(width / (PATTERN.tileWidth * scale)) + 1;
  const spirals = Array.from({ length: count }, (_, i) => `<path transform="translate(${i * PATTERN.tileWidth} 0)" d="${PATTERN.spiral.d}"/>`).join("");
  return dataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><g fill="${theme.pattern}" transform="scale(${scale})">${spirals}<rect y="${PATTERN.line.y}" width="${width / scale}" height="${PATTERN.line.height}"/></g></svg>`,
  );
};
