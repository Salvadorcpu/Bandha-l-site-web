"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogoBandhal } from "@/components/marketing/LogoBandhal";
import { Button } from "@/components/marketing/Button";
import { createClient } from "@/lib/supabase/client";

export default function NewPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);

    if (error) {
      setError("Le lien a expiré ou n'est plus valide. Refaites une demande.");
      return;
    }

    router.push("/realisations");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-bandhal-surface-alt px-4 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <LogoBandhal />
        </div>

        <div className="rounded-2xl border border-bandhal-border bg-bandhal-surface p-8 shadow-[0_16px_36px_-30px_rgba(15,23,42,0.3)]">
          <h1 className="font-display mb-1 text-xl font-bold tracking-tight text-bandhal-text">
            Nouveau mot de passe
          </h1>
          <p className="mb-6 text-sm text-bandhal-muted">Choisissez un nouveau mot de passe.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-bandhal-text">
                Nouveau mot de passe
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-bandhal-border px-3.5 py-2.5 text-sm text-bandhal-text outline-none transition-colors focus:border-bandhal-primary focus:ring-2 focus:ring-bandhal-primary/20"
              />
            </div>
            <div>
              <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-medium text-bandhal-text">
                Confirmer le mot de passe
              </label>
              <input
                id="confirmPassword"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-xl border border-bandhal-border px-3.5 py-2.5 text-sm text-bandhal-text outline-none transition-colors focus:border-bandhal-primary focus:ring-2 focus:ring-bandhal-primary/20"
              />
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <Button type="submit" disabled={loading} className="w-full disabled:pointer-events-none disabled:opacity-50">
              {loading ? "Enregistrement..." : "Enregistrer le mot de passe"}
            </Button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-bandhal-muted">
          <Link href="/login" className="font-semibold text-bandhal-primary hover:text-bandhal-primary-dark">
            Retour à la connexion
          </Link>
        </p>
      </div>
    </div>
  );
}
