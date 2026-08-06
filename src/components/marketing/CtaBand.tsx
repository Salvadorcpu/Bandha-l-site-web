import { ArrowRight, Phone } from "lucide-react";
import { Button } from "./Button";
import { GradientBlob } from "./GradientBlob";
import { companyContact } from "@/lib/marketing-data";

type CtaBandProps = {
  title: string;
  description: string;
  showPhoneCta?: boolean;
};

export function CtaBand({ title, description, showPhoneCta = true }: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-bandhal-night px-5 py-16 text-white sm:py-[66px] lg:px-10">
      <GradientBlob
        color="primary"
        className="left-1/2 top-[-260px] h-[520px] w-[520px] -translate-x-1/2 opacity-40"
      />
      <div className="relative mx-auto max-w-2xl text-center">
        <h2 className="font-display mb-3 text-[28px] font-bold tracking-tight sm:text-[34px]">{title}</h2>
        <p className="mb-7 text-[15px] leading-relaxed text-slate-400 sm:text-base">{description}</p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <Button href="/contact" variant="primary-on-dark" fullWidthOnMobile>
            Demander un devis <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          {showPhoneCta ? (
            <Button href={companyContact.phonePrimaryHref} variant="secondary-on-dark" fullWidthOnMobile>
              <Phone className="h-4 w-4" aria-hidden="true" /> {companyContact.phonePrimary}
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
