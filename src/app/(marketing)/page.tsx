import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/marketing/Button";
import { GradientBlob } from "@/components/marketing/GradientBlob";
import { CtaBand } from "@/components/marketing/CtaBand";
import { domaines, domaineStyles, companyContact } from "@/lib/marketing-data";

export const metadata: Metadata = {
  title: "Accueil",
};

const stats = [
  { label: "Domaines d'activité", value: `${domaines.length}` },
  { label: "Basée à", value: "Bangui, RCA" },
  { label: "Nous contacter", value: "Téléphone & WhatsApp" },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-bandhal-night px-5 py-20 text-white sm:py-24 lg:px-10 lg:py-28">
        <GradientBlob color="primary" className="left-[-120px] top-[-120px] h-[420px] w-[420px] opacity-40" />
        <GradientBlob
          color="accent"
          animation="float-2"
          className="right-[-140px] bottom-[-140px] h-[420px] w-[420px] opacity-30"
        />
        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-3.5 py-1.5 text-xs font-semibold text-white/80">
            Entreprise multiservices — Bangui, RCA
          </span>
          <h1 className="font-display mt-5 mb-5 text-[34px] font-bold tracking-tight sm:text-5xl lg:text-[56px]">
            BTP, informatique, développement web{" "}
            <span className="text-gradient-signature">et commerce</span>, une seule entreprise
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Bandha&apos;L Business accompagne particuliers, entreprises et institutions à Bangui sur des besoins
            variés : travaux de construction, équipement informatique, création de sites web et applications,
            et commerce général.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/contact" variant="primary-on-dark" fullWidthOnMobile>
              Demander un devis <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href={companyContact.phonePrimaryHref} variant="secondary-on-dark" fullWidthOnMobile>
              <Phone className="h-4 w-4" aria-hidden="true" /> {companyContact.phonePrimary}
            </Button>
          </div>
        </div>
      </section>

      <section className="border-b border-bandhal-border px-5 py-8 lg:px-10">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 text-center sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-xl font-bold text-bandhal-text">{stat.value}</div>
              <div className="text-xs text-bandhal-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-16 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-bandhal-info-tint px-3.5 py-1.5 text-xs font-semibold text-bandhal-info-text">
              Nos domaines d&apos;activité
            </span>
            <h2 className="font-display mt-4 mb-3 text-[28px] font-bold tracking-tight text-bandhal-text sm:text-3xl">
              Une entreprise, plusieurs expertises
            </h2>
            <p className="text-base leading-relaxed text-bandhal-muted">
              Que votre besoin soit technique, digital ou commercial, Bandha&apos;L Business peut vous accompagner.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {domaines.map((domaine) => {
              const style = domaineStyles[domaine.id];
              return (
                <Link
                  key={domaine.id}
                  href="/domaines-activite"
                  className="group rounded-2xl border border-bandhal-border bg-bandhal-surface p-6 shadow-[0_16px_36px_-30px_rgba(15,23,42,0.3)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_28px_50px_-28px_rgba(15,23,42,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bandhal-primary focus-visible:ring-offset-2"
                >
                  <span
                    className="mb-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
                    style={{ background: style.bg, color: style.text }}
                  >
                    {domaine.shortLabel}
                  </span>
                  <h3 className="font-display mb-1.5 text-base font-semibold text-bandhal-text">
                    {domaine.label}
                  </h3>
                  <p className="mb-3 text-[13.5px] leading-relaxed text-bandhal-muted">
                    {domaine.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-bandhal-primary">
                    En savoir plus
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-bandhal-border bg-bandhal-surface-alt px-5 py-16 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display mb-3 text-[26px] font-bold tracking-tight text-bandhal-text sm:text-3xl">
            Des projets concrets, à découvrir
          </h2>
          <p className="mx-auto mb-7 max-w-xl text-base leading-relaxed text-bandhal-muted">
            Retrouvez nos réalisations classées par domaine d&apos;activité.
          </p>
          <Button href="/realisations" variant="primary">
            Voir nos réalisations <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </section>

      <CtaBand
        title="Un projet à nous confier ?"
        description="Parlons de votre besoin — BTP, informatique, développement web ou commerce — et voyons comment Bandha'L Business peut vous accompagner."
      />
    </>
  );
}
