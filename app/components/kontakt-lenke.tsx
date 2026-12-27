"use client";

import Link from "next/link";

/**
 * Menylenke til Kontakt-seksjonen på forsiden. Er vi allerede på forsiden,
 * scroller vi selv, fordi Next ikke scroller på nytt når adressen alt er /#kontakt.
 */
export default function KontaktLenke() {
  return (
    <Link
      href="/#kontakt"
      onNavigate={(e) => {
        const seksjon = document.getElementById("kontakt");
        if (!seksjon) return; // annen side: la Next navigere som vanlig

        e.preventDefault();
        const roligBevegelse = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        seksjon.scrollIntoView({ behavior: roligBevegelse ? "auto" : "smooth" });
        window.history.replaceState(null, "", "/#kontakt");
      }}
      className="py-1 border-b-2 border-transparent text-sm font-medium whitespace-nowrap text-ink dark:text-ink-dark hover:text-terracotta-text dark:hover:text-terracotta-dark transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-terracotta focus-visible:outline-offset-2"
    >
      Kontakt
    </Link>
  );
}
