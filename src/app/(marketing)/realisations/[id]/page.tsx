import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CategoryBadge, ProjectVisual } from "@/components/marketing/ProjectCard";
import { CtaBand } from "@/components/marketing/CtaBand";
import { ExpandableRichText } from "@/components/marketing/ExpandableRichText";
import { domaineLabels, domaineStyles } from "@/lib/marketing-data";
import { createClient } from "@/lib/supabase/server";
import { deleteRealisation } from "../actions";

export const dynamic = "force-dynamic";

type ProjectPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createClient();
  const { data: project } = await supabase.from("realisations").select("*").eq("id", id).single();

  if (!project) {
    return { title: "Projet introuvable" };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: project } = await supabase.from("realisations").select("*").eq("id", id).single();

  if (!project) {
    notFound();
  }

  const style = domaineStyles[project.category as keyof typeof domaineStyles];
  const deleteWithId = deleteRealisation.bind(null, id);

  return (
    <>
      <section className="border-b border-bandhal-border bg-bandhal-surface-alt px-5 py-12 sm:py-14 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 flex items-center justify-between">
            <Link
              href="/realisations"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-bandhal-muted transition-colors hover:text-bandhal-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bandhal-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Toutes les réalisations
            </Link>

            {user ? (
              <div className="flex items-center gap-3">
                <Link
                  href={`/realisations/${id}/modifier`}
                  className="rounded-lg bg-bandhal-primary px-4 py-1.5 text-xs font-semibold text-white hover:bg-bandhal-primary-dark"
                >
                  Modifier
                </Link>
                <form action={deleteWithId}>
                  <button
                    type="submit"
                    className="rounded-lg border border-red-600 px-4 py-1.5 text-xs font-semibold text-red-600"
                  >
                    Supprimer
                  </button>
                </form>
              </div>
            ) : null}
          </div>

          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
            style={{ background: style.bg, color: style.text }}
          >
            {domaineLabels[project.category as keyof typeof domaineLabels]}
          </span>
          <h1 className="font-display mt-4 mb-3 text-[28px] font-bold tracking-tight text-bandhal-text sm:text-4xl">
            {project.title}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-bandhal-muted">{project.description}</p>
        </div>
      </section>

      <section className="px-5 py-10 sm:py-12 lg:px-10">
        <div className="relative mx-auto h-[240px] max-w-4xl overflow-hidden rounded-2xl border border-bandhal-border sm:h-[360px] lg:h-[440px]">
          <ProjectVisual project={project} sizes="(min-width: 1024px) 900px, 90vw" />
          <div className="absolute top-3.5 left-3.5">
            <CategoryBadge category={project.category} />
          </div>
        </div>
      </section>

      <section className="px-5 py-6 sm:py-8 lg:px-10">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-bandhal-border bg-bandhal-surface p-6">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-bandhal-info-text uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-bandhal-info" />
              Contexte
            </div>
            <ExpandableRichText html={project.context ?? ""} />
          </div>
          <div className="rounded-2xl border border-bandhal-border bg-bandhal-surface p-6">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-bandhal-dev-text uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-bandhal-dev" />
              Solution
            </div>
            <ExpandableRichText html={project.solution ?? ""} />
          </div>
          <div className="rounded-2xl border border-bandhal-border bg-bandhal-surface p-6">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-bandhal-btp-text uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-bandhal-btp" />
              Résultat
            </div>
            <ExpandableRichText html={project.result ?? ""} />
          </div>
        </div>
      </section>

      <section className="px-5 py-10 sm:py-12 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/realisations"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-bandhal-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bandhal-primary"
          >
            Voir les autres réalisations
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>

      <CtaBand
        title="Un projet similaire en tête ?"
        description="Parlons de votre besoin et voyons comment Bandha'L Business peut vous accompagner, de l'étude à la réalisation."
      />
    </>
  );
}
