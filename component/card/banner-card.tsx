import { uiStyles } from "@/lib/style";
import React from "react";

interface BannerCardProps {
  title: React.ReactNode;
  description: React.ReactNode;
  className?: string;
}

export default function BannerCard({
  title,
  description,
  className = "",
}: BannerCardProps) {
  return (
    <div className={`flex flex-col items-center justify-center gap-2 ${className}`}>
      <span className="text-5xl font-bold">{title}</span>
      <p className="uppercase text-xl">{description}</p>
    </div>
  );
}
