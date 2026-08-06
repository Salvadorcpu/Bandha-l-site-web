export const companyName = "Bandha'L Business";

export const primaryNav = [
  { label: "Accueil", href: "/" },
  { label: "Domaines d'activité", href: "/domaines-activite" },
  { label: "Réalisations", href: "/realisations" },
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
];

export const tagline =
  "Entreprise multiservices à Bangui : BTP, informatique, développement web et commerce général.";

export const companyContact = {
  phonePrimary: "74 23 49 49",
  phonePrimaryHref: "tel:+23674234949",
  whatsappHref: "https://wa.me/23674234949",
  email: "contact@bandhalbusiness.com",
  addressLine1: "Sica 2, Avenue de France",
  addressLine2: "Bangui, République Centrafricaine",
};

export type DomaineId = "BTP" | "INFORMATIQUE" | "DEVELOPPEMENT" | "MARKETING" | "COMMERCE" | "SERVICES";

export type Domaine = {
  id: DomaineId;
  label: string;
  shortLabel: string;
  shortDescription: string;
  description: string;
};

export const domaines: Domaine[] = [
  {
    id: "BTP",
    label: "BTP — Bâtiment & Travaux Publics",
    shortLabel: "BTP",
    shortDescription: "Construction, rénovation et travaux publics.",
    description:
      "Réalisation de travaux de construction, de rénovation et d'aménagement pour particuliers, entreprises et institutions.",
  },
  {
    id: "INFORMATIQUE",
    label: "Informatique — Vente de matériel",
    shortLabel: "Informatique",
    shortDescription: "Ordinateurs, accessoires et équipements informatiques.",
    description:
      "Vente d'ordinateurs, d'accessoires et de matériel informatique, avec conseil pour équiper particuliers et entreprises.",
  },
  {
    id: "DEVELOPPEMENT",
    label: "Développement Web & Applications",
    shortLabel: "Développement web",
    shortDescription: "Sites web, applications et présence en ligne.",
    description:
      "Conception de sites web et d'applications sur mesure pour accompagner la présence en ligne et la digitalisation des activités.",
  },
  {
    id: "MARKETING",
    label: "Marketing digital",
    shortLabel: "Marketing digital",
    shortDescription: "Réseaux sociaux, publicité en ligne et visibilité digitale.",
    description:
      "Gestion des réseaux sociaux, campagnes publicitaires en ligne et stratégies de visibilité digitale pour développer la présence de nos clients sur internet.",
  },
  {
    id: "COMMERCE",
    label: "Commerce général",
    shortLabel: "Commerce",
    shortDescription: "Import, vente et distribution de produits variés.",
    description:
      "Activités commerciales générales : approvisionnement, vente et distribution de produits pour différents secteurs.",
  },
  {
    id: "SERVICES",
    label: "Prestations de services",
    shortLabel: "Services",
    shortDescription: "Services divers pour particuliers et entreprises.",
    description:
      "Prestations de services diverses adaptées aux besoins des particuliers, entreprises et institutions.",
  },
];

export const domaineLabels: Record<DomaineId, string> = Object.fromEntries(
  domaines.map((d) => [d.id, d.label])
) as Record<DomaineId, string>;

export const domaineShortLabels: Record<DomaineId, string> = Object.fromEntries(
  domaines.map((d) => [d.id, d.shortLabel])
) as Record<DomaineId, string>;

export const domaineStyles: Record<DomaineId, { bg: string; text: string }> = {
  BTP: { bg: "#FCEEE5", text: "#9A3412" },
  INFORMATIQUE: { bg: "#E3F4F2", text: "#0F766E" },
  DEVELOPPEMENT: { bg: "#FCE7EE", text: "#9F1239" },
  MARKETING: { bg: "#FEF9E7", text: "#A16207" },
  COMMERCE: { bg: "#F0F7E4", text: "#3F6212" },
  SERVICES: { bg: "#F5F2EF", text: "#57534E" },
};

export type MarketingProject = {
  id: string;
  title: string;
  category: DomaineId;
  description: string;
  context: string;
  solution: string;
  result: string;
  featured: boolean;
  image: { src: string; alt: string } | null;
  created_at?: string;
};
