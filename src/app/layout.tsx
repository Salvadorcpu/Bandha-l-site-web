import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { companyContact, companyName, tagline } from "@/lib/marketing-data";
import "./globals.css";

// TODO: remplacer par le vrai nom de domaine une fois acheté/configuré.
const siteUrl = "https://bandhalbusiness.com";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const defaultTitle = `${companyName} — Multiservices à Bangui`;
const defaultDescription = tagline;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s — ${companyName}`,
  },
  description: defaultDescription,
  keywords: [
    "Bandha'L Business",
    "BTP Bangui",
    "informatique Bangui",
    "vente ordinateurs Centrafrique",
    "développement web Bangui",
    "commerce général RCA",
    "entreprise multiservices Centrafrique",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: companyName,
    title: defaultTitle,
    description: defaultDescription,
  },
  twitter: {
    card: "summary",
    title: defaultTitle,
    description: defaultDescription,
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: companyName,
  description: tagline,
  url: siteUrl,
  telephone: companyContact.phonePrimaryHref.replace("tel:", ""),
  email: companyContact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: companyContact.addressLine1,
    addressLocality: "Bangui",
    addressCountry: "CF",
  },
  areaServed: {
    "@type": "Country",
    name: "République Centrafricaine",
  },
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
