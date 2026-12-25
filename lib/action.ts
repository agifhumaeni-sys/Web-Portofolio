"use server";

import { put } from "@vercel/blob";
import { prisma } from "./prisma";
import { ContactSchema } from "./zod";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "25mb",
    },
  },
};


import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { auth } from "@/auth";

const SlideSchema = z.object({
  src: z.string().min(1),
  badge: z.string().optional(),
  alt: z.string().optional(),
});

const CreateProductSchema = z.object({
  title: z.string().trim().min(1, "Judul produk wajib diisi"),
  description: z.string().trim().min(1, "Deskripsi produk wajib diisi"),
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

  let specs: string[] = [];
  try {
    const parsedSpecs = JSON.parse(String(formData.get("specs") ?? "[]"));
    if (Array.isArray(parsedSpecs)) {
      specs = parsedSpecs.map(String);
    }
  } catch {
    return { error: "Format specs tidak valid." };
  }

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

  const parsed = CreateProductSchema.safeParse({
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

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Data produk tidak valid.",
    };
  }

  const data = parsed.data;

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


export const ContactMessage = async (
  prevState: unknown,
  formData: FormData,
) => {
  const validatedFields = ContactSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!validatedFields.success) {
    return { error: validatedFields.error.flatten().fieldErrors };
  }

  const { name, email, message, whatsapp, perusahaan, kebutuhan, denah } =
    validatedFields.data;

  let denahUrl: string | null = null;
  let denahName: string | null = null;

  try {
    if (denah && denah.size > 0) {
      const safeName = denah.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const blob = await put(`denah/${Date.now()}-${safeName}`, denah, {
        access: "public",
      });
      denahUrl = blob.url;
      denahName = denah.name;
    }

    await prisma.contact.create({
      data: {
        name,
        email,
        whatsapp,
        perusahaan,
        kebutuhan: kebutuhan || null,
        message,
        denahUrl,
        denahName,
      },
    });

    return { message: "Thanks for Contact Us." };
  } catch (err) {
    console.error("ContactMessage error:", err);
    return {
      error: { message: ["Gagal mengirim pesan atau mengunggah berkas."] },
    };
  }
};
