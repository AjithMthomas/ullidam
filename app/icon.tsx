import { ImageResponse } from "next/og";
import { MARK } from "@/components/layout/logo-paths";
import { markUri } from "@/components/layout/logo-svg";
import { theme } from "@/theme";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** The mark on Deep Forest, as the identity's app icon (page 14). */
export function BrandMark({ scale, rounded = true }: { scale: number; rounded?: boolean }) {
  const height = 42 * scale;
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: theme.primary,
        // Phones cut the corners themselves: a rounded image would show black there.
        borderRadius: rounded ? 16 * scale : 0,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- rendered to a PNG, never in the page */}
      <img src={markUri()} width={(height * MARK.width) / MARK.height} height={height} alt="" />
    </div>
  );
}

export default function Icon() {
  return new ImageResponse(<BrandMark scale={1} />, size);
}
