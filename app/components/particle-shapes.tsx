import type { ComponentType } from "react";
import type { Season } from "../lib/season";

function Dot() {
  return <div className="w-3 h-3 rounded-full bg-terracotta/30 dark:bg-terracotta-dark/45" />;
}

function Snowflake() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-6 h-6 animate-particle-spin text-[#7f9cad] dark:text-ink-dark"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Én arm, rotert seks ganger */}
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path key={angle} d="M12 12V2M9 3.5l3 3 3-3" transform={`rotate(${angle} 12 12)`} />
      ))}
    </svg>
  );
}

function Santa() {
  return (
    <svg viewBox="0 0 24 24" className="w-8 h-8 animate-particle-sway">
      {/* Skjegg, ansikt, lue, luekant og dusk */}
      <path
        d="M5 12.5h14c0 5.5-3 9.5-7 9.5s-7-4-7-9.5Z"
        className="fill-white stroke-ink/40 dark:fill-ink-dark dark:stroke-none"
        strokeWidth="0.75"
      />
      <path d="M7 11h10v2.5a5 3.5 0 0 1-10 0Z" fill="#f0c3a0" />
      <path d="M5.5 10C6 5 9 2 13 2c3.5 0 6 2 7 6l-2 2Z" fill="#c0392b" />
      <g className="fill-white stroke-ink/40 dark:fill-ink-dark dark:stroke-none" strokeWidth="0.75">
        <rect x="4" y="8.75" width="16" height="3" rx="1.5" />
        <circle cx="20.3" cy="7.5" r="1.9" />
      </g>
      <g fill="#2b2320">
        <circle cx="9.8" cy="13.4" r="0.8" />
        <circle cx="14.2" cy="13.4" r="0.8" />
      </g>
      <circle cx="12" cy="15" r="1.1" fill="#d9705f" />
    </svg>
  );
}

function Gift({ box, ribbon }: { box: string; ribbon: string }) {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7 animate-particle-sway">
      <path d="M4 11h16v10H4ZM3 7.5h18V11H3Z" fill={box} />
      <path d="M10.5 7.5h3V21h-3Z" fill={ribbon} />
      {/* Sløyfe */}
      <path
        d="M12 7.5C8 7.5 6 5.5 7.2 3.7S11 3.5 12 7.5c1-4 3.6-5.6 4.8-3.8S16 7.5 12 7.5Z"
        fill="none"
        stroke={ribbon}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const RedGift = () => <Gift box="#c0392b" ribbon="#e9b949" />;
const GreenGift = () => <Gift box="#4a7c59" ribbon="#d9604f" />;

function Ghost() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7 animate-particle-sway">
      <path
        d="M4 21V11a8 8 0 0 1 16 0v10l-2.7-2.5L14.7 21 12 18.5 9.3 21l-2.6-2.5Z"
        className="fill-white stroke-ink/50 dark:fill-ink-dark dark:stroke-none"
        strokeLinejoin="round"
      />
      <g className="fill-ink dark:fill-page-dark">
        <circle cx="9" cy="11" r="1.4" />
        <circle cx="15" cy="11" r="1.4" />
      </g>
    </svg>
  );
}

function Egg({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`w-6 h-6 ${className}`}>
      <path d="M12 2c4 0 7.5 6.5 7.5 11.5a7.5 7.5 0 0 1-15 0C4.5 8.5 8 2 12 2Z" fill="currentColor" />
      <path
        d="m5.5 13 2.6-2 2.6 2 2.6-2 2.6 2 2.6-2"
        className="stroke-cream dark:stroke-page-dark"
        fill="none"
        strokeWidth="1.5"
      />
    </svg>
  );
}

const TerracottaEgg = () => <Egg className="text-terracotta/70 dark:text-terracotta-dark" />;
const SageEgg = () => <Egg className="text-sage-text/70 dark:text-sage" />;

function Bunny() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7 text-[#a58c72] dark:text-ink-dark/90">
      <g fill="currentColor">
        <ellipse cx="8.8" cy="6.5" rx="2.2" ry="5.5" transform="rotate(-8 8.8 6.5)" />
        <ellipse cx="15.2" cy="6.5" rx="2.2" ry="5.5" transform="rotate(8 15.2 6.5)" />
        <circle cx="12" cy="16" r="6.5" />
      </g>
      <g className="fill-cream dark:fill-page-dark">
        <circle cx="9.6" cy="15" r="1" />
        <circle cx="14.4" cy="15" r="1" />
      </g>
    </svg>
  );
}

function NorwegianFlag() {
  return (
    <svg viewBox="0 0 22 16" className="w-7 animate-particle-sway">
      <path d="M0 0h22v16H0Z" fill="#ba0c2f" />
      <path d="M6 0h4v16H6ZM0 6h22v4H0Z" fill="#fff" />
      <path d="M7 0h2v16H7ZM0 7h22v2H0Z" fill="#00205b" />
    </svg>
  );
}

function Sun() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-7 h-7 animate-particle-spin text-[#dd9a2b] dark:text-[#f2bc57]"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="12" cy="12" r="4.5" fill="currentColor" />
      {/* en stråle rotert åtte ganger */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <path key={angle} d="M12 4.5V2" transform={`rotate(${angle} 12 12)`} />
      ))}
    </svg>
  );
}

/** Figurene som faller i hver sesong. Partiklene veksler mellom dem i rekkefølge. */
export const seasonShapes: Record<Season, ComponentType[]> = {
  winter: [Snowflake],
  christmas: [Santa, RedGift, Santa, GreenGift],
  halloween: [Ghost],
  easter: [TerracottaEgg, SageEgg, Bunny],
  may17: [NorwegianFlag],
  summer: [Sun],
  default: [Dot],
};
