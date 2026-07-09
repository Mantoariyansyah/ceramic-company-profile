import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT_INFO, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/constants";
import { formatPhoneForWhatsApp } from "@/lib/utils";

export function ContactInfo() {
  const waHref = `https://wa.me/${formatPhoneForWhatsApp(CONTACT_INFO.whatsapp)}?text=${encodeURIComponent(
    WHATSAPP_DEFAULT_MESSAGE
  )}`;

  const items = [
    {
      icon: MapPin,
      label: "Alamat",
      value: CONTACT_INFO.address,
    },
    {
      icon: Phone,
      label: "Telepon",
      value: CONTACT_INFO.phone,
      href: `tel:${CONTACT_INFO.phoneRaw}`,
    },
    {
      icon: Mail,
      label: "Email",
      value: CONTACT_INFO.email,
      href: `mailto:${CONTACT_INFO.email}`,
    },
    {
      icon: Clock,
      label: "Jam Operasional",
      value: CONTACT_INFO.operationalHours,
    },
  ];

  return (
    <div className="flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-6 shadow-[var(--shadow-elegant)] sm:p-8">
      <h3 className="font-display text-xl font-semibold text-neutral-900">
        Informasi Kontak
      </h3>
      <p className="mt-1.5 text-sm text-neutral-500">
        Hubungi kami langsung, atau isi form untuk dijadwalkan survei.
      </p>

      <ul className="mt-6 space-y-5">
        {items.map((item) => {
          const Icon = item.icon;
          const content = (
            <>
              <span className="bg-primary-50 text-primary-600 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg">
                <Icon className="h-[18px] w-[18px]" />
              </span>
              <span>
                <span className="block text-xs font-semibold tracking-wide text-neutral-400 uppercase">
                  {item.label}
                </span>
                <span className="block text-sm font-medium text-neutral-800">
                  {item.value}
                </span>
              </span>
            </>
          );

          return (
            <li key={item.label} className="flex items-start gap-3.5">
              {item.href ? (
                <a
                  href={item.href}
                  className="hover:text-primary-700 flex items-start gap-3.5"
                >
                  {content}
                </a>
              ) : (
                content
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-auto pt-8">
        <Button asChild size="lg" variant="whatsapp" className="w-full">
          <a href={waHref} target="_blank" rel="noopener noreferrer">
            <MessageCircle />
            Chat via WhatsApp
          </a>
        </Button>
      </div>
    </div>
  );
}
