"use client";

import Image from "next/image";
import { useState } from "react";

interface BildeGalleriProps {
  bilder: string[];
  tittel: string;
}

const pilClasses =
  "shrink-0 w-9 h-9 flex items-center justify-center rounded-full border border-ink/15 dark:border-ink-dark/20 bg-white dark:bg-black/30 text-ink dark:text-ink-dark hover:border-terracotta-text/60 dark:hover:border-terracotta-dark/60 hover:text-terracotta-text dark:hover:text-terracotta-dark transition-colors duration-200 text-lg focus-visible:outline-2 focus-visible:outline-terracotta focus-visible:outline-offset-2";

export default function BildeGalleri({ bilder, tittel }: BildeGalleriProps) {
  const [aktiv, setAktiv] = useState(0);

  const forrige = () => setAktiv((prev) => (prev - 1 + bilder.length) % bilder.length);
  const neste = () => setAktiv((prev) => (prev + 1) % bilder.length);

  return (
    <div className="self-start">
      {/* Fast ramme, så siden ikke hopper når man blar */}
      <div className="p-4 rounded-xl bg-stone dark:bg-stone-dark">
        <div className="relative aspect-4/3">
          <Image
            src={bilder[aktiv]}
            alt={`Skjermbilde ${aktiv + 1} av ${tittel}`}
            fill
            sizes="(min-width: 768px) 420px, 90vw"
            className="object-contain"
          />
        </div>
      </div>

      <div className="flex items-center justify-between mt-3">
        <button type="button" onClick={forrige} className={pilClasses} aria-label="Forrige bilde">
          ‹
        </button>

        {/* Punkt-indikator */}
        <div className="flex justify-center gap-2">
          {bilder.map((_, i) => (
            <button
              key={i}
              onClick={() => setAktiv(i)}
              className={`w-2 h-2 rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-terracotta focus-visible:outline-offset-2 ${i === aktiv ? "bg-terracotta-text dark:bg-terracotta-dark" : "bg-ink/20 dark:bg-ink-dark/25"}`}
              aria-label={`Gå til bilde ${i + 1}`}
            />
          ))}
        </div>

        <button type="button" onClick={neste} className={pilClasses} aria-label="Neste bilde">
          ›
        </button>
      </div>
    </div>
  );
}
