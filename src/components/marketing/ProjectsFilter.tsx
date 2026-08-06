"use client";

import { useMemo, useState } from "react";
import { Hammer } from "lucide-react";
import type { DomaineId, MarketingProject } from "@/lib/marketing-data";
import { domaines } from "@/lib/marketing-data";
import { ProjectCard, FeaturedProjectCard } from "./ProjectCard";

type FilterValue = "TOUS" | DomaineId;

const filters: { value: FilterValue; label: string; dot?: string }[] = [
  { value: "TOUS", label: "Tous" },
  ...domaines.map((d) => ({ value: d.id, label: d.shortLabel })),
];

export function ProjectsFilter({ projects }: { projects: MarketingProject[] }) {
  const [active, setActive] = useState<FilterValue>("TOUS");

  const counts = useMemo(() => {
    const base: Record<FilterValue, number> = {
      TOUS: projects.length,
      BTP: 0,
      INFORMATIQUE: 0,
      DEVELOPPEMENT: 0,
      MARKETING: 0,
      COMMERCE: 0,
      SERVICES: 0,
    };
    for (const project of projects) base[project.category] += 1;
    return base;
  }, [projects]);

  const filteredProjects = useMemo(
    () => (active === "TOUS" ? projects : projects.filter((project) => project.category === active)),
    [projects, active],
  );

  const [featured, ...rest] = filteredProjects;

  if (projects.length === 0) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center rounded-2xl border border-dashed border-bandhal-border bg-bandhal-surface-alt px-6 py-16 text-center">
        <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-bandhal-info-tint text-bandhal-info-text">
          <Hammer className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="font-display mb-2 text-lg font-bold text-bandhal-text">Réalisations bientôt en ligne</h2>
        <p className="text-sm leading-relaxed text-bandhal-muted">
          Nous préparons la présentation de nos premiers projets. Revenez bientôt pour découvrir nos réalisations
          en BTP, informatique, développement web et plus encore.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2.5" role="group" aria-label="Filtrer les réalisations par domaine">
        {filters.map((filter) => {
          const isActive = filter.value === active;
          return (
            <button
              key={filter.value}
              type="button"
              onClick={() => setActive(filter.value)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-1.75 rounded-full border px-4 py-2.25 text-[13.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bandhal-primary ${
                isActive
                  ? "border-bandhal-primary bg-bandhal-primary text-white"
                  : "border-bandhal-border bg-bandhal-surface text-slate-600 hover:border-bandhal-primary/50"
              }`}
            >
              {filter.label}{" "}
              <span className={isActive ? "text-white/75" : "text-slate-400"}>{counts[filter.value]}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featured ? <FeaturedProjectCard project={featured} /> : null}
        {rest.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {filteredProjects.length === 0 ? (
        <p className="mt-9 text-center text-sm text-bandhal-muted">Aucune réalisation dans ce domaine pour le moment.</p>
      ) : null}
    </div>
  );
}
