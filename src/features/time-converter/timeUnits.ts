export type TimeUnitCategory = "Everyday" | "Calendar" | "Small & Large";

export type TimeUnit = {
  id: string;
  name: string;
  symbol: string;
  category: TimeUnitCategory;
  factorToSeconds: number;
  approximate?: boolean;
};

export const TIME_UNIT_CATEGORIES: TimeUnitCategory[] = [
  "Everyday",
  "Calendar",
  "Small & Large",
];

export const TIME_UNITS: TimeUnit[] = [
  // Everyday
  { id: "second", name: "Second", symbol: "s", category: "Everyday", factorToSeconds: 1 },
  { id: "minute", name: "Minute", symbol: "min", category: "Everyday", factorToSeconds: 60 },
  { id: "hour", name: "Hour", symbol: "h", category: "Everyday", factorToSeconds: 3600 },
  { id: "day", name: "Day", symbol: "d", category: "Everyday", factorToSeconds: 86400 },

  // Calendar (average Gregorian durations)
  { id: "week", name: "Week", symbol: "wk", category: "Calendar", factorToSeconds: 604800 },
  { id: "month", name: "Month (average)", symbol: "mo", category: "Calendar", factorToSeconds: 2629746, approximate: true },
  { id: "year", name: "Year (average)", symbol: "yr", category: "Calendar", factorToSeconds: 31556952, approximate: true },

  // Small & Large
  { id: "millisecond", name: "Millisecond", symbol: "ms", category: "Small & Large", factorToSeconds: 0.001 },
  { id: "microsecond", name: "Microsecond", symbol: "µs", category: "Small & Large", factorToSeconds: 0.000001 },
  { id: "decade", name: "Decade (average)", symbol: "dec", category: "Small & Large", factorToSeconds: 315569520, approximate: true },
];

export function getTimeUnit(unitId: string): TimeUnit | undefined {
  return TIME_UNITS.find((unit) => unit.id === unitId);
}

export function convertTime(
  value: number,
  fromUnitId: string,
  toUnitId: string,
): number | null {
  if (!Number.isFinite(value) || value < 0) {
    return null;
  }

  const fromUnit = getTimeUnit(fromUnitId);
  const toUnit = getTimeUnit(toUnitId);

  if (!fromUnit || !toUnit) {
    return null;
  }

  const valueInSeconds = value * fromUnit.factorToSeconds;
  return valueInSeconds / toUnit.factorToSeconds;
}

export function formatTimeValue(value: number | null): string {
  if (value === null || !Number.isFinite(value)) {
    return "";
  }

  const decimalPlaces = Math.abs(value) < 1 ? 12 : 6;
  const roundedValue = Number(value.toFixed(decimalPlaces));

  if (roundedValue === 0 && value !== 0) {
    return value.toString();
  }

  if (Object.is(roundedValue, -0)) {
    return "0";
  }

  return String(roundedValue);
}