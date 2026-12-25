"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  IoArrowDownOutline,
  IoArrowForwardOutline,
  IoChevronBack,
  IoChevronForward,
} from "react-icons/io5";
import CustomButton from "./ui/custom-button";
import { uiStyles } from "@/lib/style";

export interface HeroSlide {
  id: string;
  imageSrc: string;
  imageAlt: string;
  eyebrow?: string;
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

interface HeroSliderProps {
  slides: HeroSlide[];
  heightClass?: string;
  isPrimaryHero?: boolean; // true di Home (pakai h1), false di sub-page
}

export default function HeroSlider({
  slides,
  heightClass = "h-[78vh] md:min-h-180 max-h-300",
  isPrimaryHero = true,
}: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStartX = useRef<number | null>(null);
  const isDragging = useRef(false);

  const total = slides.length;
  const hasMultiple = total > 1;

  const goTo = (index: number) => {
    setActiveIndex((index + total) % total);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    pointerStartX.current = e.clientX;
    isDragging.current = true;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current || pointerStartX.current === null) return;
    const deltaX = e.clientX - pointerStartX.current;
    const threshold = 50;

    if (deltaX < -threshold) goTo(activeIndex + 1);
    if (deltaX > threshold) goTo(activeIndex - 1);

    pointerStartX.current = null;
    isDragging.current = false;
  };

  return (
    <section
      aria-label="Hero showcase"
      className={`relative w-full  overflow-hidden bg-[#172638] select-none ${heightClass}`}
    >
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStartX.current = null;
          isDragging.current = false;
        }}
        className={`flex h-full w-full touch-pan-y transition-transform duration-500 ease-out ${
          hasMultiple ? " active:cursor-grabbing" : ""
        }`}
        style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
      >
        {slides.map((slide, idx) => {
          const HeadingTag = isPrimaryHero && idx === 0 ? "h1" : "h2";

          return (
            <div key={slide.id} className="relative h-full w-full shrink-0">
              <img
                src={slide.imageSrc}
                alt={slide.imageAlt}
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-linear-to-r from-gray-900/80 via-gray-900/50 to-gray-900/10" />

              <div className="relative z-10 mx-auto flex h-full max-w-6xl items-center px-6 md:px-10">
                <div className="max-w-2xl flex flex-col gap-2 text-white">
                  {slide.eyebrow && (
                    <p className="inline-block rounded border border-[#E87532]/50 bg-[#263B55]/80 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#E87532]">
                      {slide.eyebrow}
                    </p>
                  )}

                  <HeadingTag className={`${uiStyles.Display} uppercase`}>
                    {slide.title}
                  </HeadingTag>

                  {slide.description && (
                    <p className={`${uiStyles.paragraphPrimary} text-white`}>
                      {slide.description}
                    </p>
                  )}

                  {slide.ctaLabel && slide.ctaHref && (
                    <div className=" flex md:flex-wrap items-center gap-3 md:pt-2">
                      <CustomButton
                        label={slide.ctaLabel}
                        href={slide.ctaHref}
                        variant="orange"
                        icon={<IoArrowForwardOutline className="h-6 w-6" />}
                        iconPosition="right"
                        size={{ base: "sm", md: "md" }}
                      />

                      {slide.secondaryLabel && slide.secondaryHref && (
                        <CustomButton
                          label={slide.secondaryLabel}
                          href={slide.secondaryHref}
                          variant="blue"
                          icon={<IoArrowDownOutline className="h-6 w-6" />}
                          iconPosition="right"
                        size={{ base: "sm", md: "md" }}
                        />
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Slide sebelumnya"
            className="hidden md:flex absolute left-5 top-1/2 z-20 -translate-y-1/2 items-center justify-center  text-white  cursor-pointer"
          >
            <IoChevronBack className="h-12 w-12" />
          </button>

          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Slide berikutnya"
            className="hidden md:flex absolute right-5 top-1/2 z-20 -translate-y-1/2 items-center justify-center  text-white  cursor-pointer"
          >
            <IoChevronForward className="h-12 w-12" />
          </button>

          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 rounded-full bg-slate-900/60 px-2 py-1">
            <div className="flex items-center gap-2.5">
              {slides.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Ke slide ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    i === activeIndex ? "w-4 bg-white" : "w-1.5 bg-white/55"
                  }`}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
