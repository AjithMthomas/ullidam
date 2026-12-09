import { ImageResponse } from "next/og";
import { patternRowUri, stackedOnDarkUri } from "@/components/layout/logo-svg";
import { STACKED_TAGLINE as STACKED } from "@/components/layout/logo-paths";
import { siteConfig } from "@/data/site-config";
import { theme } from "@/theme";

// The link preview for every page without its own: the primary logo, and
// nothing clinical that could expose whoever receives the link.
export const alt = `${siteConfig.name}: ${siteConfig.tagline}.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LOGO_WIDTH = 380;
const ROW = 46;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", background: theme.primary }}>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered to a PNG, never in the page */}
          <img src={stackedOnDarkUri()} width={LOGO_WIDTH} height={Math.round((LOGO_WIDTH * STACKED.height) / STACKED.width)} alt="" />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={patternRowUri(1200, ROW)} width={1200} height={ROW} alt="" style={{ marginBottom: 34 }} />
      </div>
    ),
    size,
  );
}
