"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export interface LightboxSlide {
  src: string;
  alt?: string;
  title?: string;
  description?: string;
  badge?: string;
}

export interface GalleryCardProps {
  src: string;
  alt?: string;
  title?: string;
  description?: string;
  badge?: string;
  clickable?: boolean;
  /** Opsional: daftar foto di dalam 1 kartu (kalau diisi, kartu jadi carousel) */
  slides?: LightboxSlide[];
  /** Opsional: kalau diisi (lebih dari 1 item), tombol geser prev/next & panah keyboard aktif di lightbox */
  galleryItems?: LightboxSlide[];
  /** Opsional: index aktif di dalam galleryItems saat card diklik */
  initialIndex?: number;
  className?: string;
  imgClassName?: string;
}

const SWIPE_THRESHOLD = 50;

export default function GalleryImageCard({
  src,
  alt = "Gambar galeri",
  title,
  description,
  badge,
  clickable = false,
  slides: cardSlidesProp,
  galleryItems,
  initialIndex = 0,
  className = "",
  imgClassName = "",
}: GalleryCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Slides di dalam kartu (bisa 1 atau banyak)
  const cardSlides: LightboxSlide[] =
    cardSlidesProp && cardSlidesProp.length > 0
      ? cardSlidesProp
      : [{ src, alt, title, description, badge }];

  const hasCardMultiple = cardSlides.length > 1;
  const [cardIndex, setCardIndex] = useState(0);

  // Slides di dalam lightbox: pakai galleryItems kalau ada, kalau tidak pakai cardSlides
  const lightboxSlides: LightboxSlide[] =
    galleryItems && galleryItems.length > 0 ? galleryItems : cardSlides;

  const hasLightboxMultiple = lightboxSlides.length > 1;
  const [lightboxIndex, setLightboxIndex] = useState(initialIndex);

  const cardTouchStartX = useRef<number | null>(null);
  const cardTouchEndX = useRef<number | null>(null);
  const modalTouchStartX = useRef<number | null>(null);
  const modalTouchEndX = useRef<number | null>(null);

  const hasFooter = Boolean(title || description);
  const activeCardSlide = cardSlides[cardIndex] ?? cardSlides[0];
  const currentLightboxSlide =
    lightboxSlides[lightboxIndex] ?? lightboxSlides[0];
  const activeBadge = activeCardSlide?.badge ?? badge;
  const activeLightboxBadge = currentLightboxSlide?.badge ?? badge;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setCardIndex(0);
  }, [src, cardSlidesProp]);

  const handleCardPrev = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (!hasCardMultiple) return;
      setCardIndex((prev) => (prev === 0 ? cardSlides.length - 1 : prev - 1));
    },
    [hasCardMultiple, cardSlides.length],
  );

  const handleCardNext = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (!hasCardMultiple) return;
      setCardIndex((prev) => (prev === cardSlides.length - 1 ? 0 : prev + 1));
    },
    [hasCardMultiple, cardSlides.length],
  );

  const handleOpen = () => {
    if (!clickable) return;

    if (galleryItems && galleryItems.length > 0) {
      const matchedIdx = galleryItems.findIndex(
        (item) => item.src === activeCardSlide.src,
      );
      setLightboxIndex(matchedIdx >= 0 ? matchedIdx : initialIndex);
    } else {
      setLightboxIndex(cardIndex);
    }

    setIsOpen(true);
  };

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleLightboxPrev = useCallback(() => {
    if (!hasLightboxMultiple) return;
    setLightboxIndex((prev) =>
      prev === 0 ? lightboxSlides.length - 1 : prev - 1,
    );
  }, [hasLightboxMultiple, lightboxSlides.length]);

  const handleLightboxNext = useCallback(() => {
    if (!hasLightboxMultiple) return;
    setLightboxIndex((prev) =>
      prev === lightboxSlides.length - 1 ? 0 : prev + 1,
    );
  }, [hasLightboxMultiple, lightboxSlides.length]);

  // Swipe di dalam kartu (mobile & touch)
  const handleCardTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasCardMultiple) return;
    cardTouchEndX.current = null;
    cardTouchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleCardTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasCardMultiple) return;
    cardTouchEndX.current = e.touches[0]?.clientX ?? null;
  };

  const handleCardTouchEnd = () => {
    if (!hasCardMultiple) return;
    if (cardTouchStartX.current === null || cardTouchEndX.current === null)
      return;

    const deltaX = cardTouchStartX.current - cardTouchEndX.current;
    if (deltaX > SWIPE_THRESHOLD) handleCardNext();
    else if (deltaX < -SWIPE_THRESHOLD) handleCardPrev();

    cardTouchStartX.current = null;
    cardTouchEndX.current = null;
  };

  // Swipe di dalam lightbox
  const handleModalTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasLightboxMultiple) return;
    modalTouchEndX.current = null;
    modalTouchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleModalTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasLightboxMultiple) return;
    modalTouchEndX.current = e.touches[0]?.clientX ?? null;
  };

  const handleModalTouchEnd = () => {
    if (!hasLightboxMultiple) return;
    if (modalTouchStartX.current === null || modalTouchEndX.current === null)
      return;

    const deltaX = modalTouchStartX.current - modalTouchEndX.current;
    if (deltaX > SWIPE_THRESHOLD) handleLightboxNext();
    else if (deltaX < -SWIPE_THRESHOLD) handleLightboxPrev();

    modalTouchStartX.current = null;
    modalTouchEndX.current = null;
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handleLightboxPrev();
      if (e.key === "ArrowRight") handleLightboxNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleClose, handleLightboxPrev, handleLightboxNext]);

  const lightboxModal =
    clickable && mounted ? (
      <div
        id="imageLightbox"
        onClick={handleClose}
        onTouchStart={handleModalTouchStart}
        onTouchMove={handleModalTouchMove}
        onTouchEnd={handleModalTouchEnd}
        className={`fixed inset-0 z-99999 flex items-center justify-center p-4 sm:p-10 bg-black/90 transition-[opacity,visibility] duration-500 ease-out ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleClose();
          }}
          aria-label="Tutup lightbox"
          className="absolute top-6 right-8 z-100000 border-0 bg-transparent text-white text-[40px] leading-none cursor-pointer"
        >
          ×
        </button>

        {hasLightboxMultiple && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleLightboxPrev();
            }}
            aria-label="Foto sebelumnya"
            className="hidden sm:flex fixed left-8 top-1/2 -translate-y-1/2 z-100000 h-12 w-12 items-center justify-center text-white text-5xl transition cursor-pointer"
          >
            ‹
          </button>
        )}

        {isOpen && currentLightboxSlide && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative z-100000 flex flex-col items-center justify-center gap-2.5 w-full max-w-[92vw] sm:max-w-[85vw] max-h-[85dvh] px-2 sm:px-14"
          >
            {activeLightboxBadge ? (
              <span className="rounded bg-[#E87532] px-2.5 py-0.5 text-xs font-semibold text-white">
                {activeLightboxBadge}
              </span>
            ) : null}

            <img
              src={currentLightboxSlide.src}
              alt={currentLightboxSlide.alt ?? ""}
              className="block max-w-full max-h-[75dvh] sm:max-h-[80dvh] w-auto h-auto object-contain select-none"
            />

            {hasLightboxMultiple && (
              <span className="text-xs sm:text-sm font-medium text-white/80 shrink-0">
                {lightboxIndex + 1} / {lightboxSlides.length}
              </span>
            )}
          </div>
        )}

        {hasLightboxMultiple && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleLightboxNext();
            }}
            aria-label="Foto berikutnya"
            className="hidden sm:flex fixed right-8 top-1/2 -translate-y-1/2 z-100000 h-12 w-12 items-center justify-center text-white text-5xl transition cursor-pointer"
          >
            ›
          </button>
        )}
      </div>
    ) : null;

  return (
    <>
      <div
        role={clickable ? "button" : undefined}
        tabIndex={clickable ? 0 : undefined}
        onClick={handleOpen}
        
        onKeyDown={
          clickable
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleOpen();
                }
              }
            : undefined
        }
        className={`group flex flex-col overflow-hidden border border-slate-200 bg-white transition-all duration-300 ${
          clickable ? "cursor-pointer " : ""
        } ${className}`}
      >
        {/* Area gambar (carousel kalau slides.length > 1) */}
        <div
          onTouchStart={handleCardTouchStart}
          onTouchMove={handleCardTouchMove}
          onTouchEnd={handleCardTouchEnd}
          className="relative flex-1 min-h-0 w-full overflow-hidden select-none"
        >
          <img
            src={activeCardSlide.src}
            alt={activeCardSlide.alt ?? alt}
            className={`block w-full h-full object-cover transition-transform duration-300 ${
              clickable ? "group-hover:scale-[1.03]" : ""
            } ${imgClassName}`}
          />

          {activeBadge ? (
            <span className="absolute left-2.5 top-2.5 rounded bg-[#172638]/80 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-xs">
              {activeBadge}
            </span>
          ) : null}

          {hasCardMultiple && (
            <>
              <button
                type="button"
                onClick={handleCardPrev}
                aria-label="Geser foto kartu sebelumnya"
                className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 h-7 w-7 items-center justify-center text-white text-4xl cursor-pointer"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={handleCardNext}
                aria-label="Geser foto kartu berikutnya"
                className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 h-7 w-7 items-center justify-center text-white text-4xl cursor-pointer"
              >
                ›
              </button>

              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 rounded-full bg-slate-900/60 px-2 py-1">
                {cardSlides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCardIndex(idx);
                    }}
                    aria-label={`Lihat foto ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === cardIndex ? "w-4 bg-white" : "w-1.5 bg-white/55"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Footer title & deskripsi di kartu */}
        {hasFooter ? (
          <div className="shrink-0 p-3 bg-white border-t border-slate-100">
            {title ? (
              <p className="text-sm font-semibold text-slate-900 truncate">
                {title}
              </p>
            ) : null}
            {description ? (
              <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">
                {description}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      {mounted && lightboxModal
        ? createPortal(lightboxModal, document.body)
        : null}
    </>
  );
}
