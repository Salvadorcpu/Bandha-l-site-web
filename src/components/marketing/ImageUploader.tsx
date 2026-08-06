"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

interface ImageUploaderProps {
  defaultSrc?: string;
  defaultAlt?: string;
}

export default function ImageUploader({ defaultSrc = "", defaultAlt = "" }: ImageUploaderProps) {
  const [imageSrc, setImageSrc] = useState(defaultSrc);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    const supabase = createClient();
    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from("realisations-images")
      .upload(fileName, file);

    if (uploadError) {
      setError("Erreur lors de l'upload : " + uploadError.message);
      setUploading(false);
      return;
    }

    const { data } = supabase.storage.from("realisations-images").getPublicUrl(fileName);

    setImageSrc(data.publicUrl);
    setUploading(false);
  }

  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-bandhal-text">Image</label>

      {imageSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageSrc}
          alt="Aperçu"
          className="mb-3 h-40 w-full rounded-xl border border-bandhal-border object-cover"
        />
      )}

      <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-bandhal-border bg-bandhal-surface px-3.5 py-2.5 text-sm font-semibold text-bandhal-text transition-colors hover:border-bandhal-primary hover:text-bandhal-primary-dark">
        {uploading ? "Upload en cours..." : imageSrc ? "Changer l'image" : "Choisir une image"}
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          disabled={uploading}
          className="hidden"
        />
      </label>

      {error && <p className="mt-1.5 text-sm text-red-600">{error}</p>}

      <input type="hidden" name="image_src" value={imageSrc} readOnly />
      <div className="mt-3">
        <label className="mb-1.5 block text-sm font-medium text-bandhal-text">Texte alternatif (alt)</label>
        <input
          type="text"
          name="image_alt"
          defaultValue={defaultAlt}
          className="w-full rounded-xl border border-bandhal-border px-3.5 py-2.5 text-sm text-bandhal-text outline-none transition-colors focus:border-bandhal-primary focus:ring-2 focus:ring-bandhal-primary/20"
          placeholder="Description de l'image pour l'accessibilité"
        />
      </div>
    </div>
  );
}
