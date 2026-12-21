/** Comparison modes keep the same aligned layout and change one effect at a time. */
export const galleryOptions = [
  {
    id: "windows",
    label: "1. Window reveal",
    description: "Photos open as you scroll. The project rows stay aligned.",
  },
  {
    id: "morph",
    label: "2. Morph cards",
    description:
      "Hover or tap a card to explore. Use the arrows or swipe through project images.",
  },
  {
    id: "still",
    label: "Still",
    description:
      "The aligned gallery without either animation, for comparison.",
  },
] as const;

export type GalleryMode = (typeof galleryOptions)[number]["id"];

export function isGalleryMode(value: unknown): value is GalleryMode {
  return galleryOptions.some((option) => option.id === value);
}

export function getGalleryMode(value: unknown): GalleryMode {
  return isGalleryMode(value) ? value : "morph";
}
