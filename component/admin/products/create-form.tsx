"use client";

import CustomButton from "@/component/ui/custom-button";
import React, { useActionState, useEffect, useState } from "react";
import { IoCloudUploadOutline } from "react-icons/io5";
import { createProduct, CreateProductState } from "@/lib/action";
const initialState: CreateProductState = {};

const CreateForm = () => {
  const [state, formAction, isPending] = useActionState(
    createProduct,
    initialState,
  );

  const [fileName, setFileName] = useState<string>("");
  const [specsInput, setSpecsInput] = useState<string>("");
  const [slidesJson, setSlidesJson] = useState<string>(
    JSON.stringify([{ src: "", badge: "", alt: "" }], null, 2),
  );
  const [slidesError, setSlidesError] = useState<string>("");
  const [imageSrc, setImageSrc] = useState<string>("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string>("");

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setUploadError("");
    setImagePreview(URL.createObjectURL(file));
    setUploading(true);

    try {
      const fd = new FormData();
      fd.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: fd,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Upload gagal");
      }

      setImageSrc(data.url);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Upload gagal");
      setImageSrc("");
    } finally {
      setUploading(false);
    }
  };

  const handleSlidesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setSlidesJson(value);

    if (!value.trim()) {
      setSlidesError("");
      return;
    }

    try {
      const parsed = JSON.parse(value);
      if (!Array.isArray(parsed)) {
        setSlidesError("Slides harus berupa JSON array [...]");
      } else {
        setSlidesError("");
      }
    } catch {
      setSlidesError("Format JSON slides belum valid");
    }
  };

  const parsedSpecs = specsInput
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);

  return (
    <form action={formAction} className="w-full h-full">
      <div className="grid md:grid-cols-12 gap-5">
        {/* Kolom Kiri */}
        <div className="col-span-12 md:col-span-8 bg-white p-4 border border-slate-200 rounded-md shadow-md space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Judul Produk (`title`) *
            </label>
            <input
              type="text"
              name="title"
              required
              placeholder="Contoh: Fume Hood Ducted 1500mm"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Deskripsi Produk (`description`) *
            </label>
            <textarea
              name="description"
              rows={5}
              required
              placeholder="Deskripsi lengkap produk..."
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Link Tujuan (`href`)
              </label>
              <input
                type="text"
                name="href"
                placeholder="/products/fume-hood-1500"
                className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Label Tombol CTA (`ctaLabel`)
              </label>
              <input
                type="text"
                name="ctaLabel"
                defaultValue="Lihat Produk"
                className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Badge (`badge`)
              </label>
              <input
                type="text"
                name="badge"
                placeholder="Contoh: Best Seller / Lab Grade"
                className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Urutan Tampil (`order`)
              </label>
              <input
                type="number"
                name="order"
                defaultValue={0}
                min={0}
                className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Spesifikasi (`specs` - pisahkan dengan koma atau enter)
            </label>
            <textarea
              rows={3}
              value={specsInput}
              onChange={(e) => setSpecsInput(e.target.value)}
              placeholder={"Phenolic Resin Worktop\nSS304 Sash Frame\nVAV Ready"}
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            />
            <input
              type="hidden"
              name="specs"
              value={JSON.stringify(parsedSpecs)}
            />
            {parsedSpecs.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {parsedSpecs.map((spec, idx) => (
                  <span
                    key={`${spec}-${idx}`}
                    className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded border border-slate-200"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Slides JSON (`slides`)
            </label>
            <textarea
              name="slides"
              rows={6}
              value={slidesJson}
              onChange={handleSlidesChange}
              className="py-2 px-3 rounded-sm border border-gray-400 w-full font-mono text-xs"
            />
            {slidesError && (
              <p className="text-xs text-red-500 mt-1">{slidesError}</p>
            )}
          </div>
        </div>

        {/* Kolom Kanan */}
        <div className="col-span-12 md:col-span-4 bg-white p-4 border border-slate-200 rounded-md shadow-md space-y-4 h-fit">
          <div>
            <label
              htmlFor="input-file"
              className="flex flex-col items-center justify-center aspect-video border-2 border-gray-300 border-dashed rounded-md cursor-pointer bg-gray-50 relative overflow-hidden"
            >
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Preview produk"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-gray-500 p-4 text-center">
                  <IoCloudUploadOutline className="size-8 mb-1" />
                  <p className="text-sm font-bold">Select Image</p>
                  <p className="text-xs">SVG, PNG, JPG, GIF (max 4MB)</p>
                </div>
              )}

              <input
                type="file"
                id="input-file"
                name="imageFile"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
            {fileName && (
              <p className="text-xs text-slate-500 mt-1 truncate">
                File: {fileName}
              </p>
            )}
            {uploading && (
              <p className="text-xs text-amber-600 mt-1">Mengunggah gambar...</p>
            )}
            {uploadError && (
              <p className="text-xs text-red-500 mt-1">{uploadError}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              URL / Path Gambar (`imageSrc`) *
            </label>
            <input
              type="text"
              name="imageSrc"
              value={imageSrc}
              onChange={(e) => setImageSrc(e.target.value)}
              required
              placeholder="/uploads/products/..."
              className="py-2 px-3 rounded-sm border border-gray-400 w-full text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Alt Text Gambar (`imageAlt`) *
            </label>
            <input
              type="text"
              name="imageAlt"
              required
              placeholder="Foto produk tampak depan"
              className="py-2 px-3 rounded-sm border border-gray-400 w-full text-sm"
            />
          </div>

          <div className="space-y-2 pt-1">
            <label className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer">
              <input
                type="checkbox"
                name="clickableImage"
                defaultChecked
                className="w-4 h-4 rounded border-gray-300"
              />
              <span>Gambar bisa diklik (`clickableImage`)</span>
            </label>

            <label className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer">
              <input
                type="checkbox"
                name="isPublished"
                defaultChecked
                className="w-4 h-4 rounded border-gray-300"
              />
              <span>Publish produk (`isPublished`)</span>
            </label>
          </div>

          {state?.error && (
            <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
              {state.error}
            </p>
          )}

          <CustomButton
            label={
              uploading
                ? "Uploading..."
                : isPending
                  ? "Saving..."
                  : "Submit Product"
            }
            type="submit"
            variant="orange"
            disabled={uploading || isPending || Boolean(slidesError)}
            className="w-full"
          />
        </div>
      </div>
    </form>
  );
};

export default CreateForm;
