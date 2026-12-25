import React from "react";
import { FaPlay } from "react-icons/fa6";
import { uiStyles } from "@/lib/style";

export type AspectRatioOption =
  | "aspect-video"
  | "aspect-square"
  | "aspect-4/3"
  | "aspect-3/4";

interface VideoLinkCardProps {
  youtubeUrl: string;
  thumbnailSrc: string;
  thumbnailAlt: string;
  title?: string;
  subtitle?: string;
  duration?: string;
  aspectClass?: AspectRatioOption | (string & {});
  newTab?: boolean;
  className?: string;
}

export default function VideoLinkCard({
  youtubeUrl,
  thumbnailSrc,
  thumbnailAlt,
  title,
  subtitle,
  duration,
  aspectClass = "aspect-video",
  newTab = true,
  className = "",
}: VideoLinkCardProps) {
  return (
    <a
      href={youtubeUrl}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className={`group block w-full overflow-hidden ${className}`}
    >
      {/* Area Thumbnail Video */}
      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        <img
          src={thumbnailSrc}
          alt={thumbnailAlt}
          className="h-full w-full object-cover"
        />

        {/* Gradient Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-black/75 via-black/20 to-transparent"
        />

        {/* Tombol Play di Tengah */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="flex items-center justify-center rounded-full text-white ">
            <FaPlay className="h-14 w-14"></FaPlay>
          </span>
        </div>

        {/* Badge Durasi Opsional */}
        {duration && (
          <span className="absolute bottom-3 right-3 rounded bg-black/80 px-2 py-0.5 text-xs font-semibold tracking-wide text-white">
            {duration}
          </span>
        )}
      </div>

      {/* Info Singkat di Bawah Thumbnail */}
      <div className="p-4 items-center flex flex-col justify-center">
        <h3 className={uiStyles.subtitlePrimary}>
          {title}
        </h3>
        {subtitle && (
          <p className={uiStyles.paragraphPrimary}>{subtitle}</p>
        )}
      </div>
    </a>
  );
}
