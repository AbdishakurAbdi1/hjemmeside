import SectionBlock from "../ui/section-block";
import SectionHeading from "../ui/section-heading";

const vervListe = [
  {
    periode: "mars 2026 - nåtid",
    tittel: "Nestleder i hovedstyret",
    org: "echo - Linjeforeningen for informatikk",
    beskrivelse: "Overordnet ansvar for organisasjonen, studentmiljøet og faglige studentsaker.",
    tall: [
      { verdi: "ca. 900", tekst: "Studenter representert" },
      { verdi: "14", tekst: "Styremedlemmer" },
    ],
    lenke: {
      tekst: "Hovedstyret 2026/2027",
      url: "https://echo.uib.no/for-studenter/gruppe/hovedstyret",
    },
  },
  {
    periode: "mars 2025 - mars 2026",
    tittel: "Leder i Hyggkom",
    org: "echo - Linjeforeningen for informatikk",
    beskrivelse:
      "Hyggkom er en undergruppe i echo som skaper et trivelig og inkluderende miljø på lesesalene og campus, med høytidsaktiviteter, sosiale arrangementer og andre trivselstiltak.",
  },
  {
    periode: "aug. 2024 - mars 2025",
    tittel: "Styremedlem og sosialansvarlig i Hyggkom",
    org: "echo - Linjeforeningen for informatikk",
  },
];

export default function Verv() {
  return (
    <SectionBlock tone="terracotta-tint">
      <SectionHeading>Frivillige verv</SectionHeading>
      <div className="flex flex-col gap-10 border-l-2 border-terracotta/30 dark:border-terracotta-dark/30 pl-6">
        {vervListe.map((v, i) => (
          <div key={v.tittel} className="relative">
            {/* Nåværende verv får en større og mørkere prikk */}
            <span
              className={`absolute rounded-full ${
                i === 0
                  ? "-left-8 top-0.5 w-3.5 h-3.5 bg-terracotta-text dark:bg-terracotta-dark"
                  : "-left-7.5 top-1 w-2.5 h-2.5 bg-terracotta dark:bg-terracotta-dark"
              }`}
              aria-hidden="true"
            />
            <p className="text-xs leading-4.5 font-medium uppercase tracking-wide text-terracotta-text dark:text-terracotta-dark">
              {v.periode}
            </p>
            <h3 className="mt-1.5 text-xl font-semibold text-ink dark:text-ink-dark">{v.tittel}</h3>
            <p className="mt-1 text-base text-ink/75 dark:text-ink-dark/75">{v.org}</p>
            {v.beskrivelse && (
              <p className="mt-3 text-base text-ink/90 dark:text-ink-dark/90 leading-relaxed max-w-[65ch]">
                {v.beskrivelse}
              </p>
            )}
            {v.tall && (
              <dl className="mt-4 flex flex-wrap gap-x-10 gap-y-4">
                {v.tall.map((t) => (
                  <div key={t.tekst} className="flex flex-col-reverse">
                    <dt className="text-sm text-ink/75 dark:text-ink-dark/75">{t.tekst}</dt>
                    <dd className="text-2xl font-semibold tabular-nums text-terracotta-text dark:text-terracotta-dark">
                      {t.verdi}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {v.lenke && (
              <a
                href={v.lenke.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 text-base text-terracotta-text dark:text-terracotta-dark hover:opacity-80 underline underline-offset-4 transition-opacity duration-200 rounded-sm focus-visible:outline-2 focus-visible:outline-terracotta focus-visible:outline-offset-2"
              >
                {v.lenke.tekst} <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        ))}
      </div>
    </SectionBlock>
  );
}
