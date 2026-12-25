import React from "react";
import CustomButton from "../ui/custom-button";
import GalleryImageCard from "../card/gallery-image-card";
import { IoLogoWhatsapp, IoMailOpen } from "react-icons/io5";
import { uiStyles } from "@/lib/style";

const CtaSection = () => {
  return (
    <section className="w-full bg-neutral-100">
      <div className="container-primary">
        <div className="flex flex-col gap-2 items-center justify-center text-center">
          <h2 className={`${uiStyles.titlePrimary} max-w-6xl`}>
            Setiap Penemuan Besar Dimulai dari Ruang yang Tepat{" "}
          </h2>
          <p className={`${uiStyles.paragraphPrimary} max-w-2xl mt-2`}>
            Kami bantu wujudkan ekosistem laboratorium yang menopang presisi
            riset serta keselamatan tim di setiap eksperimen.
          </p>
          <CustomButton
            href="/kontak"
            className="w-70 mt-5"
            variant="orange"
            label="Rencanakan Bersama Kami"
            icon={<IoMailOpen className="size-6" />}
          />
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
