import PageHeaderBanner from "@/component/header/header-banner";
import ShowcaseGallerySection from "../showcase-gallery-section";

const ProjectSection = () => {
  return (
    <section>
      <PageHeaderBanner
        title="Project Kami"
        imageSrc="/images/image-02.jpg"
        imageAlt="Layanan Kami"
      />
      <ShowcaseGallerySection
        id="perancangan-lab"
        title="Laboratorium Industri"
        description={
          <p>
            Perencanaan laboratorium memastikan fasilitas yang aman, fungsional,
            dan efisien. Mulai dari tata letak, alur kerja, furniture, hingga
            sistem utilitas perlu dirancang sesuai kebutuhan. Perencanaan yang
            matang membantu mengurangi risiko kecelakaan, kesalahan desain, dan
            biaya renovasi di kemudian hari.{" "}
            <a href="/about" className="text-orange-400 hover-underline">
              Lihat Kami
            </a>{" "}
          </p>
        }
        mainImage={{
          src: "/images/image-01.jpg",
          alt: "Tampilan utama layout laboratorium",
        }}
        images={[
          { src: "/images/image-01.jpg", alt: "Sistem ventilasi" },
          { src: "/images/image-02.jpg", alt: "Sistem ventilasi" },
          { src: "/images/image-03.jpg", alt: "Sistem ventilasi" },
          { src: "/images/image-01.jpg", alt: "Area penyimpanan" },
        ]}
      />
      <ShowcaseGallerySection
        id="perancangan-lab"
        title="Laboratorium Pendidikan"
        description={
          <p>
            Perencanaan laboratorium memastikan fasilitas yang aman, fungsional,
            dan efisien. Mulai dari tata letak, alur kerja, furniture, hingga
            sistem utilitas perlu dirancang sesuai kebutuhan. Perencanaan yang
            matang membantu mengurangi risiko kecelakaan, kesalahan desain, dan
            biaya renovasi di kemudian hari.{" "}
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
      <ShowcaseGallerySection
        id="perancangan-lab"
        title="Service Alat Laboratorium"
        description={
          <p>
            Perencanaan laboratorium memastikan fasilitas yang aman, fungsional,
            dan efisien. Mulai dari tata letak, alur kerja, furniture, hingga
            sistem utilitas perlu dirancang sesuai kebutuhan. Perencanaan yang
            matang membantu mengurangi risiko kecelakaan, kesalahan desain, dan
            biaya renovasi di kemudian hari.{" "}
            <a href="/about" className="text-orange-400 hover-underline">
              Lihat Kami
            </a>{" "}
          </p>
        }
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
      ></ShowcaseGallerySection>
    </section>
  );
};

export default ProjectSection;
