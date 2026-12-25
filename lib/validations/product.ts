"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const SlideSchema = z.object({
  src: z.string().min(1),
  badge: z.string().optional(),
  alt: z.string().optional(),
});

const CreateProductSchema = z.object({
  title: z.string().trim().min(1, "Judul produk wajib diisi"),
  description: z.string().trim().min(1, "Deskripsi wajib diisi"),
  imageSrc: z.string().trim().min(1, "URL/path gambar wajib diisi"),
  imageAlt: z.string().trim().min(1, "Alt text gambar wajib diisi"),
  href: z.string().trim().optional(),
  ctaLabel: z.string().trim().optional(),
  badge: z.string().trim().optional(),
  clickableImage: z.boolean(),
  isPublished: z.boolean(),
  order: z.coerce.number().int().min(0).default(0),
  specs: z.array(z.string().trim().min(1)).default([]),
  slides: z.array(SlideSchema).nullable().optional(),
});

export type CreateProductState = {
  error?: string;
};

export async function createProduct(
  _prevState: CreateProductState,
  formData: FormData,
): Promise<CreateProductState> {
  const session = await auth();
  if (!session || session.user?.role?.toLowerCase() !== "admin") {
    return { error: "Akses ditolak: khusus admin." };
  }

  // Parse specs (JSON string array dari hidden input)
  let specs: string[] = [];
  const rawSpecs = String(formData.get("specs") ?? "[]");
  try {
    const parsed = JSON.parse(rawSpecs);
    if (Array.isArray(parsed)) {
      specs = parsed.map(String);
    }
  } catch {
    return { error: "Format specs tidak valid." };
  }

  // Parse slides (JSON array; buang item kosong kalau template default masih ada)
  let slides = null;
  const rawSlides = String(formData.get("slides") ?? "").trim();
  if (rawSlides) {
    try {
      const parsedSlides = JSON.parse(rawSlides);
      if (!Array.isArray(parsedSlides)) {
        return { error: "Slides harus berupa JSON array." };
      }
      const cleaned = parsedSlides.filter(
        (item) =>
          item && typeof item.src === "string" && item.src.trim() !== "",
      );
      slides = cleaned.length > 0 ? cleaned : null;
    } catch {
      return { error: "Format JSON slides tidak valid." };
    }
  }

  const parsedInput = CreateProductSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    imageSrc: formData.get("imageSrc"),
    imageAlt: formData.get("imageAlt"),
    href: formData.get("href") || undefined,
    ctaLabel: formData.get("ctaLabel") || "Lihat Produk",
    badge: formData.get("badge") || undefined,
    clickableImage: formData.get("clickableImage") === "on",
    isPublished: formData.get("isPublished") === "on",
    order: formData.get("order") ?? 0,
    specs,
    slides,
  });

  if (!parsedInput.success) {
    return {
      error: parsedInput.error.issues[0]?.message ?? "Data produk tidak valid.",
    };
  }

  const data = parsedInput.data;

  await prisma.product.create({
    data: {
      title: data.title,
      description: data.description,
      imageSrc: data.imageSrc,
      imageAlt: data.imageAlt,
      href: data.href || null,
      ctaLabel: data.ctaLabel || "Lihat Produk",
      badge: data.badge || null,
      clickableImage: data.clickableImage,
      isPublished: data.isPublished,
      order: data.order,
      specs: data.specs,
      slides: data.slides ?? undefined,
    },
  });

  revalidatePath("/");
  revalidatePath("/admin/products");
  redirect("/admin/products");
}
