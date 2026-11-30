import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/**
 * Horizontal frame: one consistent max width and gutter across the site. The
 * gutter is never narrower than the social rail fixed to the right edge
 * (FloatingWhatsApp), so the rail cannot cover what people read or tap.
 */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-6xl px-7 sm:px-8 lg:px-12", className)} {...props} />;
}
