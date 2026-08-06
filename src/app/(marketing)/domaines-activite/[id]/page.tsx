import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Newspaper } from "lucide-react";
import { CtaBand } from "@/components/marketing/CtaBand";
import { StyledPlaceholder } from "@/components/marketing/StyledPlaceholder";
import { domaineIcons } from "@/components/marketing/domaine-icons";
import { domaines, domaineStyles, type DomaineId } from "@/lib/marketing-data";

type DomainePageProps = {
  params: Promise<{ id: string }>;
};

function findDomaine(id: string) {
  const upper = id.toUpperCase() as DomaineId;
  return domaines.find((d) => d.id === upper);
}

export async function generateStaticParams() {
  return domaines.map((d) => ({ id: d.id.toLowerCase() }));
}

export async function generateMetadata({ params }: DomainePageProps): Promise<Metadata> {
  const { id } = await params;
  const domaine = findDomaine(id);

  if (!domaine) {
    return { title: "Domaine introuvable" };
  }

  return {
    title: domaine.label,
    description: domaine.description,
  };
}

export default async function DomaineDetailPage({ params }: DomainePageProps) {
  const { id } = await params;
  const domaine = findDomaine(id);

  if (!domaine) {
    notFound();
  }

  const style = domaineStyles[domaine.id];
  const Icon = domaineIcons[domaine.id];

  return (
    <>
      <section
        className="relative overflow-hidden border-b border-bandhal-border px-5 py-14 sm:py-16 lg:px-10 lg:py-[60px]"
        style={{ background: style.bg }}
      >
        <div className="relative mx-auto max-w-3xl">
          <Link
            href="/domaines-activite"
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bandhal-primary"
            style={{ color: style.text }}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Tous les domaines d&apos;activité
          </Link>

          <span
            className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/70"
            style={{ color: style.text }}
          >
            <Icon className="h-7 w-7" aria-hidden="true" />
          </span>

          <h1 className="font-display mb-3 text-[28px] font-bold tracking-tight text-bandhal-text sm:text-4xl">
            {domaine.label}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-bandhal-text/80">{domaine.description}</p>
        </div>
      </section>

      <section className="px-5 py-14 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: style.text }} />
            <h2 className="font-display text-lg font-semibold text-bandhal-text">Galerie</h2>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <StyledPlaceholder key={n} label="// photo à venir" className="h-32 sm:h-36" />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-bandhal-border bg-bandhal-surface-alt px-5 py-14 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: style.text }} />
            <h2 className="font-display text-lg font-semibold text-bandhal-text">Publications</h2>
          </div>
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-bandhal-border bg-bandhal-surface px-6 py-14 text-center">
            <span
              className="mb-4 flex h-12 w-12 items-center justify-center rounded-full"
              style={{ background: style.bg, color: style.text }}
            >
              <Newspaper className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="font-display mb-1.5 text-base font-semibold text-bandhal-text">
              Publications bientôt disponibles
            </h3>
            <p className="max-w-sm text-sm leading-relaxed text-bandhal-muted">
              Nous préparons du contenu dédié à ce domaine : actualités, conseils et projets réalisés.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title={`Un projet en ${domaine.shortLabel} ?`}
        description="Parlons de votre besoin et voyons comment Bandha'L Business peut vous accompagner."
        showPhoneCta={false}
      />

      <section className="px-5 py-10 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <Link
            href="/realisations"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-bandhal-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bandhal-primary"
          >
            Voir nos réalisations
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </>
  );
}
