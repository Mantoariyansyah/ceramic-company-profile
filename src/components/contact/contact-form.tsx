"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  contactFormSchema,
  type ContactFormSchema,
} from "@/lib/validations/contact-schema";
import { SERVICES } from "@/data/services";

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormSchema>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      serviceType: "",
      city: "",
      message: "",
    },
  });

  const serviceType = watch("serviceType");

  // NOTE: Ini adalah form frontend-only sesuai brief.
  // Ganti fungsi ini dengan pemanggilan API/backend saat sistem sudah tersedia.
  async function onSubmit(values: ContactFormSchema) {
    await new Promise((resolve) => setTimeout(resolve, 900));
    console.log("Contact form submitted (dummy):", values);
    setIsSubmitted(true);
    reset();
  }

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-primary-100 bg-primary-50 flex flex-col items-center justify-center rounded-xl border px-6 py-12 text-center"
      >
        <CheckCircle2 className="text-primary-600 h-12 w-12" />
        <h3 className="font-display mt-4 text-xl font-semibold text-neutral-900">
          Pesan Terkirim!
        </h3>
        <p className="mt-2 max-w-sm text-sm text-neutral-500">
          Terima kasih, tim kami akan menghubungi Anda dalam 1x24 jam pada hari kerja.
        </p>
        <Button className="mt-6" variant="outline" onClick={() => setIsSubmitted(false)}>
          Kirim Pesan Lain
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">Nama Lengkap</Label>
          <Input id="name" placeholder="Nama Anda" {...register("name")} />
          {errors.name && <p className="text-xs text-red-600">{errors.name.message}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone">Nomor Telepon / WhatsApp</Label>
          <Input id="phone" placeholder="0812xxxxxxx" {...register("phone")} />
          {errors.phone && <p className="text-xs text-red-600">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="nama@email.com"
            {...register("email")}
          />
          {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="city">Kota / Wilayah</Label>
          <Input id="city" placeholder="Contoh: Depok" {...register("city")} />
          {errors.city && <p className="text-xs text-red-600">{errors.city.message}</p>}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="serviceType">Jenis Layanan</Label>
        <Select
          value={serviceType}
          onValueChange={(value) =>
            setValue("serviceType", value, { shouldValidate: true })
          }
        >
          <SelectTrigger id="serviceType">
            <SelectValue placeholder="Pilih jenis layanan" />
          </SelectTrigger>
          <SelectContent>
            {SERVICES.map((service) => (
              <SelectItem key={service.slug} value={service.slug}>
                {service.title}
              </SelectItem>
            ))}
            <SelectItem value="lainnya">Lainnya / Belum yakin</SelectItem>
          </SelectContent>
        </Select>
        {errors.serviceType && (
          <p className="text-xs text-red-600">{errors.serviceType.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">Ceritakan Kebutuhan Anda</Label>
        <Textarea
          id="message"
          placeholder="Contoh: Ingin pasang keramik lantai ruang tamu 30 m², kondisi lantai lama sudah dibongkar..."
          {...register("message")}
        />
        {errors.message && (
          <p className="text-xs text-red-600">{errors.message.message}</p>
        )}
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Mengirim...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Kirim Pesan
          </>
        )}
      </Button>
      <p className="text-center text-xs text-neutral-400">
        Data Anda hanya digunakan untuk keperluan konsultasi layanan CeramicPro.
      </p>
    </form>
  );
}
