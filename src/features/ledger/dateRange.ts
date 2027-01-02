export const LEDGER_RANGE_VALUES = ["7d", "30d", "90d", "all"] as const;

export type LedgerRange = (typeof LEDGER_RANGE_VALUES)[number];

export const LEDGER_RANGES: {
  value: LedgerRange;
  label: string;
  days?: number;
}[] = [
  { value: "7d", label: "7 days", days: 7 },
  { value: "30d", label: "30 days", days: 30 },
  { value: "90d", label: "90 days", days: 90 },
  { value: "all", label: "All time" },
];

export const DEFAULT_LEDGER_RANGE: LedgerRange = "all";

export const getRangeLabel = (range: LedgerRange) =>
  range === "all"
    ? "all time"
    : `last ${LEDGER_RANGES.find((r) => r.value === range)?.label}`;

export const getRangeStart = (range: LedgerRange): Date | undefined => {
  const days = LEDGER_RANGES.find((r) => r.value === range)?.days;
  if (!days) return undefined;
  const start = new Date();
  start.setDate(start.getDate() - days);
  return start;
};

export const isOnOrAfter = (
  date: Date | string | null | undefined,
  start: Date | undefined,
) => !start || (!!date && new Date(date) >= start);
