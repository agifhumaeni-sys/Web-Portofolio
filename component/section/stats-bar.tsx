import React from "react";

export interface StatItem {
  value: string;
  label: string;
  highlight?: string;
}

interface StatsBarProps {
  items: StatItem[];
  className?: string;
}

export default function StatsBar({ items, className = "" }: StatsBarProps) {
  return (
    <div
      className={` grid grid-cols-1 sm:grid-cols-3 py-12 gap-6 items-center justify-center ${className}`}
    >
      {items.map((item, index) => (
        <div
          key={index}
          className="flex flex-col items-center justify-center text-center"
        >
          <span
            className={`text-4xl block font-black leading-tight tracking-wide md:text-5xl ${
              item.highlight
            }`}
          >
            {item.value}
          </span>
          <span className="text-sm mt-2 font-light uppercase tracking-widest opacity-90">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
