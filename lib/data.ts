import { HeroSlide } from "@/component/hero-slider";
import {prisma} from "@/lib/prisma"

export const HERO_PRESETS = {
  home: [
    {
      id: "home-1",
      imageSrc: "/images/produk/furniture-lab-3.jpg",
      imageAlt: "Furniture laboratorium industri dan island bench",
      title: "Island Bench",
      description: "Furniture laboratorium standar industri, tahan lama",
      ctaLabel: "Lihat Produk",
      ctaHref: "/project",
      secondaryLabel: "Lihat Profile Kami",
      secondaryHref: "#tentangkami",
   },
    {
      id: "home-2",
      imageSrc: "/images/image-02.jpg",
      imageAlt: "Fume hood dan Wet Scrubber",
      title: "Fume hood",
      description:
        "Aliran udara terkontrol dengan material tahan korosi untuk fasilitas riset.",
      ctaLabel: "Lihat Produk",
      ctaHref: "/#layanan",
    },
    {
      id: "home-3",
      imageSrc: "/images/image-02.jpg",
      imageAlt: "Fume hood dan sistem ventilasi cleanroom",
      title: "Fume Hood & Integrasi Utilitas Cleanroom",
      description:
        "Aliran udara terkontrol dengan material tahan korosi untuk fasilitas riset.",
      ctaLabel: "Jelajahi Layanan",
      ctaHref: "/#layanan",
    },
  ] satisfies HeroSlide[],

  project: [
    {
      id: "project-1",
      imageSrc: "/images/image-02.jpg",
      imageAlt: "Portofolio proyek laboratorium industri dan pendidikan",
      eyebrow: "Portofolio & Instalasi",
      title: "Project Kami",
      description:
        "Dokumentasi tata letak, fabrikasi furnitur, dan integrasi utilitas di lapangan.",
      ctaLabel: "Minta Penawaran",
      ctaHref: "/contact",
    },
  ] satisfies HeroSlide[],

  about: [
    {
      id: "about-1",
      imageSrc: "/images/image-03.jpg",
      imageAlt: "Tim engineering dan fasilitas produksi",
      eyebrow: "Tentang Perusahaan",
      title: "Standar Rekayasa untuk Fasilitas Kritis",
      description:
        "Dari drafting CAD hingga serah terima di lokasi dengan kontrol kualitas terukur.",
    },
  ] satisfies HeroSlide[],
};
