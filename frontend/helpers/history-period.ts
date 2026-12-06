export type HistoryUnit = "days" | "weeks" | "months";
export type HistoryPeriod = { amount: number; unit: HistoryUnit };

export const HISTORY_LIMITS: Record<HistoryUnit, number> = {
  days: 731,
  weeks: 104,
  months: 24,
};

export function maxHistoryDays(timeZone: string, now = new Date()): number {
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "numeric",
      day: "numeric",
    }).formatToParts(now);
  } catch {
    // An unparsable Home Assistant time zone must not break the panel.
    return 730;
  }
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);
  const year = value("year");
  const month = value("month") - 1;
  const day = value("day");
  const targetYear = year - 2;
  const lastDay = new Date(Date.UTC(targetYear, month + 1, 0)).getUTCDate();
  return (
    (Date.UTC(year, month, day) -
      Date.UTC(targetYear, month, Math.min(day, lastDay))) /
    86_400_000
  );
}

const PRESETS: Record<string, HistoryPeriod> = {
  week: { amount: 1, unit: "weeks" },
  two_weeks: { amount: 2, unit: "weeks" },
  month: { amount: 1, unit: "months" },
  three_months: { amount: 3, unit: "months" },
  six_months: { amount: 6, unit: "months" },
  year: { amount: 12, unit: "months" },
};

export function historyPeriod(
  selection: string,
  amount: number | string,
  unit: HistoryUnit,
  maxDays: number,
): HistoryPeriod | null {
  if (selection !== "custom") return PRESETS[selection] ?? null;
  return typeof amount === "number" &&
    Number.isInteger(amount) &&
    amount >= 1 &&
    amount <= (unit === "days" ? maxDays : HISTORY_LIMITS[unit])
    ? { amount, unit }
    : null;
}
