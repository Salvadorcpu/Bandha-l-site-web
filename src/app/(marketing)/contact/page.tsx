import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/marketing/PageHero";
import { ContactForm } from "@/components/marketing/ContactForm";
import { LocationPlaceholder } from "@/components/marketing/LocationPlaceholder";
import { companyContact } from "@/lib/marketing-data";

export const metadata: Metadata = {
  title: "Contact & Devis",
  description:
    "Contactez Bandha'L Business à Bangui pour votre projet BTP, informatique, développement web ou commerce, et demandez un devis clair et sans engagement.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Un projet en tête ? Parlons-en."
        description="Décrivez votre besoin, nous revenons vers vous avec un devis clair et sans engagement."
        accent="marketing"
      />

      <section className="px-5 py-16 sm:py-18 lg:px-10 lg:py-[74px]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1fr] lg:gap-12">
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl border border-bandhal-border bg-bandhal-surface p-5">
              <h2 className="font-display mb-4 text-base font-semibold text-bandhal-text">Nos coordonnées</h2>
              <div className="flex flex-col gap-3.5 text-sm">
                <a
                  href={companyContact.phonePrimaryHref}
                  className="flex items-center gap-3 rounded-xl text-slate-700 hover:text-bandhal-primary-dark"
                >
                  <span className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] bg-bandhal-info-tint text-bandhal-primary">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {companyContact.phonePrimary}
                </a>
                <a
                  href={`mailto:${companyContact.email}`}
                  className="flex items-center gap-3 rounded-xl text-slate-700 hover:text-bandhal-dev-text"
                >
                  <span className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] bg-bandhal-dev-tint text-bandhal-dev-text">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {companyContact.email}
                </a>
                <span className="flex items-center gap-3 text-slate-700">
                  <span className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] bg-bandhal-marketing-tint text-bandhal-marketing-text">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {companyContact.addressLine1}, {companyContact.addressLine2}
                </span>
              </div>
            </div>

            <a
              href={companyContact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-[rgba(37,211,102,0.3)] bg-[rgba(37,211,102,0.08)] p-5 text-[#128C5B] transition-colors hover:bg-[rgba(37,211,102,0.14)]"
            >
              <span className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] bg-bandhal-whatsapp text-white">
                <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold">Discuter sur WhatsApp</span>
                <span className="block text-[12.5px] text-[#128C5B]/80">Réponse rapide aux heures ouvrées</span>
              </span>
            </a>

            <LocationPlaceholder />
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
