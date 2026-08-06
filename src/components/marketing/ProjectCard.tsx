import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { MarketingProject } from "@/lib/marketing-data";
import { domaineShortLabels, domaineStyles } from "@/lib/marketing-data";
import { StyledPlaceholder } from "./StyledPlaceholder";

export function ProjectVisual({ project, sizes }: { project: MarketingProject; sizes: string }) {
  if (project.image) {
    return (
      <Image
        src={project.image.src}
        alt={project.image.alt}
        fill
        sizes={sizes}
        className="object-cover"
      />
    );
  }
  return <StyledPlaceholder label="// visuel projet" className="h-full w-full rounded-none border-0" />;
}

export function CategoryBadge({ category }: { category: MarketingProject["category"] }) {
  const style = domaineStyles[category];
  return (
    <span
      className="absolute top-2.5 left-2.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
      style={{ background: style.bg, color: style.text }}
    >
      {domaineShortLabels[category]}
    </span>
  );
}

export function ProjectCard({ project }: { project: MarketingProject }) {
  const style = domaineStyles[project.category];

  return (
    <Link
      href={`/realisations/${project.id}`}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-bandhal-border bg-bandhal-surface shadow-[0_16px_36px_-30px_rgba(15,23,42,0.3)] transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-28px_rgba(15,23,42,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bandhal-primary focus-visible:ring-offset-2"
    >
      <div className="relative h-[190px] shrink-0 overflow-hidden">
        <ProjectVisual project={project} sizes="(min-width: 1024px) 360px, 90vw" />
        <CategoryBadge category={project.category} />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display mb-1 line-clamp-2 text-[15px] font-semibold text-bandhal-text">
          {project.title}
        </h3>
        <p className="mb-2.5 line-clamp-2 text-[12.5px] text-bandhal-muted">{project.description}</p>
        <span
          className="mt-auto inline-flex items-center gap-1.5 text-[12.5px] font-semibold"
          style={{ color: style.text }}
        >
          Voir le projet <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export function FeaturedProjectCard({ project }: { project: MarketingProject }) {
  const style = domaineStyles[project.category];

  return (
    <Link
      href={`/realisations/${project.id}`}
      className="grid h-full overflow-hidden rounded-2xl border border-[#D3EAE7] bg-bandhal-surface shadow-[0_22px_48px_-32px_rgba(15,118,110,0.4)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_30px_56px_-28px_rgba(15,118,110,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bandhal-primary focus-visible:ring-offset-2 sm:grid-cols-[0.85fr_1fr] md:col-span-2">
      <div className="relative h-[190px] shrink-0 overflow-hidden sm:h-full">
        <ProjectVisual project={project} sizes="(min-width: 1024px) 480px, 90vw" />
        <CategoryBadge category={project.category} />
        <span className="absolute top-2.5 right-2.5 rounded-full bg-bandhal-primary px-2.5 py-1 text-[11px] font-bold text-white">
          À la une
        </span>
      </div>
      <div className="flex flex-col justify-center p-6">
        <h3 className="font-display mb-3.5 line-clamp-2 text-lg font-bold tracking-tight text-bandhal-text sm:text-xl">
          {project.title}
        </h3>
        <p className="line-clamp-4 text-[13.5px] leading-relaxed text-bandhal-muted">{project.description}</p>
        <span
          className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold"
          style={{ color: style.text }}
        >
          Voir le projet <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
