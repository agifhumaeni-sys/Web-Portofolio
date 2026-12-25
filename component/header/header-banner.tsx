import React from "react";
import Image from "next/image";

interface PageHeaderBannerProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  imageSrc?: string;
  imageAlt: string;
  heightClass?: string;
  /** Atur apakah overlay gelap ditampilkan atau tidak (default: true) */
  showOverlay?: boolean;
  overlayClassName?: string;
  titleClassName?: string;
  priority?: boolean;
  className?: string;
}

export default function PageHeaderBanner({
  title,
  subtitle,
  imageSrc,
  imageAlt,
  heightClass = "h-64 md:h-75",
  showOverlay = true,
  overlayClassName = "bg-blue-950/80",
  titleClassName = "text-3xl md:text-6xl uppercase font-bold tracking-widest text-white text-center",
  priority = true,
  className = "",
}: PageHeaderBannerProps) {
  return (
    <section
      className={`relative w-full flex flex-col justify-center items-center px-6 ${heightClass} overflow-hidden ${className}`}
    >
      {/* 1. Gambar Background */}
      {imageSrc && (
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority={priority}
          className="object-cover z-0"
        />
      )}

      {/* 2. Overlay Gelap (Opsional) */}
      {showOverlay && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 z-10 ${overlayClassName}`}
        />
      )}

      {/* 3. Konten Header di Atas Gambar */}
      <div className="relative z-20 max-w-4xl mx-auto flex flex-col items-center gap-3 text-center">
        <h1 className={titleClassName}>{title}</h1>
        {subtitle && (
          <p className="text-sm md:text-base text-slate-200 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
