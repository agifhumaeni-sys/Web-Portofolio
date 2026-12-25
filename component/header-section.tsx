import { uiStyles } from "@/lib/style";
import React from "react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string; // Opsional: label kecil di atas judul (mis. "PRODUK UNGGULAN")
  variant?: "primary" | "secondary" | "centered" | "hidden";
  className?: string;
}


const subtitleClass =
  "mt-2.5 max-w-2xl text-gray-500 text-lg md:text-xl leading-normal";

export default function SectionHeader({
  title,
  subtitle,
  eyebrow,
  variant = "primary",
  className = "",
}: SectionHeaderProps) {
  if (variant === "primary") {
    return (
      <div
        className={`flex flex-col items-start text-left border-l-4 border-[#E87532] pl-5 py-1 ${className}`}
      >
        {eyebrow && (
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E87532] mb-1.5">
            {eyebrow}
          </span>
        )}

        <h2 className={`${uiStyles.titlePrimary}`}>{title}</h2>

        {subtitle && (
          <p className={subtitleClass}>
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  if (variant === "centered") {
    return (
      <div
        className={`flex flex-col items-center text-center gap-2 ${className}`}
      >
        {eyebrow && (
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E87532]">
            {eyebrow}
          </span>
        )}

        <h2 className={`${uiStyles.titlePrimary}`}>{title}</h2>

        {/* Border aksen oranye di tengah */}
        <span
          aria-hidden="true"
          className="mt-1 h-1 w-16 rounded-full bg-[#E87532]"
        />

        {subtitle && (
          <p className={subtitleClass}>
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  if (variant === "hidden") {
    return (
      <div className={`flex flex-col gap-2 ${className}`}>
        {eyebrow && (
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E87532]">
            {eyebrow}
          </span>
        )}

        <h2 className={`${uiStyles.titlePrimary}`}>{title}</h2>

        {subtitle && (
          <p className={subtitleClass}>
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col items-center text-center gap-2 ${className}`}
    >
      {eyebrow && (
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E87532]">
          {eyebrow}
        </span>
      )}

      <h2 className={`${uiStyles.titlePrimary}`}>{title}</h2>

      {subtitle && (
        <p className={subtitleClass}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
