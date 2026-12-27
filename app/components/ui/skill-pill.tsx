export type PillFarge = "terrakotta" | "rosa" | "lys";

// Samme størrelse på alle merker, bare fargen skiller gruppene
const fargeClasses: Record<PillFarge, string> = {
  terrakotta:
    "bg-terracotta-text dark:bg-terracotta-dark text-cream dark:text-ink border-transparent",
  rosa: "bg-terracotta-tint dark:bg-terracotta-tint-dark text-terracotta-text dark:text-terracotta-dark border-terracotta/30 dark:border-terracotta-dark/30",
  lys: "bg-white/60 dark:bg-black/20 text-ink dark:text-ink-dark border-ink/10 dark:border-ink-dark/15",
};

interface SkillPillProps {
  farge: PillFarge;
  children: React.ReactNode;
}

export default function SkillPill({ farge, children }: SkillPillProps) {
  return (
    <span
      className={`inline-flex items-center px-3.5 py-1.5 text-sm font-medium rounded-full border ${fargeClasses[farge]}`}
    >
      {children}
    </span>
  );
}
