import React from "react";
import Link from "next/link";
import GalleryImageCard, { type LightboxSlide } from "./gallery-image-card";
import { uiStyles } from "@/lib/style";
import { IoArrowForwardOutline } from "react-icons/io5";

export interface LayananCardProps {
  title: string;
  description: string;
  /** Opsional: daftar poin spesifikasi singkat */
  specs?: string[];
  icon?: React.ReactNode;
  number?: string;
  href?: string;
  ctaLabel?: string;
  className?: string;
  imageSrc: string;
  imageAlt: string;
  images?: string[];
  slides?: LightboxSlide[];
  badge?: string;
  clickableImage?: boolean;
}

export default function LayananCard({
  title,
  description,
  specs,
  href,
  ctaLabel = "Selengkapnya",
  className = "",
  imageSrc,
  imageAlt,
  images,
  slides,
  badge,
  clickableImage = false,
}: LayananCardProps) {
  const resolvedSlides: LightboxSlide[] =
    slides && slides.length > 0
      ? slides
      : images && images.length > 0
        ? images.map((src) => ({ src, alt: imageAlt }))
        : [{ src: imageSrc, alt: imageAlt }];

  const hasSpecs = Boolean(specs && specs.length > 0);

  return (
    <article
      className={`relative flex h-full flex-col justify-between rounded-xl border shadow-md border-slate-200 bg-white p-6 ${className}`}
    >
      <div className="flex flex-col gap-5">
        <GalleryImageCard
          src={resolvedSlides[0]?.src ?? imageSrc}
          alt={imageAlt}
          badge={badge}
          clickable={clickableImage}
          slides={resolvedSlides}
          className="aspect-video"
        />

        <div>
          {href ? (
            <Link href={href} className="focus:outline-none">
              <h3 className={uiStyles.subtitleSecondary}>{title}</h3>
            </Link>
          ) : (
            <h3 className={uiStyles.subtitleSecondary}>{title}</h3>
          )}

          <p className={`${uiStyles.paragraphPrimary} mt-2`}>{description}</p>

          {hasSpecs ? (
            <div className="mt-4 border-t border-slate-100 pt-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#263B55]">
                Spesifikasi
              </span>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                {specs!.map((item, idx) => (
                  <li key={`${item}-${idx}`} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E87532]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>

      {href && (
        <div className="mt-6">
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#263B55] transition-colors duration-300 hover:text-[#E87532]"
          >
            <span>{ctaLabel}</span>
            <IoArrowForwardOutline />
          </Link>
        </div>
      )}
    </article>
  );
}
