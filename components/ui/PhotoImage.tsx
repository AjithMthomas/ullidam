import Image, { type ImageProps } from "next/image";
import { PHOTO_BLUR } from "@/data/photo-blur";

/**
 * next/image with a soft blurred version of the photograph behind it until it
 * arrives, so a slow connection never shows an empty box. A photo without an
 * entry in data/photo-blur.ts (npm run photos:blur) behaves as a plain Image.
 */
export default function PhotoImage({ alt, ...props }: ImageProps) {
  const blur = typeof props.src === "string" ? PHOTO_BLUR[props.src] : undefined;
  return <Image alt={alt} {...props} {...(blur ? { placeholder: "blur", blurDataURL: blur } : null)} />;
}
