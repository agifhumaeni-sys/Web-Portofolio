import PageHeaderBanner from "@/component/header/header-banner";
import GalleryImageCard from "@/component/card/gallery-image-card";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import CustomButton from "@/component/ui/custom-button";
import SectionHeader from "@/component/header-section";
import ShowcaseGallerySection from "../showcase-gallery-section";
import { uiStyles } from "@/lib/style";
import ProdukCard from "@/component/card/produk-card";

const produkList = [
  {
    title: "Furniture Laboratorium",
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

    prices: "50000000"
  },
];

const ProdukSection = () => {
  return (
    <section className="w-full">
      <div className="container-primary">
        <SectionHeader title="Produk Kami" variant="centered" />
        <div className="grid md:grid-cols-3 gap-6 md:gap-14">
          {produkList.map((item) => (
            <ProdukCard
              key={item.title}
              title={item.title}
              description={item.description}
              imageSrc={item.imageSrc}
              slides={item.slides}
              imageAlt={item.imageAlt}
              href={item.href}
              clickableImage={item.clickableImage}
              prices={item.prices}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProdukSection;
