import Image from "next/image";
import SectionBlock from "../ui/section-block";
import SectionHeading from "../ui/section-heading";

const utdanninger = [
  {
    tittel: "Master i Programvareutvikling",
    periode: "aug. 2026 - juni 2028",
    status: "Pågående",
    pagar: true,
  },
  {
    tittel: "Bachelor i Informatikk: Datateknologi",
    periode: "aug. 2023 - juni 2026",
    status: "Fullført",
    pagar: false,
  },
];

export default function Utdanning() {
  return (
    <SectionBlock tone="stone">
      <SectionHeading>Utdanning</SectionHeading>
      <ul className="divide-y divide-ink/15 dark:divide-ink-dark/15">
        {utdanninger.map((u) => (
          <li key={u.tittel} className="flex items-start sm:items-center gap-4 py-6 first:pt-1 last:pb-0">
            {/* Hvit bakgrunn også i mørk modus, så emblemet alltid er lesbart */}
            <div className="shrink-0 w-14 h-14 rounded-xl overflow-hidden bg-white">
              <Image
                src="/UiB_PositivEmblem.png"
                alt=""
                width={56}
                height={56}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-x-6 gap-y-2">
              <div>
                <h3 className="text-xl leading-snug font-semibold text-ink dark:text-ink-dark">{u.tittel}</h3>
                <p className="mt-1 text-base text-ink/75 dark:text-ink-dark/75">Universitetet i Bergen</p>
              </div>
              <div className="flex flex-wrap gap-x-3 sm:block sm:text-right text-sm">
                <p className={`font-medium ${u.pagar ? "text-terracotta-text dark:text-terracotta-dark" : "text-ink/75 dark:text-ink-dark/75"}`}>
                  {u.status}
                </p>
                <p className="sm:mt-1 tabular-nums whitespace-nowrap text-ink/75 dark:text-ink-dark/75">{u.periode}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </SectionBlock>
  );
}
