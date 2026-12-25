"use client";
import { useActionState, useEffect, useRef, useState } from "react";
import { ContactMessage } from "@/lib/action";

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".gif"];

const isImageFile = (file: File) => {
  if (file.type.startsWith("image/")) return true;
  const lowerName = file.name.toLowerCase();
  return IMAGE_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
};

const formatFileSize = (bytes: number) => {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const ContactForm = () => {
  const [state, formAction] = useActionState(ContactMessage, null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileSize, setFileSize] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isImage, setIsImage] = useState<boolean>(false);

  const formRef = useRef<HTMLFormElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const clearFileState = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setFileName(null);
    setFileSize(null);
    setIsImage(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      clearFileState();
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    const imageCheck = isImageFile(file);
    setFileName(file.name);
    setFileSize(formatFileSize(file.size));
    setIsImage(imageCheck);
    setPreviewUrl(imageCheck ? URL.createObjectURL(file) : null);
  };

  useEffect(() => {
    if (state?.message) {
      formRef.current?.reset();
      clearFileState();
    }
  }, [state?.message]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  return (
    <div className="bg-white p-8 rounded-xl shadow-md border border-gray-300 md:col-span-7">
      {state?.message ? (
        <div
          className="p-4 mb-4 text-sm text-gray-800 rounded-lg bg-green-50"
          role="alert"
        >
          <div className="font-medium">{state.message}</div>
        </div>
      ) : null}
      <form ref={formRef} action={formAction}>
        <div className="grid md:grid-cols-2 mt-6 gap-6">
          <div>
            <input
              type="text"
              name="name"
              className="bg-gray-50 p-3 border border-gray-200 rounded-sm w-full font-light"
              placeholder="Nama Lengkap*"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.name}</p>
            </div>
          </div>
          {/* No Whatsapp */}
          <div>
            <input
              type="tel"
              name="whatsapp"
              className="bg-gray-50 p-3 border border-gray-200 rounded-sm w-full font-light"
              placeholder="Nomor Whatsapp*"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.whatsapp}
              </p>
            </div>
          </div>
          {/* Perusahaan */}
          <div>
            <input
              type="text"
              name="perusahaan"
              className="bg-gray-50 p-3 border border-gray-200 rounded-sm w-full font-light"
              placeholder="Perusahaan / Instansi / Kampus*"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.perusahaan}
              </p>
            </div>
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              name="email"
              className="bg-gray-50 p-3 border border-gray-200 rounded-sm w-full font-light"
              placeholder="Alamat Email Resmi*"
            />
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.email}</p>
            </div>
          </div>

          {/* Klasifikasi Kebutuhan */}
          <div className="md:col-span-2">
            <select
              name="kebutuhan"
              defaultValue=""
              className="bg-gray-50 p-3 border border-gray-200 rounded-sm w-full font-light "
            >
              <option disabled value="">
                Pilih Klasifikasi Kebutuhan...
              </option>
              <option value="custom-furniture" className="text-xs md:text-base">
                Custom Furniture Lab (Island & Wall Bench)
              </option>
              <option value="fume-hood" className="text-xs md:text-base">
                Fume Hood / Lemari Asam Rekayasa
              </option>
              <option value="bsc" className="text-xs md:text-base">
                Biosafety Cabinet (BSC) & Cleanroom LAF
              </option>
              <option value="chemical-storage" className="text-xs md:text-base">
                Flammable & Corrosive Storage Cabinet
              </option>
              <option value="ductwork" className="text-xs md:text-base">
                Ducting, Scrubber & Exhaust Airflow System
              </option>
              <option
                value="service-maintenance"
                className="text-xs md:text-base"
              >
                Maintenance, Relokasi & Sertifikasi Kalibrasi
              </option>
              <option value="lainnya" className="text-xs md:text-base">
                Lainnya..
              </option>
            </select>
          </div>

          {/* Pesan */}
          <div className="md:col-span-2">
            <textarea
              name="message"
              rows={5}
              className="bg-gray-50 p-3 border border-gray-200 rounded-sm w-full font-light min-h-24 max-h-40"
              placeholder="Ceritakan kebutuhan, kondisi eksisting, ukuran ruangan perkiraan, atau spesifikasi khusus bahan kimia yang digunakan..."
            ></textarea>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">
                {state?.error?.message}
              </p>
            </div>
          </div>

          {/* Upload Denah / File Teknis */}
          <div className="md:col-span-2">
            <label className="flex flex-col items-center justify-center w-full p-6 bg-gray-50 border border-dashed border-gray-300 hover:bg-gray-100 rounded-sm cursor-pointer transition">
              {fileName && isImage && previewUrl ? (
                <div className="flex flex-col items-center gap-3 w-full">
                  <div className="relative w-full max-w-xs h-44 rounded-md overflow-hidden border border-gray-200 bg-white shadow-xs">
                    <img
                      src={previewUrl}
                      alt={fileName}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                    <span>✓ Terunggah ke form</span>
                    <span>•</span>
                    <span className="truncate max-w-50">{fileName}</span>
                    {fileSize ? <span>({fileSize})</span> : null}
                  </div>
                  <p className="text-xs text-gray-500">
                    Klik area ini untuk mengganti gambar
                  </p>
                </div>
              ) : fileName ? (
                <div className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-lg bg-white border border-gray-200 rounded-md p-4 shadow-xs">
                  <div className="flex items-center justify-center shrink-0 w-12 h-12 rounded-md bg-orange-50 border border-orange-200 text-orange-600">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0 text-center sm:text-left">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-sm mb-1">
                      <span>✓ Berkas Siap Dikirim</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-800 truncate">
                      {fileName}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {fileSize ? `${fileSize} • ` : ""}Klik untuk mengganti
                      file
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col justify-center items-center text-center">
                  <div className="flex items-center justify-center shrink-0 w-10 h-10 relative border border-gray-300 bg-white mb-2 rounded-sm text-orange-500">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <p className="text-sm font-medium text-gray-700">
                    Klik untuk unggah file denah (PDF, DWG, CAD, JPG, atau BOQ
                    Excel)
                  </p>
                  <p className="text-xs font-light text-gray-500 mt-1">
                    Maksimal ukuran berkas 25MB
                  </p>
                </div>
              )}
              <input
                ref={fileInputRef}
                name="denah"
                accept=".pdf,.dwg,.cad,.jpg,.png,.xlsx,.xls"
                className="hidden"
                type="file"
                onChange={handleFileChange}
              />
            </label>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-sm text-red-500 mt-2">{state?.error?.denah}</p>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="mt-6 px-10 py-4 text-center font-semibold text-white w-full bg-orange-400 rounded-sm hover:bg-orange-500 cursor-pointer"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
