"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import type { GalleryPhoto } from "./gallery-data";

interface GalleryLightboxProps {
  photos: readonly GalleryPhoto[];
  activeIndex: number;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

const SWIPE_THRESHOLD_PX = 40;

export function GalleryLightbox({
  photos,
  activeIndex,
  onClose,
  onSelectIndex,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const total = photos.length;
  const safeIndex = total > 0 ? ((activeIndex % total) + total) % total : 0;
  const activePhoto = photos[safeIndex];

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    onSelectIndex((safeIndex - 1 + total) % total);
  }, [onSelectIndex, safeIndex, total]);

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    onSelectIndex((safeIndex + 1) % total);
  }, [onSelectIndex, safeIndex, total]);

  useEffect(() => {
    const previousActiveElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previousActiveElement?.focus();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        handlePrev();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        handleNext();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev, onClose]);

  if (!activePhoto) {
    return null;
  }

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-lightbox-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-stone-950/92 p-3 text-stone-100 backdrop-blur-sm sm:p-6"
    >
      {/* Top bar */}
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-emerald-900/90 px-2.5 py-0.5 text-xs font-medium text-emerald-100">
              {activePhoto.categoryLabel}
            </span>
            <span className="text-xs font-medium text-stone-300">
              {safeIndex + 1} / {total}
            </span>
          </div>
          <h3
            id="gallery-lightbox-title"
            className="mt-1 truncate text-base font-semibold text-white sm:text-lg"
          >
            {activePhoto.title}
          </h3>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Tutup popup galeri"
          className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-stone-700 bg-stone-900/90 px-3.5 text-sm font-medium text-stone-100 transition-colors hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-4 w-4"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
          <span>Tutup</span>
        </button>
      </div>

      {/* Main image stage (supports touch swipe on mobile) */}
      <div
        className="relative mx-auto my-3 flex w-full max-w-5xl flex-1 items-center justify-center overflow-hidden"
        onTouchStart={(event) => {
          const touch = event.changedTouches[0];
          touchStartRef.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchEnd={(event) => {
          if (!touchStartRef.current) return;
          const touch = event.changedTouches[0];
          const deltaX = touch.clientX - touchStartRef.current.x;
          const deltaY = touch.clientY - touchStartRef.current.y;
          touchStartRef.current = null;

          if (
            Math.abs(deltaX) > SWIPE_THRESHOLD_PX &&
            Math.abs(deltaX) > Math.abs(deltaY)
          ) {
            if (deltaX < 0) {
              handleNext();
            } else {
              handlePrev();
            }
          }
        }}
      >
        {total > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Foto sebelumnya"
            className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-700/80 bg-stone-900/80 text-white transition-colors hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:left-4"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
        )}

        <div className="relative flex max-h-[64vh] w-full items-center justify-center px-12 sm:px-16">
          <Image
            key={activePhoto.id}
            src={activePhoto.src}
            alt={activePhoto.alt}
            width={activePhoto.width}
            height={activePhoto.height}
            sizes="(max-width: 768px) 92vw, 960px"
            priority
            className="max-h-[64vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
          />
        </div>

        {total > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Foto berikutnya"
            className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-700/80 bg-stone-900/80 text-white transition-colors hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:right-4"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        )}
      </div>

      {/* Bottom caption and thumbnail strip */}
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3">
        <p className="text-center text-xs text-stone-300 sm:text-sm">
          {activePhoto.alt}
          <span className="ml-2 hidden text-stone-400 sm:inline">
            · Gunakan tombol panah atau geser di layar sentuh
          </span>
        </p>

        {total > 1 && (
          <div
            role="list"
            aria-label="Daftar foto galeri"
            className="flex gap-2 overflow-x-auto pb-1"
          >
            {photos.map((photo, index) => {
              const isCurrent = index === safeIndex;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onSelectIndex(index)}
                  aria-label={`Lihat ${photo.title} (${photo.categoryLabel})`}
                  aria-current={isCurrent ? "true" : undefined}
                  className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                    isCurrent
                      ? "border-emerald-400 opacity-100"
                      : "border-transparent opacity-60 hover:opacity-90"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt=""
                    width={photo.width}
                    height={photo.height}
                    sizes="80px"
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
