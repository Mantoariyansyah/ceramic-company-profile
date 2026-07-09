"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { CONTACT_INFO, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/constants";
import { formatPhoneForWhatsApp } from "@/lib/utils";

export function WhatsAppFloatButton() {
  const waHref = `https://wa.me/${formatPhoneForWhatsApp(CONTACT_INFO.whatsapp)}?text=${encodeURIComponent(
    WHATSAPP_DEFAULT_MESSAGE
  )}`;

  return (
    <motion.a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat via WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.6, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="fixed right-5 bottom-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[var(--shadow-elegant-lg)] sm:right-7 sm:bottom-7"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="sr-only">Chat via WhatsApp</span>
    </motion.a>
  );
}
