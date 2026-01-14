import { GalleryImage } from "../../types/gallery";

const imageModules = import.meta.glob<{ default: string }>(
  "./*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true }
);

export const galleryImages: GalleryImage[] = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, module], index) => {
    const filename = path.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "";
    return {
      id: String(index),
      src: module.default,
      alt: filename.replace(/[-_]/g, " "),
    };
  });
