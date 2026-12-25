import ContactForm from "@/component/contact-form";
import PageHeaderBanner from "@/component/header/header-banner";
import CustomButton from "@/component/ui/custom-button";
import { Metadata } from "next";
import {
  IoCallOutline,
  IoLocationOutline,
  IoMailOutline,
} from "react-icons/io5";

export const metadata: Metadata = {
  title: "abil",
};

const KontakPage = () => {
  return (
    <div className="">
      <PageHeaderBanner
        title="Kontak"
        imageSrc="/images/image-02.jpg"
        imageAlt="Layanan Kami"
      />{" "}
      <div className="max-w-7xl mx-auto py-20 ">
        <div className="grid md:grid-cols-12 gap-20">
          <div className="flex flex-col md:col-span-5 px-2 md:px-0 md:max-w-lg gap-4">
            <div className="flex flex-col ">
              <h1 className="text-4xl font-semibold text-gray-900">
                CERITAKAN KEBUTUHAN ANDA.
              </h1>
              <p className="text-gray-700 pt-2">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam
                cumque, iure rem cum illum ipsa.
              </p>
            </div>
            <ul className="list-item space-y-6">
              <li className="flex gap-5">
                <div className="flex bg-gray-300 p-3 shadow-sm rounded-sm items-center">
                  <IoMailOutline className="size-6">/</IoMailOutline>
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold mb-1">Email :</h4>
                  <a
                    href="/"
                    className="hover:text-orange-400 transition-all duration-300"
                  >
                    Omniralab@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex gap-5">
                <div className="flex bg-gray-300 p-3 shadow-sm rounded-sm items-center">
                  <IoCallOutline className="size-6">/</IoCallOutline>
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold mb-1">Phone Number :</h4>
                  <a
                    href="/"
                    className="hover:text-orange-400 transition-all duration-300"
                  >
                    08-------
                  </a>{" "}
                </div>
              </li>
              <li className="flex gap-5">
                <div className="flex bg-gray-300 p-3 shadow-sm rounded-sm items-center">
                  <IoLocationOutline className="size-6">/</IoLocationOutline>
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold mb-1">Location :</h4>
                  <a
                    href="/"
                    className="hover:text-orange-400 transition-all duration-300"
                  >
                    Cigombong
                  </a>
                </div>
              </li>
            </ul>{" "}
            <div className="p-5 w-full bg-slate-600 mt-2 flex flex-col shadow-md">
              <span className="text-white font-medium text-xl">
                Mau Lebih Cepat?
              </span>
              <p className="text-white mt-2">
                Hubungi tim teknisi kami langsung melalui WhatsApp untuk
                konsultasi cepat, pertanyaan spesifikasi langsung, atau
                koordinasi darurat.
              </p>
              <CustomButton
                label="Hubungi Kami Via Whatsapp"
                className="w-full bg-orange-400 mt-4"
                variant="orange"
              />
            </div>
          </div>
          {/* Contact Form */}
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default KontakPage;
