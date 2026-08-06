"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // enlève les accents
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function createRealisation(formData: FormData) {
  const supabase = await createClient();

  const title = formData.get("title") as string;
  const category = formData.get("category") as string;
  const description = formData.get("description") as string;
  const context = formData.get("context") as string;
  const solution = formData.get("solution") as string;
  const result = formData.get("result") as string;
  const featured = formData.get("featured") === "on";
  const image_src = formData.get("image_src") as string;
  const image_alt = formData.get("image_alt") as string;

  const id = slugify(title);

  const { error } = await supabase.from("realisations").insert({
    id,
    title,
    category,
    description,
    context,
    solution,
    result,
    featured,
    image: image_src ? { src: image_src, alt: image_alt } : null,
  });

  if (error) {
    throw new Error("Erreur lors de la création : " + error.message);
  }

  revalidatePath("/realisations");
  redirect("/realisations");
}

export async function updateRealisation(id: string, formData: FormData) {
  const supabase = await createClient();

  const title = formData.get("title") as string;
  const category = formData.get("category") as string;
  const description = formData.get("description") as string;
  const context = formData.get("context") as string;
  const solution = formData.get("solution") as string;
  const result = formData.get("result") as string;
  const featured = formData.get("featured") === "on";
  const image_src = formData.get("image_src") as string;
  const image_alt = formData.get("image_alt") as string;

  const { error } = await supabase
    .from("realisations")
    .update({
      title,
      category,
      description,
      context,
      solution,
      result,
      featured,
      image: image_src ? { src: image_src, alt: image_alt } : null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    throw new Error("Erreur lors de la modification : " + error.message);
  }

  revalidatePath("/realisations");
  revalidatePath(`/realisations/${id}`);
  redirect(`/realisations/${id}`);
}

export async function deleteRealisation(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("realisations").delete().eq("id", id);

  if (error) {
    throw new Error("Erreur lors de la suppression : " + error.message);
  }

  revalidatePath("/realisations");
  redirect("/realisations");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/realisations");
  redirect("/login");
}
