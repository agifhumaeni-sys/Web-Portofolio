"use client";

import React from "react";

export type ImageFit = "cover" | "contain" | "fill" | "none" | "scale-down";

export interface GalleryItem {
  src: string;
  alt?: string;
}

export interface GalleryImageConfig {
  aspectRatio?: string;
  objectFit?: ImageFit;
  objectPosition?: string;
  rounded?: string;
  background?: string;
  frameClassName?: string;
  imageClassName?: string;
}


export interface CardImageProps {
  item: GalleryItem;
  config?: GalleryImageConfig;
  className?: string;
  onClick?: () => void;
}

const objectFitMap: Record<ImageFit, string> = {
  cover: "object-cover",
  contain: "object-contain",
  fill: "object-fill",
  none: "object-none",
  "scale-down": "object-scale-down",
};

export const CardImage: React.FC<CardImageProps> = ({
  item,
  config = {},
  className = "",
  onClick,
}) => {
  const {
    aspectRatio = "4 / 3",
    objectFit = "cover",
    objectPosition = "center",
    rounded = "rounded-xl",
    background = "bg-neutral-100",
    frameClassName = "",
    imageClassName = "",
  } = config;

  return (
    <div
      onClick={onClick}
      className={`relative overflow-hidden ${rounded} ${background} ${frameClassName} ${className} ${
        onClick ? "cursor-pointer" : ""
      }`}
      style={{ aspectRatio }}
    >
      <img
        src={item.src}
        alt={item.alt || "Gallery image"}
        className={`h-full w-full transition-transform duration-300 ${objectFitMap[objectFit]} ${imageClassName}`}
        style={{ objectPosition }}
      />
    </div>
  );
};
