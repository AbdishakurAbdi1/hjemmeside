import Link from "next/link";
import SectionBlock from "../ui/section-block";
import SectionHeading from "../ui/section-heading";

const teknologier = ["Tauri", "Rust", "TypeScript", "React"];

export default function ForTiden() {
  return (
    <SectionBlock tone="cream" className="pt-0 md:pt-0">
      <SectionHeading>For tiden</SectionHeading>
      <p className="flex items-center gap-2 text-sm font-medium text-sage-text dark:text-sage">
        <span className="w-2 h-2 rounded-full bg-current" aria-hidden="true" />
        Under utvikling
      </p>
      <h3 className="mt-2 text-xl font-semibold text-ink dark:text-ink-dark">
        Min egen musikkspiller
      </h3>
      <p className="mt-2 text-base text-ink/90 dark:text-ink-dark/90 leading-relaxed max-w-[65ch]">
        Jeg jobber for tiden med å utvikle en desktopapplikasjon for musikk.
      </p>
      <p className="mt-2 text-sm text-terracotta-text dark:text-terracotta-dark">
        {teknologier.join(" · ")}
      </p>
      <Link
        href="/prosjekter"
        className="inline-block mt-4 text-base text-terracotta-text dark:text-terracotta-dark hover:opacity-80 underline underline-offset-4 transition-opacity duration-200 rounded-sm focus-visible:outline-2 focus-visible:outline-terracotta focus-visible:outline-offset-2"
      >
        Se prosjektene mine <span aria-hidden="true">↗</span>
      </Link>
    </SectionBlock>
  );
}
