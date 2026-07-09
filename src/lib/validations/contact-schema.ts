import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(3, "Nama minimal 3 karakter").max(80, "Nama maksimal 80 karakter"),
  phone: z
    .string()
    .min(9, "Nomor telepon tidak valid")
    .max(15, "Nomor telepon tidak valid")
    .regex(/^[0-9+\s-]+$/, "Gunakan angka saja"),
  email: z.string().email("Format email tidak valid"),
  serviceType: z.string().min(1, "Pilih jenis layanan"),
  city: z.string().min(2, "Kota wajib diisi"),
  message: z
    .string()
    .min(10, "Ceritakan kebutuhan Anda minimal 10 karakter")
    .max(1000, "Pesan maksimal 1000 karakter"),
});

export type ContactFormSchema = z.infer<typeof contactFormSchema>;
