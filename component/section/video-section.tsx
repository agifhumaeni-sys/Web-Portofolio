import PageHeaderBanner from "../header/header-banner";
import VideoLinkCard from "../card/video-link-card";

const VideoSection = () => {
  return (
    <section>
      <PageHeaderBanner
        title="Bagaimana Kami Membangunnya"
        imageAlt="Layanan Kami"
        className="bg-orange-400 border border-gray-200"
        showOverlay={false}
      />
      <div className="container-primary">
        <div className="grid md:grid-cols-2 gap-6">
          <VideoLinkCard
            youtubeUrl="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
            thumbnailSrc="/images/image-09.jpg"
            thumbnailAlt="Demo instalasi modul"
            subtitle="Alur Instalasi Modul. Kunjung Youtube Kami!"
            duration="03:45"
            aspectClass="aspect-video"
          ></VideoLinkCard>
          <VideoLinkCard
            youtubeUrl="https://youtu.be/KGczofguB0c?si=O3LvmC4K17XaDOCm"
            thumbnailSrc="/images/image-08.jpg"
            thumbnailAlt="Demo instalasi modul"
            subtitle="Alur Instalasi Modul. Kunjung Youtube Kami!"
            duration="03:45"
            aspectClass="aspect-video"
          ></VideoLinkCard>{" "}
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
