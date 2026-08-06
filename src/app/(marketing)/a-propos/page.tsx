import type { Metadata } from "next";
import { ShieldCheck, Layers, Handshake, Sparkles } from "lucide-react";
import { PageHero } from "@/components/marketing/PageHero";
import { GradientBlob } from "@/components/marketing/GradientBlob";
import { CtaBand } from "@/components/marketing/CtaBand";
import { domaines } from "@/lib/marketing-data";

export const metadata: Metadata = {
  title: "À propos",
  description: "Bandha'L Business, entreprise multiservices basée à Bangui, République Centrafricaine.",
};

const values = [
  {
    icon: Layers,
    title: "Polyvalence",
    description: "Plusieurs expertises réunies dans une seule entreprise, pour simplifier vos démarches.",
    tint: "bg-bandhal-info-tint text-bandhal-info-text",
  },
  {
    icon: ShieldCheck,
    title: "Fiabilité",
    description: "Des engagements tenus, du premier contact jusqu'à la livraison du projet.",
    tint: "bg-bandhal-commerce-tint text-bandhal-commerce-text",
  },
  {
    icon: Handshake,
    title: "Proximité",
    description: "Une équipe basée à Bangui, à l'écoute des besoins réels de ses clients.",
    tint: "bg-bandhal-marketing-tint text-bandhal-marketing-text",
  },
  {
    icon: Sparkles,
    title: "Qualité",
    description: "Un souci du détail appliqué aussi bien à un chantier qu'à une ligne de code.",
    tint: "bg-bandhal-dev-tint text-bandhal-dev-text",
  },
];

export default function AProposPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title="Bandha'L Business"
        description="Une entreprise multiservices basée à Bangui, engagée à accompagner ses clients sur des besoins techniques, digitaux et commerciaux."
        accent="commerce"
      />

      <section className="relative overflow-hidden px-5 py-14 sm:py-16 lg:px-10">
        <GradientBlob color="accent" className="right-[-140px] top-[-100px] h-[320px] w-[320px] opacity-20" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-display mb-3 text-xl font-bold tracking-tight text-bandhal-text sm:text-2xl">
            Notre positionnement
          </h2>
          <p className="mb-4 text-[15px] leading-relaxed text-bandhal-muted">
            Bandha&apos;L Business est une entreprise multiservices basée à Bangui, pensée pour répondre à des
            besoins variés sous un même toit plutôt que de multiplier les prestataires.
          </p>
          <p className="text-[15px] leading-relaxed text-bandhal-muted">
            Concrètement, l&apos;entreprise concentre aujourd&apos;hui son activité autour de{" "}
            {domaines.length} domaines : {domaines.map((d) => d.shortLabel).join(", ")}. Cette diversité
            permet d&apos;accompagner des besoins variés, d&apos;un chantier de construction à une campagne
            digitale, en passant par l&apos;équipement informatique.
          </p>
        </div>
      </section>

      <section className="border-t border-bandhal-border bg-bandhal-surface-alt px-5 py-14 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto mb-10 max-w-xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-bandhal-marketing-tint px-3.5 py-1.5 text-xs font-semibold text-bandhal-marketing-text">
              Nos valeurs
            </span>
            <h2 className="font-display mt-4 text-2xl font-bold tracking-tight text-bandhal-text">
              Ce qui guide notre travail
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-bandhal-border bg-bandhal-surface p-5 shadow-[0_16px_36px_-30px_rgba(15,23,42,0.3)]"
              >
                <span className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl ${value.tint}`}>
                  <value.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display mb-1.5 text-base font-semibold text-bandhal-text">{value.title}</h3>
                <p className="text-[13.5px] leading-relaxed text-bandhal-muted">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Discutons de votre projet"
        description="Contactez-nous pour évoquer vos besoins et voir comment Bandha'L Business peut vous accompagner."
      />
    </>
  );
}
