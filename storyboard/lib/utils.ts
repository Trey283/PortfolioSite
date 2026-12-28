import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import mobileImages from "@/mobile-images.json";
const scaled = new Set<string>(mobileImages);
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
/** Phone-sized srcset for cover photos listed in mobile-images.json, which
 *  scripts/mobile-media.sh regenerates with a 960px "-960.jpg" sibling for
 *  each. Anything else (small, PNG, WebP, detail galleries) returns undefined. */
export function mobileSrcSet(src: string) {
  return scaled.has(src)
    ? `${src.replace(/\.jpg$/, "-960.jpg")} 960w, ${src} 1600w`
    : undefined;
}
