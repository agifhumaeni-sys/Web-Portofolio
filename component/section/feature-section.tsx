import React from "react";
import Link from "next/link";
import { uiStyles } from "@/lib/style";
import BannerCard from "../card/banner-card";

interface FeatureSectionProps {
  id?: string;
  title: React.ReactNode;
  description: React.ReactNode;
  imageSrc: string;
  imageAlt?: string;
  imageHref?: string;
  linkLabel?: string;
  linkHref?: string;
  reverse?: boolean; // Opsional: kalau true, gambar pindah ke kiri & teks ke kanan
  className?: string;
}

export default function FeatureSection({
  id,
  title,
  description,
  imageSrc,
  imageAlt = "Feature image",
  imageHref,
  linkLabel,
  linkHref,
  reverse = false,
  className = "",
}: FeatureSectionProps) {
  return (
    <section
      id={id}
      className={`relative w-full overflow-hidden isolate flex  ${className}`}
    >
      <div className="relative mx-auto w-full flex max-w-7xl flex-col items-stretch md:my-20 md:p-0 p-8 gap-8">
        <div
          className={`grid md:grid-cols-2 justify-between items-center gap-6 ${
            reverse ? "order-2" : "order-1"
          }`}
        >
          <h2 className={`${uiStyles.titlePrimary}`}>{title}</h2>
          <div className="flex flex-col gap-4 text-left text-gray-500 text-lg md:text-xl leading-normal">
            {description}
            {linkLabel && linkHref && (
              <div className="pt-2">
                <Link
                  href={linkHref}
                  className="inline-flex items-center gap-2 font-semibold text-[#E87532] hover-underline"
                >
                  {linkLabel}
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Kolom Gambar / Cards */}
        <div
          className={`hidden md:flex gap-6 justify-between px-15 mt-20  ${
            reverse ? "order-1" : "order-2"
          }`}
        >
          <BannerCard title="250+" description="Klien Puas" className="" />
          <div className="border"></div>
          <BannerCard title="250+" description="Klien Puas" className="" />
          <div className="border"></div>
          <BannerCard title="250+" description="Klien Puas" className="" />
          {/* ... */}
        </div>
      </div>
    </section>
  );
}
