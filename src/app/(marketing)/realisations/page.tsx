import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/PageHero";
import { ProjectsFilter } from "@/components/marketing/ProjectsFilter";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { logout } from "./actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Réalisations",
  description:
    "Découvrez les projets BTP, informatique, développement web et commerce livrés par Bandha'L Business à Bangui.",
};

export default async function RealisationsPage() {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );

  let user = null;
  let marketingProjects = null;

  if (supabaseConfigured) {
    const supabase = await createClient();

    const {
      data: { user: currentUser },
    } = await supabase.auth.getUser();
    user = currentUser;

    const { data } = await supabase.from("realisations").select("*").order("created_at", { ascending: false });
    marketingProjects = data;
  }

  return (
    <>
      <PageHero
        eyebrow="Réalisations"
        title="Des projets concrets, livrés & maintenus"
        description="Filtrez par domaine d'activité. Chaque projet est présenté avec son contexte, la solution apportée et les résultats."
      />

      <section className="px-5 py-12 sm:py-14 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-6xl">
          {user ? (
            <div className="mb-6 flex items-center justify-end gap-4">
              <Link
                href="/realisations/nouveau"
                className="rounded-xl bg-bandhal-primary px-4 py-2 text-sm font-semibold text-white hover:bg-bandhal-primary-dark"
              >
                + Créer une réalisation
              </Link>
              <form action={logout}>
                <button type="submit" className="text-sm text-bandhal-muted underline">
                  Déconnexion
                </button>
              </form>
            </div>
          ) : null}

          <ProjectsFilter projects={marketingProjects ?? []} />
        </div>
      </section>
    </>
  );
}
