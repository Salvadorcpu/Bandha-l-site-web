"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogoBandhal } from "@/components/marketing/LogoBandhal";
import { Button } from "@/components/marketing/Button";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);

    if (error) {
      setError("Email ou mot de passe incorrect.");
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
            Connexion
          </h1>
          <p className="mb-6 text-sm text-bandhal-muted">
            Accédez à l&apos;espace de gestion des réalisations.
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
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium text-bandhal-text">
                  Mot de passe
                </label>
                <Link
                  href="/login/mot-de-passe-oublie"
                  className="text-xs font-semibold text-bandhal-primary hover:text-bandhal-primary-dark"
                >
                  Mot de passe oublié ?
                </Link>
              </div>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-bandhal-border px-3.5 py-2.5 text-sm text-bandhal-text outline-none transition-colors focus:border-bandhal-primary focus:ring-2 focus:ring-bandhal-primary/20"
              />
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <Button type="submit" disabled={loading} className="w-full disabled:pointer-events-none disabled:opacity-50">
              {loading ? "Connexion..." : "Se connecter"}
            </Button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-bandhal-muted">
          <Link href="/realisations" className="font-semibold text-bandhal-primary hover:text-bandhal-primary-dark">
            Retour au site
          </Link>
        </p>
      </div>
    </div>
  );
}
