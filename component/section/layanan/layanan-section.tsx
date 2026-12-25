import PageHeaderBanner from "@/component/header/header-banner";
import GalleryImageCard from "@/component/card/gallery-image-card";
import Link from "next/link";
import SectionHeader from "@/component/header-section";
import LayananCard from "@/component/card/layanan-card";
import { uiStyles } from "@/lib/style";
import Header from "@/component/header/header";

const layananList = [
  {
    title: "Desain Laboratorium",
    description:
      "Fabrikasi meja lab tahan bahan kimia dengan utility terintegrasi.",
    imageSrc: "/images/produk/furniture-lab-1.jpg",
    slides: [
      { src: "/images/produk/furniture-lab-1.jpg", badge: "2D Layout" },
      { src: "/images/produk/furniture-lab-2.jpg", badge: "3D Render" },
      { src: "/images/produk/furniture-lab-3.jpg", badge: "Shop Drawing" },
    ],
    imageAlt: "Island bench laboratorium industri",
    href: "/layanan/lab-bench",
    ctaLabel: "Lihat Detail",
    clickableImage: true, // buka lightbox pas gambar diklik
  },
  {
    title: "Custom Furniture",
    description:
      "Fabrikasi meja lab tahan bahan kimia dengan utility terintegrasi.",
    imageSrc: "/images/produk/furniture-lab-1.jpg",
    slides: [
      { src: "/images/produk/furniture-lab-1.jpg", badge: "2D Layout" },
      { src: "/images/produk/furniture-lab-2.jpg", badge: "3D Render" },
      { src: "/images/produk/furniture-lab-3.jpg", badge: "Shop Drawing" },
    ],
    imageAlt: "Island bench laboratorium industri",
    href: "/layanan/lab-bench",
    ctaLabel: "Lihat Detail",
    clickableImage: true, // buka lightbox pas gambar diklik
  },
  {
    title: "Service Alat Laboratorium",
    description:
      "Fabrikasi meja lab tahan bahan kimia dengan utility terintegrasi.",
    imageSrc: "/images/produk/furniture-lab-1.jpg",
    slides: [
      { src: "/images/produk/furniture-lab-1.jpg", badge: "2D Layout" },
      { src: "/images/produk/furniture-lab-2.jpg", badge: "3D Render" },
      { src: "/images/produk/furniture-lab-3.jpg", badge: "Shop Drawing" },
    ],
    imageAlt: "Island bench laboratorium industri",
    href: "/layanan/lab-bench",
    ctaLabel: "Lihat Detail",
    clickableImage: true, // buka lightbox pas gambar diklik
  },
];

const LayananSection = () => {
  return (
    <section className="w-full bg-neutral-100" id="layanan">
      <div className="container-primary">
        <SectionHeader title="Layanan Kami" variant="centered" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
          {layananList.map((item) => (
            <LayananCard
              key={item.title}
              title={item.title}
              description={item.description}
              imageSrc={item.imageSrc}
              slides={item.slides}
              imageAlt={item.imageAlt}
              href={item.href}
              ctaLabel={item.ctaLabel}
              clickableImage={item.clickableImage}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LayananSection;
