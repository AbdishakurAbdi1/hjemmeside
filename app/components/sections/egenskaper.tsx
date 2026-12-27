import SectionBlock from "../ui/section-block";
import SectionHeading from "../ui/section-heading";

const punkter = [
  {
    tittel: "Samarbeid og ledelse",
    tekst: "Erfaring fra studentorganisasjoner og styrearbeid.",
  },
  {
    tittel: "Nysgjerrighet",
    tekst: "Utforsker nye språk og teknologier gjennom egne prosjekter.",
  },
];

export default function Egenskaper() {
  return (
    <SectionBlock tone="sage">
      <SectionHeading>Hvordan jeg jobber</SectionHeading>
      <p className="text-lg text-ink dark:text-ink-dark leading-relaxed max-w-[65ch]">
        Jeg trives med å løse problemer sammen med andre, utforske nye
        teknologier og bygge løsninger fra idé til ferdig produkt.
      </p>
      <div className="mt-8 pt-8 grid gap-6 sm:grid-cols-2 sm:gap-10 border-t border-ink/20 dark:border-ink-dark/20">
        {punkter.map((p) => (
          <div key={p.tittel}>
            <h3 className="text-lg font-semibold text-ink dark:text-ink-dark">{p.tittel}</h3>
            <p className="mt-1 text-base text-ink/85 dark:text-ink-dark/80 leading-relaxed">{p.tekst}</p>
          </div>
        ))}
      </div>
    </SectionBlock>
  );
}
