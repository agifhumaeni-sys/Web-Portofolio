import FeatureSection from "@/component/section/feature-section";
import Link from "next/link";
import CtaSection from "@/component/section/cta-section";
import VideoSection from "@/component/section/video-section";
import ProjectSection from "@/component/section/project/project-section";
import ProdukSection from "@/component/section/produk/produk-section";
import LayananSection from "@/component/section/layanan/layanan-section";
import HeroSlider from "@/component/hero-slider";
import { HERO_PRESETS } from "@/lib/data";

const labDesignImages = [
  { src: "/images/image-01.jpg", alt: "Layout ruang laboratorium" },
  { src: "/images/image-02.jpg", alt: "Detail meja kerja & instalasi" },
  { src: "/images/image-03.jpg", alt: "Sistem ventilasi & fume hood" },
  { src: "/images/image-04.jpg", alt: "Visualisasi akhir ruang lab" },
];

export default function Home() {
  return (
    <div>
      <HeroSlider slides={HERO_PRESETS.home} isPrimaryHero />
      <FeatureSection
        id="about"
        title="Produsen Furniture Laboratorium Standar Internasional"
        description={
          <>
            <p>
              We are an <strong>artist first</strong>, a brand director second;
              then a <strong>tech enthusiast</strong>. Our passion is to be the{" "}
              <strong>best creator</strong> of 3D animation and CGI application.{" "}
              <Link href="/about" className="text-orange-400 hover-underline">
                Lihat Kami
              </Link>
            </p>
            <p className="">
              <strong>Samville's</strong> value to put the client first is
              rooted from our founder who began doing 3D animation as a simple
              freelancer. We are now a <strong>team of 100 people</strong> with
              loyal clients across many industries from the United States,
              Singapore and Indonesia.
            </p>
          </>
        }
        imageSrc="/images/image-01.jpg"
        imageAlt="Custom Laboratory Furniture"
      />
      <LayananSection />
      <ProdukSection />
      <ProjectSection />
      <VideoSection />
      <CtaSection />
    </div>
  );
}
