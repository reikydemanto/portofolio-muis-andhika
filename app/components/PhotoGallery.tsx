"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type GalleryPhoto = {
  key: string;
  src: string;
  alt: string;
};

export default function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    if (!selectedPhoto) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPhoto(null);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedPhoto]);

  return (
    <>
      <div className="documentation-gallery">
        {photos.map((photo) => (
          <button
            className="documentation-gallery-item"
            key={photo.key}
            type="button"
            aria-label={`Perbesar foto: ${photo.alt}`}
            onClick={() => setSelectedPhoto(photo)}
          >
            <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 100vw, 33vw" />
          </button>
        ))}
      </div>
      {selectedPhoto && (
        <div
          className="documentation-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau foto"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedPhoto(null);
          }}
        >
          <button
            className="documentation-lightbox-close"
            type="button"
            aria-label="Tutup pratinjau"
            onClick={() => setSelectedPhoto(null)}
          >
            ×
          </button>
          <div className="documentation-lightbox-image">
            <Image src={selectedPhoto.src} alt={selectedPhoto.alt} fill sizes="100vw" />
          </div>
          <p>{selectedPhoto.alt}</p>
        </div>
      )}
    </>
  );
}
