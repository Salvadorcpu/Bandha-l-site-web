import { MessageCircle } from "lucide-react";
import { companyContact } from "@/lib/marketing-data";

export function WhatsAppButton() {
  return (
    <a
      href={companyContact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Bandha'L Business sur WhatsApp (ouvre un nouvel onglet)"
      className="fixed right-4 bottom-4 z-30 flex h-13 w-13 items-center justify-center rounded-full bg-bandhal-whatsapp text-white shadow-[0_14px_30px_-8px_rgba(37,211,102,0.6)] transition-transform duration-200 hover:scale-[1.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="h-6.5 w-6.5" aria-hidden="true" />
    </a>
  );
}
