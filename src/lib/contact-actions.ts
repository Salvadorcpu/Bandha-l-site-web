"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { z } from "zod";
import { companyContact } from "@/lib/marketing-data";
import type { ContactFormState } from "@/lib/contact-form-types";

const MIN_FILL_TIME_MS = 3000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_SUBMISSIONS = 3;
const RATE_LIMIT_MAX_TRACKED_IPS = 5000;

const submissionsByIp = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();

  if (submissionsByIp.size > RATE_LIMIT_MAX_TRACKED_IPS) {
    submissionsByIp.clear();
  }

  const recentSubmissions = (submissionsByIp.get(ip) ?? []).filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS);
  recentSubmissions.push(now);
  submissionsByIp.set(ip, recentSubmissions);

  return recentSubmissions.length > RATE_LIMIT_MAX_SUBMISSIONS;
}

const successState: ContactFormState = {
  status: "success",
  message: "Votre demande a bien été envoyée. Nous revenons vers vous rapidement.",
};

const projectTypeValues = ["BTP", "INFORMATIQUE", "DEVELOPPEMENT", "MARKETING", "COMMERCE", "SERVICES", "AUTRE"] as const;

const projectTypeLabels: Record<(typeof projectTypeValues)[number], string> = {
  BTP: "BTP",
  INFORMATIQUE: "Informatique",
  DEVELOPPEMENT: "Développement web & applications",
  MARKETING: "Marketing digital",
  COMMERCE: "Commerce",
  SERVICES: "Prestations de services",
  AUTRE: "Autre",
};

const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Indiquez votre nom complet."),
  organization: z.string().trim().optional(),
  phone: z.string().trim().min(6, "Indiquez un numéro de téléphone valide."),
  email: z.string().trim().email("Indiquez une adresse email valide."),
  projectType: z.enum(projectTypeValues, { message: "Sélectionnez un type de besoin." }),
  projectTypeOther: z.string().trim().optional(),
  description: z.string().trim().min(10, "Décrivez votre besoin en quelques mots."),
});

export async function sendContactMessage(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Honeypot : ce champ est invisible pour un humain ; un bot qui le remplit se voit
  // renvoyer un faux succès sans qu'aucun email ne soit envoyé.
  if (formData.get("company_website")) {
    return successState;
  }

  const startedAt = Number(formData.get("formStartedAt"));
  if (Number.isFinite(startedAt) && Date.now() - startedAt < MIN_FILL_TIME_MS) {
    return successState;
  }

  const headersList = await headers();
  const ip = headersList.get("x-forwarded-for")?.split(",")[0]?.trim() || headersList.get("x-real-ip") || "unknown";

  if (isRateLimited(ip)) {
    return {
      status: "error",
      message: "Trop de demandes envoyées récemment. Réessayez dans quelques minutes ou contactez-nous par WhatsApp.",
    };
  }

  const parsed = contactSchema.safeParse({
    fullName: formData.get("fullName"),
    organization: formData.get("organization") ?? "",
    phone: formData.get("phone"),
    email: formData.get("email"),
    projectType: formData.get("projectType"),
    projectTypeOther: formData.get("projectTypeOther") ?? "",
    description: formData.get("description"),
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      status: "error",
      message: "Merci de corriger les champs indiqués avant d'envoyer votre demande.",
      fieldErrors,
    };
  }

  const data = parsed.data;
  const projectTypeLabel =
    data.projectType === "AUTRE" && data.projectTypeOther ? data.projectTypeOther : projectTypeLabels[data.projectType];

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Variable d'environnement RESEND_API_KEY manquante.");
    return {
      status: "error",
      message: "L'envoi est momentanément indisponible. Contactez-nous par téléphone ou WhatsApp.",
    };
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      // TODO: remplacer par une adresse d'un domaine vérifié dans Resend.
      from: "Bandha'L Business <contact@bandhalbusiness.com>",
      to: companyContact.email,
      replyTo: data.email,
      subject: `Nouvelle demande — ${projectTypeLabel}`,
      text: [
        `Nom complet : ${data.fullName}`,
        `Organisation : ${data.organization || "—"}`,
        `Téléphone : ${data.phone}`,
        `Email : ${data.email}`,
        `Type de besoin : ${projectTypeLabel}`,
        "",
        "Description du besoin :",
        data.description,
      ].join("\n"),
    });

    if (error) {
      console.error("Erreur Resend :", error);
      return {
        status: "error",
        message: "L'envoi a échoué. Réessayez ou contactez-nous par téléphone/WhatsApp.",
      };
    }
  } catch (error) {
    console.error("Erreur lors de l'envoi de l'email :", error);
    return {
      status: "error",
      message: "L'envoi a échoué. Réessayez ou contactez-nous par téléphone/WhatsApp.",
    };
  }

  return successState;
}
