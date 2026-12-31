"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { GalleryLightbox } from "./GalleryLightbox";
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  MAX_GRID_PHOTOS,
  type GalleryCategoryId,
} from "./gallery-data";

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategoryId>("semua");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === "semua") {
      return GALLERY_PHOTOS;
    }
    return GALLERY_PHOTOS.filter((photo) => photo.category === selectedCategory);
  }, [selectedCategory]);

  const gridPhotos = useMemo(
    () => filteredPhotos.slice(0, MAX_GRID_PHOTOS),
    [filteredPhotos]
  );

  return (
    <section
      id="galeri"
      aria-labelledby="galeri-heading"
      className="scroll-mt-20 rounded-2xl border border-stone-200/80 bg-white/80 p-6 sm:p-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="galeri-heading"
            className="text-xl font-semibold text-stone-900 sm:text-2xl"
          >
            Galeri
          </h2>
          <p className="mt-1.5 text-sm text-stone-600">
            Foto area villa dikelompokkan berdasarkan ruangan. Gambar berikut
            merupakan placeholder sementara sebelum foto asli dipasang.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setLightboxIndex(0)}
          className="inline-flex shrink-0 items-center justify-center rounded-full border border-emerald-900 bg-white px-4 py-2 text-sm font-semibold text-emerald-900 transition-colors hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
        >
          Lihat semua ({filteredPhotos.length})
        </button>
      </div>

      {/* Category filter pills */}
      <div
        role="group"
        aria-label="Kelompok foto galeri"
        className="mt-5 flex flex-wrap gap-2"
      >
        {GALLERY_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => {
                setSelectedCategory(category.id);
                setLightboxIndex(null);
              }}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 sm:text-sm ${
                isSelected
                  ? "bg-emerald-900 text-white"
                  : "border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {/* 6-8 photo grid */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {gridPhotos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setLightboxIndex(index)}
            aria-label={`Buka foto ${photo.title} (${photo.categoryLabel})`}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-stone-200 bg-stone-100 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 240px"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/80 via-stone-950/35 to-transparent p-2.5 sm:p-3"
            >
              <span className="block text-[11px] font-medium text-emerald-200">
                {photo.categoryLabel}
              </span>
              <span className="block truncate text-xs font-semibold text-white sm:text-sm">
                {photo.title}
              </span>
            </div>
          </button>
        ))}
      </div>

      {filteredPhotos.length > gridPhotos.length && (
        <div className="mt-5 flex justify-center sm:justify-start">
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            className="inline-flex items-center justify-center rounded-full bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
          >
            Lihat semua {filteredPhotos.length} foto
          </button>
        </div>
      )}

      {lightboxIndex !== null && (
        <GalleryLightbox
          photos={filteredPhotos}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onSelectIndex={setLightboxIndex}
        />
      )}
    </section>
  );
}
