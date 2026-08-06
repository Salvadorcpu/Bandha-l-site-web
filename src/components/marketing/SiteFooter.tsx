import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Linkedin, Instagram, MessageCircle } from "lucide-react";
import { LogoBandhal } from "./LogoBandhal";
import { companyContact, domaines, primaryNav, tagline } from "@/lib/marketing-data";

const socialLinks = [
  { label: "Facebook (à compléter)", icon: Facebook },
  { label: "LinkedIn (à compléter)", icon: Linkedin },
  { label: "Instagram (à compléter)", icon: Instagram },
];

export function SiteFooter() {
  return (
    <footer className="bg-bandhal-night px-5 pb-7 pt-12 text-slate-400 sm:px-10 sm:pt-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap gap-10 lg:gap-14">
          <div className="min-w-[230px] flex-1 basis-[280px]">
            <LogoBandhal tone="light" className="mb-4" />
            <p className="mb-5 max-w-[34ch] text-sm leading-relaxed text-slate-400">{tagline}</p>
            <div className="flex flex-col gap-2.5 text-sm">
              <a
                href={companyContact.phonePrimaryHref}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-bandhal-info" aria-hidden="true" />
                {companyContact.phonePrimary}
              </a>
              <a
                href={`mailto:${companyContact.email}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-bandhal-info" aria-hidden="true" />
                {companyContact.email}
              </a>
              <span className="flex items-center gap-2.5 text-slate-300">
                <MapPin className="h-4 w-4 shrink-0 text-bandhal-info" aria-hidden="true" />
                {companyContact.addressLine1}, {companyContact.addressLine2}
              </span>
            </div>
          </div>

          <div className="min-w-[130px] flex-none basis-[150px]">
            <div className="mb-4 font-display text-xs font-semibold uppercase tracking-wider text-white">
              Navigation
            </div>
            <ul className="flex flex-col gap-2.5 text-sm">
              {primaryNav.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-slate-400 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-[160px] flex-none basis-[190px]">
            <div className="mb-4 font-display text-xs font-semibold uppercase tracking-wider text-white">
              Domaines d&apos;activité
            </div>
            <ul className="flex flex-col gap-2.5 text-sm">
              {domaines.map((domaine) => (
                <li key={domaine.id}>
                  <Link href="/domaines-activite" className="text-slate-400 hover:text-white">
                    {domaine.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-[175px] flex-none basis-[210px]">
            <div className="mb-4 font-display text-xs font-semibold uppercase tracking-wider text-white">
              Suivez-nous
            </div>
            <div className="mb-4 flex gap-2.5">
              {socialLinks.map(({ label, icon: Icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-9.5 w-9.5 items-center justify-center rounded-[10px] border border-white/10 bg-white/[0.06] text-slate-300 hover:bg-white/[0.12] hover:text-white"
                >
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </a>
              ))}
            </div>
            <a
              href={companyContact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[10px] border border-[rgba(37,211,102,0.3)] bg-[rgba(37,211,102,0.12)] px-3.5 py-2.5 text-sm font-semibold text-[#4ADE80] hover:bg-[rgba(37,211,102,0.2)]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} Bandha&apos;L Business · Bangui, RCA — Tous droits réservés.</span>
          <span className="flex gap-5">
            <a href="#" className="hover:text-slate-300">
              Mentions légales
            </a>
            <a href="#" className="hover:text-slate-300">
              Confidentialité
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
