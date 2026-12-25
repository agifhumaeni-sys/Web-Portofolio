import React from "react";

export interface CardItem {
  id?: string | number;
  title: React.ReactNode;
  description: React.ReactNode;
}

interface ThreeCardSectionProps {
  id?: string;
  sectionTitle?: React.ReactNode;
  items: CardItem[]; // Array isi 3 item (atau lebih, otomatis wrap)
  className?: string;
}

export default function ThreeCardSection({
  id,
  sectionTitle,
  items,
  className = "",
}: ThreeCardSectionProps) {
  return (
    <section
      id={id}
      className={`relative w-full py-12 px-6 ${className}`}
    >
      <div className="max-w-7xl mx-auto">
        {sectionTitle && (
          <h2 className="text-2xl font-bold mb-8">{sectionTitle}</h2>
        )}

        {/* Pakai flex atau grid 3 kolom */}
        <div className="flex flex-col md:flex-row gap-6">
          {items.map((item, index) => (
            <div
              key={item.id ?? index}
              className="flex-1 rounded-xl border border-slate-200 p-6 bg-white/5"
            >
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm leading-relaxed opacity-85">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}