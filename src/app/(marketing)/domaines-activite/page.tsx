import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/marketing/PageHero";
import { CtaBand } from "@/components/marketing/CtaBand";
import { domaineIcons } from "@/components/marketing/domaine-icons";
import { domaines, domaineStyles } from "@/lib/marketing-data";

export const metadata: Metadata = {
  title: "Domaines d'activité",
  description:
    "BTP, vente de matériel informatique, développement web et applications, marketing digital, commerce général et prestations de services : les domaines d'activité de Bandha'L Business.",
};

export default function DomainesActivitePage() {
  return (
    <>
      <PageHero
        eyebrow="Domaines d'activité"
        title="Une entreprise multiservices"
        description="Bandha'L Business intervient sur plusieurs domaines pour répondre aux besoins techniques, digitaux et commerciaux de ses clients à Bangui."
        accent="dev"
      />

      <section className="px-5 py-14 sm:py-16 lg:px-10">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2">
          {domaines.map((domaine) => {
            const style = domaineStyles[domaine.id];
            const Icon = domaineIcons[domaine.id];
            return (
              <Link
                key={domaine.id}
                href={`/domaines-activite/${domaine.id.toLowerCase()}`}
                className="group relative overflow-hidden rounded-2xl border border-bandhal-border bg-bandhal-surface p-6 shadow-[0_16px_36px_-30px_rgba(15,23,42,0.3)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_28px_50px_-28px_rgba(15,23,42,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bandhal-primary focus-visible:ring-offset-2 sm:p-7"
              >
                <span
                  className="absolute inset-y-0 left-0 w-1.5"
                  style={{ background: style.text }}
                  aria-hidden="true"
                />
                <span
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ background: style.bg, color: style.text }}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="font-display mb-2 text-xl font-bold tracking-tight text-bandhal-text">
                  {domaine.label}
                </h2>
                <p className="mb-4 max-w-md text-[14.5px] leading-relaxed text-bandhal-muted">
                  {domaine.description}
                </p>
                <span
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold"
                  style={{ color: style.text }}
                >
                  Découvrir ce domaine
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <CtaBand
        title="Un besoin qui touche plusieurs domaines ?"
        description="Nous pouvons combiner nos expertises pour répondre à des projets qui touchent le BTP, l'informatique, le web ou le commerce."
      />
    </>
  );
}
