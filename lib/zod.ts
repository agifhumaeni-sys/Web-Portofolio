import { email, object, string, number, coerce, array, literal, custom } from "zod";


export const RoomSchema = object({
  name: string().min(1),
  description: string().min(50),
  capacity: coerce.number().gt(0),
  price: coerce.number().gt(0),
  amenities: array(string()).nonempty(),
});

export const ReserveSchema = object({
  name: string().min(1, "Full name is required"),
  phone: string().min(10, "Phone number must be at least 10 digits"),
});

const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25MB
export const ContactSchema = object({
  name: string().min(6, "Name at least 6 character"),
  email: string()
    .min(6, "Email at least 6 character")
    .email(".lease enter a valid email"),
  perusahaan: string().min(
    6,
    "Perusahaan / Instansi / Kampus at least 6 character",
  ),
  message: string()
    .min(50, "Message at least 50 character")
    .max(200, "Message maximum 200 character"),
  whatsapp: string()
    .min(10, "Nomor WhatsApp minimal 10 digit")
    .max(15, "Nomor WhatsApp maksimal 15 digit")
    .regex(
      /^(\+62|62|0)8[1-9][0-9]{6,11}$/,
      "Format nomor WhatsApp tidak valid",
    ),
  kebutuhan: string().optional().or(literal("")),
  denah: custom<File>((val) => val instanceof File, "File tidak valid")
    .optional()
    .refine(
      (file) => !file || file.size === 0 || file.size <= MAX_FILE_SIZE,
      "Ukuran berkas maksimal 25MB",
    ),
});


