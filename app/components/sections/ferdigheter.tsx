import SectionBlock from "../ui/section-block";
import SectionHeading from "../ui/section-heading";
import SkillPill, { type PillFarge } from "../ui/skill-pill";

const grupper: { navn: string; farge: PillFarge; teknologier: string[] }[] = [
  {
    navn: "Programmeringsspråk",
    farge: "terrakotta",
    teknologier: ["Java", "Python", "Kotlin", "TypeScript", "JavaScript", "Haskell", "C", "C++"],
  },
  {
    navn: "Frontend",
    farge: "rosa",
    teknologier: ["React", "Next.js", "HTML/CSS", "Tailwind CSS"],
  },
  {
    navn: "Backend og databaser",
    farge: "lys",
    teknologier: ["Spring Boot", "SQL"],
  },
  {
    navn: "Verktøy",
    farge: "lys",
    teknologier: ["Git", "Vercel", "Docker"],
  },
];

export default function Ferdigheter() {
  return (
    <SectionBlock tone="sand">
      <SectionHeading>Teknisk kompetanse</SectionHeading>
      <div className="flex flex-col gap-6">
        {grupper.map(({ navn, farge, teknologier }) => (
          <div key={navn}>
            <h3 className="mb-2.5 text-sm font-semibold text-ink/75 dark:text-ink-dark/75">{navn}</h3>
            <ul className="flex flex-wrap gap-2">
              {teknologier.map((t) => (
                <li key={t}>
                  <SkillPill farge={farge}>{t}</SkillPill>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionBlock>
  );
}
