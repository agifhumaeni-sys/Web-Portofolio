"use client";

import React, { useEffect, useState } from "react";
import GalleryImageCard from "../card/gallery-image-card";
import { uiStyles } from "@/lib/style";

export interface GalleryItem {
  src: string;
  alt?: string;
  title?: string;
  description?: string;
  badge?: string;
}

interface ShowcaseGallerySectionProps {
  id?: string;
  title: React.ReactNode;
  description: React.ReactNode;
  mainImage: GalleryItem;
  images?: GalleryItem[];
  reverse?: boolean;
  className?: string;
}

export default function ShowcaseGallerySection({
  id,
  title,
  description,
  mainImage,
  images,
  reverse = false,
  className = "",
}: ShowcaseGallerySectionProps) {
  const [previewItem, setPreviewItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!previewItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewItem(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewItem]);

  const isOpen = Boolean(previewItem);

  return (
    <>
      <div
        id={id}
        className={`w-full py-16 md:py-24 px-4 md:px-12 ${className}`}
      >
        <div className="max-w-7xl w-full mx-auto flex flex-col lg:flex-row gap-10 lg:gap-20 items-center px-4">
          {/* Kolom Teks + Thumbnail */}
          <div
            className={`min-w-0 w-full flex flex-col items-start gap-4 ${
              reverse ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <h3 className={uiStyles.subtitlePrimary}>{title}</h3>
            <div className={uiStyles.paragraphPrimary}>
              {description}
            </div>
            <div className="w-full grid  grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 pt-2">
              {images?.map((item, idx) => (
                <GalleryImageCard
                  key={`${item.src}-${idx}`}
                  src={item.src}
                  alt={item.alt ?? `Thumbnail ${idx + 1}`}
                  title={item.title}
                  description={item.description}
                  badge={item.badge}
                  clickable
                  galleryItems={images}
                  initialIndex={idx}
                  className="aspect-square"
                />
              ))}
            </div>
          </div>

          {/* Kolom Gambar Utama pakai template GalleryImageCard */}
          <div
            className={`h-100 w-250 hidden md:block ${
              reverse ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <GalleryImageCard
              src={mainImage.src}
              alt={mainImage.alt ?? "Gambar utama"}
              title={mainImage.title}
              description={mainImage.description}
              badge={mainImage.badge}
              className="w-full h-72 sm:h-96 lg:h-full"
            />
          </div>
        </div>
      </div>
    </>
  );
}
