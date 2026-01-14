import { GalleryImage as GalleryImageType } from "../types/gallery";

interface GalleryImageProps {
  image: GalleryImageType;
  onClick: () => void;
}

export default function GalleryImage({ image, onClick }: GalleryImageProps) {
  return (
    <button
      onClick={onClick}
      className="block w-full mb-3 overflow-hidden rounded-md cursor-pointer group focus:outline-none focus:ring-2 focus:ring-cyan-500"
    >
      <img
        src={image.src}
        alt={image.alt}
        className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
      />
    </button>
  );
}
