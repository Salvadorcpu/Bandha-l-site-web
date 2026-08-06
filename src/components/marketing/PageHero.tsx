import type { ReactNode } from "react";
import { GradientBlob } from "./GradientBlob";

type Accent = "primary" | "accent" | "dev" | "marketing" | "commerce" | "services";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  accent?: Accent;
  children?: ReactNode;
};

const accentClasses: Record<Accent, string> = {
  primary: "bg-bandhal-info-tint text-bandhal-info-text",
  accent: "bg-bandhal-btp-tint text-bandhal-btp-text",
  dev: "bg-bandhal-dev-tint text-bandhal-dev-text",
  marketing: "bg-bandhal-marketing-tint text-bandhal-marketing-text",
  commerce: "bg-bandhal-commerce-tint text-bandhal-commerce-text",
  services: "bg-bandhal-services-tint text-bandhal-services-text",
};

export function PageHero({ eyebrow, title, description, accent = "primary", children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-bandhal-border bg-bandhal-surface-alt px-5 py-14 sm:py-16 lg:px-10 lg:py-[60px]">
      <GradientBlob
        color={accent}
        className="left-1/2 top-[-160px] h-[320px] w-[520px] -translate-x-1/2 opacity-20"
      />
      <div className="relative mx-auto max-w-3xl text-center">
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${accentClasses[accent]}`}>
          {eyebrow}
        </span>
        <h1 className="font-display mt-4 mb-3 text-[32px] font-bold tracking-tight text-bandhal-text sm:text-4xl lg:text-[40px]">
          {title}
        </h1>
        <p className="text-base leading-relaxed text-bandhal-muted sm:text-[16px]">{description}</p>
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </section>
  );
}
