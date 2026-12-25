"use server";

import { put, del } from "@vercel/blob";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

// Ganti foto utama section
export async function updateShowcaseMainImage(formData: FormData) {
  const showcaseId = String(formData.get("showcaseId") ?? "");
  const file = formData.get("file") as File | null;
  const alt = String(formData.get("alt") ?? "").trim() || null;

  if (!showcaseId || !file || file.size === 0) {
    return { ok: false, error: "File gambar wajib dipilih." };
  }

  const existing = await prisma.projectShowcase.findUnique({
    where: { id: showcaseId },
  });
  if (!existing) return { ok: false, error: "Section tidak ditemukan." };

  const blob = await put(
    `projects/${existing.slug}/main-${Date.now()}-${file.name.replace(/\s+/g, "-")}`,
    file,
    { access: "public" },
  );

  await prisma.projectShowcase.update({
    where: { id: showcaseId },
    data: {
      mainImageUrl: blob.url,
      mainImageAlt: alt ?? existing.mainImageAlt,
    },
  });

  // Hapus file lama di Vercel Blob kalau sebelumnya sudah pakai URL Blob
  if (existing.mainImageUrl.startsWith("https://")) {
    await del(existing.mainImageUrl).catch(() => {});
  }

  revalidatePath("/project");
  revalidatePath("/admin/projects");
  return { ok: true };
}

// Tambah foto ke grid galeri kecil
export async function addShowcaseGalleryImage(formData: FormData) {
  const showcaseId = String(formData.get("showcaseId") ?? "");
  const file = formData.get("file") as File | null;
  const alt = String(formData.get("alt") ?? "").trim() || null;

  if (!showcaseId || !file || file.size === 0) {
    return { ok: false, error: "File gambar wajib dipilih." };
  }

  const count = await prisma.projectShowcaseImage.count({
    where: { showcaseId },
  });

  const blob = await put(
    `projects/gallery/${Date.now()}-${file.name.replace(/\s+/g, "-")}`,
    file,
    { access: "public" },
  );

  await prisma.projectShowcaseImage.create({
    data: {
      showcaseId,
      url: blob.url,
      alt,
      sortOrder: count,
    },
  });

  revalidatePath("/project");
  revalidatePath("/admin/projects");
  return { ok: true };
}

// Hapus salah satu foto galeri
export async function deleteShowcaseGalleryImage(imageId: string) {
  const img = await prisma.projectShowcaseImage.findUnique({
    where: { id: imageId },
  });
  if (!img) return;

  if (img.url.startsWith("https://")) {
    await del(img.url).catch(() => {});
  }

  await prisma.projectShowcaseImage.delete({ where: { id: imageId } });
  revalidatePath("/project");
  revalidatePath("/admin/projects");
}
