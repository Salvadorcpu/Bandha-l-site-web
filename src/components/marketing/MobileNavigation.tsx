"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { LogoBandhal } from "./LogoBandhal";
import { Button } from "./Button";
import { primaryNav } from "@/lib/marketing-data";

type MobileNavigationProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  const pathname = usePathname();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    closeButtonRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
      <button
        type="button"
        aria-label="Fermer le menu"
        onClick={onClose}
        className="absolute inset-0 h-full w-full bg-bandhal-night/70 backdrop-blur-sm"
      />
      <div className="relative flex h-full w-full flex-col overflow-y-auto bg-bandhal-surface">
        <div className="flex h-[72px] items-center justify-between px-5">
          <LogoBandhal tone="dark" />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fermer le menu"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-bandhal-border bg-bandhal-surface-alt text-bandhal-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bandhal-primary focus-visible:ring-offset-2"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex flex-col gap-1 px-5 py-6">
          {primaryNav.map((link) => {
            const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-xl px-4 py-3.5 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bandhal-primary ${
                  isActive
                    ? "bg-bandhal-info-tint text-bandhal-info-text"
                    : "text-bandhal-text hover:bg-bandhal-surface-alt"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto px-5 pb-8">
          <Button href="/contact" variant="primary" fullWidthOnMobile onClick={onClose}>
            Demander un devis
          </Button>
        </div>
      </div>
    </div>
  );
}
