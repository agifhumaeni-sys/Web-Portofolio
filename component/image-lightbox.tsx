"use client";

export interface PreviewItem {
  src: string;
  alt?: string;
  title?: string;
  description?: string;
}

interface ImageLightboxProps {
  item: PreviewItem | null;
  onClose: () => void;
}

export default function ImageLightbox({ item, onClose }: ImageLightboxProps) {
  const isOpen = Boolean(item);

  return (
    <div
      id="imageLightbox"
      onClick={onClose}
      className={`fixed inset-0 z-9999 flex items-center justify-center p-20 bg-black/90 transition-[opacity,visibility] duration-500 ease-out ${
        isOpen
          ? "opacity-100 visible"
          : "opacity-0 invisible pointer-events-none"
      }`}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup lightbox"
        className="image-lightbox__close absolute top-6 right-8 border-0 bg-transparent text-white text-[40px] leading-none cursor-pointer"
      >
        ×
      </button>

      {item && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex flex-col items-center max-w-[90%]"
        >
          <img
            src={item.src}
            alt={item.alt ?? ""}
            className="max-w-full max-h-[80vh] w-auto h-auto object-contain rounded-lg"
          />

          {(item.title || item.description) && (
            <div className="mt-4 text-center text-white max-w-2xl">
              {item.title && (
                <h3 className="text-lg font-semibold">{item.title}</h3>
              )}
              {item.description && (
                <p className="mt-1 text-sm text-slate-300">
                  {item.description}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
