import React from "react";
import GalleryImageCard from "./gallery-image-card";
import { uiStyles } from "@/lib/style";
import Link from "next/link";
import { LightboxSlide } from "./gallery-image-card";
import { IoArrowForwardOutline } from "react-icons/io5";

export interface ProdukCardProps {
  title: string;
  description: string;
  /** Opsional: daftar poin spesifikasi singkat */
  specs?: string[];
  icon?: React.ReactNode;
  number?: string;
  href?: string;
  className?: string;
  imageSrc: string;
  imageAlt: string;
  images?: string[];
  slides?: LightboxSlide[];
  badge?: string;
  clickableImage?: boolean;
  prices?: number | string;
}

export default function ProdukCard({
  title,
  description,
  specs,
  icon,
  href,
  className,
  imageSrc,
  imageAlt,
  images,
  slides,
  badge,
  clickableImage = false,
  prices,
}: ProdukCardProps) {
  const resolvedSlides: LightboxSlide[] =
    slides && slides.length > 0
      ? slides
      : images && images.length > 0
        ? images.map((src) => ({ src, alt: imageAlt }))
        : [{ src: imageSrc, alt: imageAlt }];
  const numericPrice =
    typeof prices === "number"
      ? prices
      : typeof prices === "string" &&
          prices.trim() !== "" &&
          !Number.isNaN(Number(prices.replace(/[^\d.-]/g, ""))) &&
          /^\s*[\d.,]+\s*$/.test(prices)
        ? Number(prices.replace(/,/g, ""))
        : null;

  const formattedPrice =
    numericPrice !== null
      ? new Intl.NumberFormat("id-ID", {
          style: "currency",
          currency: "IDR",
          maximumFractionDigits: 0,
        }).format(numericPrice)
      : prices;

  const hasSpecs = Boolean(specs && specs.length > 0);
  return (
    <article
      className={`relative flex h-full flex-col justify-between border shadow-md border-slate-200 bg-white ${className}`}
    >
      {" "}
      <GalleryImageCard
        src={resolvedSlides[0]?.src ?? imageSrc}
        alt={imageAlt}
        badge={badge}
        clickable={clickableImage}
        slides={resolvedSlides}
        className="aspect-video"
      />
      <div className="flex flex-col gap-2">
        <div className="p-4">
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
          {href && (
            <div className="mt-6 flex items-center justify-between gap-2">
              {formattedPrice ? (
                <div className="flex flex-col leading-tight">
                  <span className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                    Mulai dari
                  </span>
                  <span className="text-xl font-bold text-[#172638]">
                    {formattedPrice}
                  </span>
                </div>
              ) : (
                <span />
              )}

              <Link
                href={href}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#263B55] px-3 py-2 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#E87532]"
              >
                <span>Lihat Produk</span>
                <IoArrowForwardOutline />
              </Link>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
