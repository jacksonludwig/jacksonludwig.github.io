import { useState } from "react";
import { galleryImages } from "../assets/gallery";
import GalleryImage from "./GalleryImage";
import Lightbox from "./Lightbox";

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);

  const goToPrev = () => {
    if (selectedIndex !== null && selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1);
    }
  };

  const goToNext = () => {
    if (selectedIndex !== null && selectedIndex < galleryImages.length - 1) {
      setSelectedIndex(selectedIndex + 1);
    }
  };

  if (galleryImages.length === 0) {
    return null;
  }

  return (
    <>
      <section className="w-full max-w-[50rem] mt-8">
        <h2 className="text-slate-700 text-lg mb-4 font-medium">gallery</h2>

        <div className="columns-2 md:columns-3 gap-3">
          {galleryImages.map((image, index) => (
            <GalleryImage
              key={image.id}
              image={image}
              onClick={() => openLightbox(index)}
            />
          ))}
        </div>
      </section>

      {selectedIndex !== null && (
        <Lightbox
          image={galleryImages[selectedIndex]}
          onClose={closeLightbox}
          onPrev={goToPrev}
          onNext={goToNext}
          hasPrev={selectedIndex > 0}
          hasNext={selectedIndex < galleryImages.length - 1}
        />
      )}
    </>
  );
}
