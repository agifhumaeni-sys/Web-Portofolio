"use client";

import { useRef, useState, useTransition } from "react";
import { addShowcaseGalleryImage, updateShowcaseMainImage } from "@/app/admin/projects/action";

type ActionResult = { ok?: boolean; error?: string } | void;

export function ShowcaseImageUploader({ showcaseId }: { showcaseId: string }) {
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  const mainFormRef = useRef<HTMLFormElement>(null);
  const galleryFormRef = useRef<HTMLFormElement>(null);

  const runUpload = (
    formData: FormData,
    handler: (fd: FormData) => Promise<ActionResult>,
    onSuccessReset: () => void,
    successText: string,
  ) => {
    formData.set("showcaseId", showcaseId);
    setStatus({ type: "idle", message: "" });

    startTransition(async () => {
      try {
        const res = await handler(formData);
        if (res && "ok" in res && res.ok === false) {
          setStatus({
            type: "error",
            message: res.error || "Upload gagal.",
          });
          return;
        }
        onSuccessReset();
        setStatus({ type: "success", message: successText });
      } catch (err) {
        setStatus({
          type: "error",
          message:
            err instanceof Error
              ? err.message
              : "Terjadi kesalahan saat upload.",
        });
      }
    });
  };

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4">
      <form
        ref={mainFormRef}
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          runUpload(
            fd,
            updateShowcaseMainImage,
            () => mainFormRef.current?.reset(),
            "Foto utama berhasil diperbarui.",
          );
        }}
        className="space-y-2"
      >
        <label className="block text-xs font-semibold text-[#172638]">
          Ganti Foto Utama (mainImage)
        </label>
        <input
          type="file"
          name="file"
          accept="image/*"
          required
          className="block w-full text-xs text-slate-600 file:mr-3 file:rounded file:border-0 file:bg-slate-100 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#172638] hover:file:bg-slate-200"
        />
        <input
          type="text"
          name="alt"
          placeholder="Alt text (opsional)"
          className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm text-[#172638]"
        />
        <button
          type="submit"
          disabled={isPending}
          className="rounded bg-[#263B55] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#172638] disabled:opacity-50 cursor-pointer"
        >
          {isPending ? "Uploading..." : "Upload Foto Utama"}
        </button>
      </form>

      <form
        ref={galleryFormRef}
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          runUpload(
            fd,
            addShowcaseGalleryImage,
            () => galleryFormRef.current?.reset(),
            "Foto berhasil ditambahkan ke galeri.",
          );
        }}
        className="space-y-2 border-t border-slate-200 pt-3"
      >
        <label className="block text-xs font-semibold text-[#172638]">
          Tambah Foto Galeri Bawah
        </label>
        <input
          type="file"
          name="file"
          accept="image/*"
          required
          className="block w-full text-xs text-slate-600 file:mr-3 file:rounded file:border-0 file:bg-slate-100 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#172638] hover:file:bg-slate-200"
        />
        <button
          type="submit"
          disabled={isPending}
          className="rounded bg-[#E87532] px-3 py-1.5 text-xs font-semibold text-white transition hover:opacity-90 disabled:opacity-50 cursor-pointer"
        >
          {isPending ? "Uploading..." : "Tambah ke Galeri"}
        </button>
      </form>

      {status.type !== "idle" && (
        <p
          role="status"
          className={`rounded px-3 py-2 text-xs font-medium ${
            status.type === "error"
              ? "border border-red-200 bg-red-50 text-red-700"
              : "border border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}
        >
          {status.message}
        </p>
      )}
    </div>
  );
}


