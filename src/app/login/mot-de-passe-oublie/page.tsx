"use client";

import { useState } from "react";
import Link from "next/link";
import { LogoBandhal } from "@/components/marketing/LogoBandhal";
import { Button } from "@/components/marketing/Button";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login/nouveau-mot-de-passe`,
    });

    setLoading(false);

    if (error) {
      setError("Une erreur est survenue. Réessayez.");
      return;
    }

    setSent(true);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-bandhal-surface-alt px-4 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <LogoBandhal />
        </div>

        <div className="rounded-2xl border border-bandhal-border bg-bandhal-surface p-8 shadow-[0_16px_36px_-30px_rgba(15,23,42,0.3)]">
          <h1 className="font-display mb-1 text-xl font-bold tracking-tight text-bandhal-text">
            Mot de passe oublié
          </h1>

          {sent ? (
            <p className="text-sm text-bandhal-muted">
              Si un compte existe pour cet email, un lien de réinitialisation vient de vous être envoyé.
            </p>
          ) : (
            <>
              <p className="mb-6 text-sm text-bandhal-muted">
                Indiquez votre email, nous vous enverrons un lien pour choisir un nouveau mot de passe.
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-bandhal-text">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-bandhal-border px-3.5 py-2.5 text-sm text-bandhal-text outline-none transition-colors focus:border-bandhal-primary focus:ring-2 focus:ring-bandhal-primary/20"
                  />
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                <Button type="submit" disabled={loading} className="w-full disabled:pointer-events-none disabled:opacity-50">
                  {loading ? "Envoi..." : "Envoyer le lien"}
                </Button>
              </form>
            </>
          )}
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
