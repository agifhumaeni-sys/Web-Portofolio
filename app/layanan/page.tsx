import Image from "next/image";
import CustomButton from "@/component/ui/custom-button";
import { FaArrowRight, FaDownload } from "react-icons/fa6";
import Hero from "@/component/hero";
import FeatureSection from "@/component/section/feature-section";
import StatsBar from "@/component/section/stats-bar";
import Link from "next/link";
import SectionHeader from "@/component/header-section";
import ShowcaseGallerySection from "@/component/section/showcase-gallery-section";
import PageHeaderBanner from "@/component/header/header-banner";

const labDesignImages = [
  { src: "/images/image-01.jpg", alt: "Layout ruang laboratorium" },
  { src: "/images/image-02.jpg", alt: "Detail meja kerja & instalasi" },
  { src: "/images/image-03.jpg", alt: "Sistem ventilasi & fume hood" },
  { src: "/images/image-04.jpg", alt: "Visualisasi akhir ruang lab" },
];

export default function LayananPage() {
  return (
    <div>
      <Hero />
      <>
        {/* Contoh 1: Sesuai konten asli kamu + link di bawah deskripsi */}
        <FeatureSection
          id="about"
          title="Produsen Furniture Laboratorium Standar Internasional"
          description={
            <>
              <p>
                We are an <strong>artist first</strong>, a brand director
                second; then a <strong>tech enthusiast</strong>. Our passion is
                to be the <strong>best creator</strong> of 3D animation and CGI
                application.{" "}
                <Link href="/about" className="text-orange-400 hover-underline">
                  Lihat Kami
                </Link>
              </p>
              <p className="">
                <strong>Samville's</strong> value to put the client first is
                rooted from our founder who began doing 3D animation as a simple
                freelancer. We are now a <strong>team of 100 people</strong>{" "}
                with loyal clients across many industries from the United
                States, Singapore and Indonesia.
              </p>
            </>
          }
          imageSrc="/images/image-01.jpg"
          imageAlt="Custom Laboratory Furniture"
        />
      </>
      <>
        <StatsBar
          className="bg-primary text-white"
          items={[
            {
              value: "100+",
              label: "Proyek Berjalan",
            },
            {
              value: "350+",
              label: "Klien Puas",
              highlight: "text-orange-400",
            },
            {
              value: "350+",
              label: "Klien Puas",
            },
          ]}
        />
      </>
      <section className="section-primary">
        <div className="container-primary">
          <SectionHeader eyebrow="Tentang Perusahaan" title="Layanan Kami" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-stretch">
            <div className="bg-amber-400 p-8 text-2xl justify-center flex uppercase">
              anjay
            </div>
            <div className="bg-amber-400 p-8 text-2xl justify-center flex uppercase">
              anjay
            </div>

            <div className="bg-amber-400 p-8 text-2xl justify-center flex uppercase">
              anjay
            </div>

            <div className="bg-amber-400 p-8 text-2xl justify-center flex uppercase">
              anjay
            </div>

            <div className="bg-amber-400 p-8 text-2xl justify-center flex uppercase">
              anjay
            </div>
          </div>
          <SectionHeader
            variant="secondary"
            title="Header Secondary"
            subtitle="Dipakai untuk sub-bagian atau variasi tampilan lain."
          />
        </div>
      </section>
      <section>
        <PageHeaderBanner
          title="Layanan Kami"
          imageSrc="/images/image-02.jpg"
          imageAlt="Layanan Kami"
        />
        <div className="py-24 px-42 flex gap-30 items-center justify-center mx-auto">
          <div className=" items-start flex flex-col gap-4 max-w-2xl">
            <h3 className="text-4xl  font-semibold">
              Perancangan Laboratorium
            </h3>
            <p>
              King George, a larger-than-life beaver with a jovial personality
              to match, is the leader of the pond and king of the mammals.
              Although he didn’t set out to be King, he embraces the role with
              enthusiasm every day and created some rules to help everyone in
              the pond get along: Pond Rules! Undeniably optimistic and kind,
              George is a beaver who loves: leading group aerobics, learning
              everyone’s names, working together in harmony and, of course,
              wood. A lifelong bachelor, he’s married to his job–and while
              anxiety and imposter syndrome have taken a toll on his hairline,
              there’s nothing else he’d rather be doing. When conflicts arise in
              his community, George just points to his Pond Rules: “We’re all in
              this together!”
            </p>
            <div className="grid grid-cols-4 gap-4">
              <div className="overflow-hidden aspect-square">
                <img
                  src="/images/image-01.jpg"
                  alt="Deskripsi gambar"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="overflow-hidden aspect-square">
                <img
                  src="/images/image-01.jpg"
                  alt="Deskripsi gambar"
                  className="w-full h-full object-cover"
                />
              </div>{" "}
              <div className="overflow-hidden aspect-square">
                <img
                  src="/images/image-01.jpg"
                  alt="Deskripsi gambar"
                  className="w-full h-full object-cover"
                />
              </div>{" "}
              <div className="overflow-hidden aspect-square">
                <img
                  src="/images/image-01.jpg"
                  alt="Deskripsi gambar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          <div className="overflow-hidden aspect-square">
            <img
              src="/images/image-01.jpg"
              alt="Deskripsi gambar"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        {/* Normal: Teks di kiri, gambar utama di kanan */}
        <ShowcaseGallerySection
          id="perancangan-lab"
          title="Perancangan Laboratorium"
          description={
            <p>
              Perencanaan laboratorium memastikan fasilitas yang aman,
              fungsional, dan efisien. Mulai dari tata letak, alur kerja,
              furniture, hingga sistem utilitas perlu dirancang sesuai
              kebutuhan. Perencanaan yang matang membantu mengurangi risiko
              kecelakaan, kesalahan desain, dan biaya renovasi di kemudian hari.{" "}
              <a href="/about" className="text-orange-400 hover-underline">
                Lihat Kami
              </a>{" "}
            </p>
          }
          reverse
          className="bg-neutral-100"
          mainImage={{
            src: "/images/image-01.jpg",
            alt: "Tampilan utama layout laboratorium",
          }}
          images={[
            { src: "/images/image-01.jpg", alt: "Sistem ventilasi" },
            { src: "/images/image-01.jpg", alt: "Sistem ventilasi" },
            { src: "/images/image-01.jpg", alt: "Sistem ventilasi" },
            { src: "/images/image-01.jpg", alt: "Area penyimpanan" },
          ]}
        />
      </section>
      <section>
        <PageHeaderBanner
          title="Produk Kami"
          imageSrc="/images/image-02.jpg"
          imageAlt="Layanan Kami"
        />
        <div className="py-24 px-42 grid grid-cols-1 md:grid-cols-1 gap-6 items-center justify-center mx-auto">
          <div className="grid grid-cols-2 gap-6 items-stretch">
            <Link href="/" className="overflow-hidden aspect-video relative">
              <img
                src="/images/image-01.jpg"
                alt="Deskripsi gambar"
                className="w-full h-full object-cover"
              />
              <h3 className="absolute  left-4 bottom-2 text-4xl font-bold text-white">Island Bench</h3>
            </Link>
            <div className="grid grid-cols-2 gap-6">
              <div className="overflow-hidden ">
                <img
                  src="/images/image-01.jpg"
                  alt="Deskripsi gambar"
                  className="w-full h-full object-cover"
                />
              </div>{" "}
              <div className="overflow-hidden ">
                <img
                  src="/images/image-01.jpg"
                  alt="Deskripsi gambar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="overflow-hidden aspect-square">
            <img
              src="/images/image-01.jpg"
              alt="Deskripsi gambar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="overflow-hidden aspect-square">
            <img
              src="/images/image-01.jpg"
              alt="Deskripsi gambar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="overflow-hidden aspect-square">
            <img
              src="/images/image-01.jpg"
              alt="Deskripsi gambar"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
      <section className="flex flex-wrap gap-4 p-8 ">
        <CustomButton
          label="kontak"
          href="/projects"
          variant="orange"
          icon={<FaArrowRight className="w-4 h-4" />}
        />

        <CustomButton
          label="Download CV"
          variant="border"
          size="lg"
          icon={<FaDownload className="w-4 h-4" />}
        />
      </section>
    </div>
  );
}
