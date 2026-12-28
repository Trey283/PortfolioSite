// Build guard: every phone variant referenced by srcset / <source media>
// must exist and be smaller than its original, or phones get a broken image.
import { readFileSync, statSync } from "node:fs";
const size = (p) => statSync(new URL(`../public/${p.replace(/^\.\//, "")}`, import.meta.url)).size;
const pairs = JSON.parse(readFileSync(new URL("../mobile-images.json", import.meta.url)))
  .map((src) => [src, src.replace(/\.jpg$/, "-960.jpg")]);
for (const name of ["demo", "matrix-demo"])
  pairs.push([`media/nablanotes/${name}.mp4`, `media/nablanotes/${name}-720.mp4`]);
for (const [original, small] of pairs)
  if (!(size(small) < size(original))) throw new Error(`${small} is not smaller than ${original}`);
console.log(`mobile media ok (${pairs.length} variants)`);
