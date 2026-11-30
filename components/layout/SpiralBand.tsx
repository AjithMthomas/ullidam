import { useId } from "react";
import { cn } from "@/lib/cn";
import { PATTERN } from "./logo-paths";

/**
 * The brand pattern (identity, page 13) as a still, decorative band on Deep
 * Forest: rows of spirals resting on an unbroken line. Never under text.
 */
export function SpiralBand({ rows = 2, className }: { rows?: 1 | 2; className?: string }) {
  const id = `spiral-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const { tileWidth, rowHeight, shift, line, spiral } = PATTERN;
  // Drawn at 38% of the PDF's size: quiet, but every spiral still reads on a phone.
  const scale = 0.38;
  return (
    <div aria-hidden="true" className={cn("overflow-hidden bg-brand", className)}>
      <svg width="100%" height={rowHeight * rows * scale} className="block fill-pattern">
        <defs>
          <pattern
            id={id}
            width={tileWidth}
            height={rowHeight * 2}
            patternUnits="userSpaceOnUse"
            patternTransform={`scale(${scale})`}
          >
            <path d={spiral.d} />
            {/* The second row, shifted; drawn twice so it continues across the tile's edge. */}
            <path d={spiral.d} transform={`translate(${shift} ${rowHeight})`} />
            <path d={spiral.d} transform={`translate(${shift - tileWidth} ${rowHeight})`} />
            <rect x="-1" y={line.y} width={tileWidth + 2} height={line.height} />
            <rect x="-1" y={rowHeight + line.y} width={tileWidth + 2} height={line.height} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}
