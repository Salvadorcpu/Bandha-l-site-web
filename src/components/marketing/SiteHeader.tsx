"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { LogoBandhal } from "./LogoBandhal";
import { Button } from "./Button";
import { MobileNavigation } from "./MobileNavigation";
import { primaryNav } from "@/lib/marketing-data";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headerClass = isHome
    ? `bg-bandhal-night border-white/10 ${scrolled ? "shadow-[0_10px_30px_-15px_rgba(0,0,0,0.6)] backdrop-blur" : ""}`
    : `bg-bandhal-surface/95 backdrop-blur border-bandhal-border ${scrolled ? "shadow-[0_10px_30px_-20px_rgba(15,23,42,0.35)]" : ""}`;

  const textTone = isHome ? "light" : "dark";

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-300 ${headerClass}`}
      >
        <div className="mx-auto flex h-[72px] max-w-6xl items-center gap-8 px-5 lg:px-10">
          <Link href="/" className="shrink-0" aria-label="Bandha'L Business — Accueil">
            <LogoBandhal tone={textTone === "light" ? "light" : "dark"} />
          </Link>

          <nav className="ml-1 hidden items-center gap-6 text-sm font-medium lg:flex">
            {primaryNav.map((link) => {
              const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              const activeColor =
                textTone === "light"
                  ? isActive
                    ? "text-white"
                    : "text-white/70 hover:text-white"
                  : isActive
                    ? "text-bandhal-info-text"
                    : "text-bandhal-muted hover:text-bandhal-text";
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bandhal-primary focus-visible:ring-offset-2 ${activeColor}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto hidden lg:block">
            <Button href="/contact" variant="primary" className="!px-4 !py-2.5 !text-[13.5px]">
              Demander un devis
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Ouvrir le menu de navigation"
            aria-expanded={mobileOpen}
            className={`ml-auto flex h-11 w-11 items-center justify-center rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bandhal-primary focus-visible:ring-offset-2 lg:hidden ${
              textTone === "light"
                ? "border-white/15 bg-white/[0.08] text-white"
                : "border-bandhal-border bg-bandhal-surface-alt text-bandhal-text"
            }`}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
