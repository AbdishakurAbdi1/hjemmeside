export type Season = "winter" | "christmas" | "halloween" | "easter" | "may17" | "summer" | "default";

/** Første påskedag i den gregorianske kalenderen (Meeus/Jones/Butcher-algoritmen). */
export function getEasterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;

  return new Date(year, Math.floor(n / 31) - 1, (n % 31) + 1);
}

/** Palmesøndag til og med andre påskedag. */
function isEaster(date: Date): boolean {
  const start = getEasterSunday(date.getFullYear());
  start.setDate(start.getDate() - 7);

  const end = getEasterSunday(date.getFullYear());
  end.setDate(end.getDate() + 2); // midnatt etter andre påskedag

  return date >= start && date < end;
}

export function getSeason(date: Date): Season {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  // 20. til og med 30. desember, må sjekkes før vinter
  if (month === 12 && day >= 20 && day <= 30) return "christmas";
  // 1. november til og med 1. februar
  if (month >= 11 || month === 1 || (month === 2 && day === 1)) return "winter";
  if (month === 10) return "halloween";
  if (month === 5 && day <= 17) return "may17";
  // 1. juni til og med 1. august
  if (month === 6 || month === 7 || (month === 8 && day === 1)) return "summer";
  if (isEaster(date)) return "easter";
  return "default";
}
