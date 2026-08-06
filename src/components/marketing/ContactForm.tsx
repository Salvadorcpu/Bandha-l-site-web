"use client";

import { useActionState, useState } from "react";
import { Loader2, Send } from "lucide-react";
import { sendContactMessage } from "@/lib/contact-actions";
import { initialContactFormState } from "@/lib/contact-form-types";

type ProjectTypeValue = "BTP" | "INFORMATIQUE" | "DEVELOPPEMENT" | "MARKETING" | "COMMERCE" | "SERVICES" | "AUTRE";

const projectTypeOptions: { value: ProjectTypeValue; label: string }[] = [
  { value: "BTP", label: "BTP" },
  { value: "INFORMATIQUE", label: "Informatique" },
  { value: "DEVELOPPEMENT", label: "Développement web" },
  { value: "MARKETING", label: "Marketing digital" },
  { value: "COMMERCE", label: "Commerce" },
  { value: "SERVICES", label: "Services" },
  { value: "AUTRE", label: "Autre" },
];

const inputClass =
  "w-full rounded-xl border border-bandhal-border bg-bandhal-surface px-4 py-3 text-sm text-bandhal-text placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bandhal-primary";

const emptyFormValues = {
  fullName: "",
  organization: "",
  phone: "",
  email: "",
  projectTypeOther: "",
  description: "",
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 text-xs text-red-600" role="alert">
      {message}
    </p>
  );
}

export function ContactForm() {
  const [projectType, setProjectType] = useState<ProjectTypeValue>("BTP");
  const [values, setValues] = useState(emptyFormValues);
  const [renderedAt] = useState(() => Date.now());
  const [state, formAction, isPending] = useActionState(sendContactMessage, initialContactFormState);
  const [handledState, setHandledState] = useState(state);
  const isOtherType = projectType === "AUTRE";

  if (state !== handledState) {
    setHandledState(state);
    if (state.status === "success") {
      setProjectType("BTP");
      setValues(emptyFormValues);
    }
  }

  const setField = (field: keyof typeof values) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
  };

  return (
    <form
      action={formAction}
      className="rounded-2xl border border-bandhal-border bg-bandhal-surface p-6 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.3)] sm:p-8"
      noValidate
    >
      <input type="hidden" name="formStartedAt" value={renderedAt} />
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="company_website">Site web</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset className="mb-5">
        <legend className="mb-2.5 block text-sm font-medium text-bandhal-text">Type de besoin</legend>
        <div className="flex flex-wrap gap-2">
          {projectTypeOptions.map((option) => {
            const isActive = option.value === projectType;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setProjectType(option.value)}
                aria-pressed={isActive}
                className={`rounded-full border px-4 py-2 text-[13.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bandhal-primary ${
                  isActive
                    ? "border-bandhal-primary bg-bandhal-info-tint text-bandhal-info-text"
                    : "border-bandhal-border text-slate-600 hover:border-bandhal-primary/50"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <input type="hidden" name="projectType" value={projectType} />
        <FieldError message={state.fieldErrors?.projectType} />
      </fieldset>

      {isOtherType ? (
        <div className="mb-5">
          <label htmlFor="projectTypeOther" className="mb-1.5 block text-sm font-medium text-bandhal-text">
            Précisez votre besoin
          </label>
          <input
            id="projectTypeOther"
            name="projectTypeOther"
            type="text"
            required
            placeholder="Ex. conseil, formation, sous-traitance..."
            className={inputClass}
            value={values.projectTypeOther}
            onChange={setField("projectTypeOther")}
          />
        </div>
      ) : null}

      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-bandhal-text">
            Nom complet
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            className={inputClass}
            value={values.fullName}
            onChange={setField("fullName")}
          />
          <FieldError message={state.fieldErrors?.fullName} />
        </div>
        <div>
          <label htmlFor="organization" className="mb-1.5 block text-sm font-medium text-bandhal-text">
            Organisation
          </label>
          <input
            id="organization"
            name="organization"
            type="text"
            autoComplete="organization"
            className={inputClass}
            value={values.organization}
            onChange={setField("organization")}
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-bandhal-text">
            Téléphone <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className={inputClass}
            value={values.phone}
            onChange={setField("phone")}
          />
          <FieldError message={state.fieldErrors?.phone} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-bandhal-text">
            Email <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            value={values.email}
            onChange={setField("email")}
          />
          <FieldError message={state.fieldErrors?.email} />
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-bandhal-text">
          Description du besoin <span className="text-red-600" aria-hidden="true">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          required
          className={`${inputClass} resize-y`}
          value={values.description}
          onChange={setField("description")}
        />
        <FieldError message={state.fieldErrors?.description} />
      </div>

      <p className="mb-4 text-xs text-bandhal-muted">
        <span className="text-red-600" aria-hidden="true">*</span> Champs obligatoires
      </p>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-bandhal-primary px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_26px_-10px_rgba(15,118,110,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-bandhal-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bandhal-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-70 sm:w-auto"
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Envoi en cours...
          </>
        ) : (
          <>
            Envoyer ma demande <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>

      <p
        role="status"
        className={`mt-3 text-[13px] ${
          state.status === "error" ? "text-red-600" : state.status === "success" ? "text-emerald-600" : "text-bandhal-muted"
        }`}
      >
        {state.message || "Vos informations sont utilisées uniquement pour traiter votre demande."}
      </p>
    </form>
  );
}
