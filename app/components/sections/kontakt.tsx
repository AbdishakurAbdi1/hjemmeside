import SectionBlock from "../ui/section-block";
import SectionHeading from "../ui/section-heading";

const lenker = [
  {
    navn: "E-post",
    tekst: "abdishakurabdi12@hotmail.com",
    url: "mailto:abdishakurabdi12@hotmail.com",
  },
  {
    navn: "LinkedIn",
    tekst: "Abdishakur Abdi",
    url: "https://www.linkedin.com/in/abdishakur-abdi-3398b12aa/",
  },
  {
    navn: "GitHub",
    tekst: "AbdishakurAbdi1",
    url: "https://github.com/AbdishakurAbdi1",
  },
];

export default function Kontakt() {
  return (
    // scroll-mt gir plass til den faste menyen når man hopper hit
    <section id="kontakt" className="scroll-mt-16">
      <SectionBlock tone="cream">
        <SectionHeading>Kontakt</SectionHeading>
        <dl className="flex flex-col gap-4">
          {lenker.map((l) => {
            const ekstern = l.url.startsWith("https");
            return (
              <div key={l.navn} className="flex flex-col sm:flex-row sm:items-baseline gap-x-4 gap-y-0.5">
                <dt className="w-24 shrink-0 text-sm font-semibold text-ink/75 dark:text-ink-dark/75">
                  {l.navn}
                </dt>
                <dd>
                  <a
                    href={l.url}
                    {...(ekstern && { target: "_blank", rel: "noopener noreferrer" })}
                    className="text-base text-terracotta-text dark:text-terracotta-dark hover:opacity-80 underline underline-offset-4 transition-opacity duration-200 rounded-sm focus-visible:outline-2 focus-visible:outline-terracotta focus-visible:outline-offset-2"
                  >
                    {l.tekst}
                    {ekstern && <span aria-hidden="true"> ↗</span>}
                  </a>
                </dd>
              </div>
            );
          })}
        </dl>
      </SectionBlock>
    </section>
  );
}
