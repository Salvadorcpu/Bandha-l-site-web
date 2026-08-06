import { createClient } from "@/lib/supabase/server";
import { updateRealisation } from "../../actions";
import { PageHero } from "@/components/marketing/PageHero";
import { Button } from "@/components/marketing/Button";
import RichTextEditor from "@/components/marketing/RichTextEditor";
import ImageUploader from "@/components/marketing/ImageUploader";
import { domaines } from "@/lib/marketing-data";
import { notFound } from "next/navigation";

const inputClasses =
  "w-full rounded-xl border border-bandhal-border px-3.5 py-2.5 text-sm text-bandhal-text outline-none transition-colors focus:border-bandhal-primary focus:ring-2 focus:ring-bandhal-primary/20";
const labelClasses = "mb-1.5 block text-sm font-medium text-bandhal-text";

export default async function ModifierRealisationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: realisation } = await supabase
    .from("realisations")
    .select("*")
    .eq("id", id)
    .single();

  if (!realisation) {
    notFound();
  }

  const updateWithId = updateRealisation.bind(null, id);

  return (
    <>
      <PageHero
        eyebrow="Réalisations"
        title="Modifier la réalisation"
        description="Mettez à jour le contenu de ce projet."
      />

      <section className="px-5 py-12 sm:py-14 lg:px-10">
        <div className="mx-auto max-w-3xl rounded-2xl border border-bandhal-border bg-bandhal-surface p-6 shadow-[0_16px_36px_-30px_rgba(15,23,42,0.3)] sm:p-8">
          <form action={updateWithId} className="space-y-6">
            <div>
              <label className={labelClasses}>Titre</label>
              <input
                type="text"
                name="title"
                required
                defaultValue={realisation.title}
                className={inputClasses}
              />
            </div>

            <div>
              <label className={labelClasses}>Domaine d&apos;activité</label>
              <select name="category" required defaultValue={realisation.category} className={inputClasses}>
                {domaines.map((domaine) => (
                  <option key={domaine.id} value={domaine.id}>
                    {domaine.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClasses}>Description courte</label>
              <textarea
                name="description"
                required
                rows={3}
                defaultValue={realisation.description}
                className={inputClasses}
              />
            </div>

            <div>
              <label className={labelClasses}>Contexte</label>
              <RichTextEditor name="context" defaultValue={realisation.context ?? ""} />
            </div>

            <div>
              <label className={labelClasses}>Solution</label>
              <RichTextEditor name="solution" defaultValue={realisation.solution ?? ""} />
            </div>

            <div>
              <label className={labelClasses}>Résultat</label>
              <RichTextEditor name="result" defaultValue={realisation.result ?? ""} />
            </div>

            <ImageUploader
              defaultSrc={realisation.image?.src ?? ""}
              defaultAlt={realisation.image?.alt ?? ""}
            />

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit">Enregistrer les modifications</Button>
              <Button href={`/realisations/${id}`} variant="secondary">
                Annuler
              </Button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
