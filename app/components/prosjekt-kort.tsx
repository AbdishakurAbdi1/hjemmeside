import Image from "next/image";
import BildeGalleri from "./bilde-galleri";

interface ProsjektKortProps {
  nummer: number;
  tittel: string;
  etikett: string;
  bilder: string[];
  beskrivelse: string;
  teknologier: string[];
  githubUrl?: string;
  visGalleri?: boolean;
  prosjektUrl?: string;
}

const lenkeClasses =
  "inline-flex items-center gap-2 text-base font-medium text-terracotta-text dark:text-terracotta-dark underline-offset-4 hover:underline rounded-sm focus-visible:outline-2 focus-visible:outline-terracotta focus-visible:outline-offset-2";

export default function ProsjektKort({
  nummer,
  tittel,
  etikett,
  bilder,
  beskrivelse,
  teknologier,
  githubUrl,
  visGalleri,
  prosjektUrl,
}: ProsjektKortProps) {
  const brukGalleri = visGalleri ?? bilder.length >= 3;

  return (
    <article className="grid gap-8 md:grid-cols-2 md:gap-10 bg-white/50 dark:bg-black/20 rounded-xl p-6 md:p-8 mb-6 border border-ink/10 dark:border-ink-dark/10">
      {/* Tekst: venstre på desktop, øverst på mobil */}
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-terracotta-text dark:text-terracotta-dark">
          {String(nummer).padStart(2, "0")} — {etikett}
        </p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl font-semibold tracking-tight text-ink dark:text-ink-dark">
          {tittel}
        </h2>
        <p className="mt-3 text-sm text-terracotta-text dark:text-terracotta-dark">
          {teknologier.join(" · ")}
        </p>
        <p className="mt-3 text-base text-ink/90 dark:text-ink-dark/90 leading-relaxed max-w-[65ch]">
          {beskrivelse}
        </p>

        {(githubUrl || prosjektUrl) && (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-5">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Se kildekode for ${tittel}`}
                className={lenkeClasses}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                Se kildekode <span aria-hidden="true">↗</span>
              </a>
            )}
            {prosjektUrl && (
              <a
                href={prosjektUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={lenkeClasses}
              >
                Sjekk det ut her!! <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        )}
      </div>

      {/* Bilder: galleri hvis 3+ (eller 2 om nødvendig), side om side ellers */}
      {brukGalleri ? (
        <BildeGalleri bilder={bilder} tittel={tittel} />
      ) : (
        <div className="self-start p-4 rounded-xl bg-stone dark:bg-stone-dark">
          <div className="flex gap-3 aspect-4/3">
            {bilder.map((bilde, i) => (
              <div key={bilde} className="relative flex-1">
                <Image
                  src={bilde}
                  alt={`Skjermbilde ${i + 1} av ${tittel}`}
                  fill
                  sizes="(min-width: 768px) 210px, 45vw"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
