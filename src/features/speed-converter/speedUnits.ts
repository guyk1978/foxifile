export type SpeedUnitCategory = "Metric" | "Imperial & US" | "Nautical & Specialized";

export type SpeedUnit = {
  id: string;
  name: string;
  symbol: string;
  category: SpeedUnitCategory;
  factorToMetersPerSecond: number;
};

export const SPEED_UNIT_CATEGORIES: SpeedUnitCategory[] = [
  "Metric",
  "Imperial & US",
  "Nautical & Specialized",
];

export const SPEED_UNITS: SpeedUnit[] = [
  // Metric
  {
    id: "kilometer-per-hour",
    name: "Kilometer per hour",
    symbol: "km/h",
    category: "Metric",
    factorToMetersPerSecond: 1 / 3.6,
  },
  {
    id: "meter-per-second",
    name: "Meter per second",
    symbol: "m/s",
    category: "Metric",
    factorToMetersPerSecond: 1,
  },

  // Imperial & US
  {
    id: "mile-per-hour",
    name: "Mile per hour",
    symbol: "mph",
    category: "Imperial & US",
    factorToMetersPerSecond: 0.44704,
  },
  {
    id: "foot-per-second",
    name: "Foot per second",
    symbol: "ft/s",
    category: "Imperial & US",
    factorToMetersPerSecond: 0.3048,
  },

  // Nautical & Specialized
  {
    id: "knot",
    name: "Knot",
    symbol: "kn",
    category: "Nautical & Specialized",
    factorToMetersPerSecond: 1852 / 3600,
  },
  {
    id: "mach",
    name: "Mach",
    symbol: "Ma",
    category: "Nautical & Specialized",
    factorToMetersPerSecond: 340.3,
  },
];

export function getSpeedUnit(unitId: string): SpeedUnit | undefined {
  return SPEED_UNITS.find((unit) => unit.id === unitId);
}

export function convertSpeed(
  value: number,
  fromUnitId: string,
  toUnitId: string,
): number | null {
  if (!Number.isFinite(value) || value < 0) {
    return null;
  }

  const fromUnit = getSpeedUnit(fromUnitId);
  const toUnit = getSpeedUnit(toUnitId);

  if (!fromUnit || !toUnit) {
    return null;
  }

  const valueInMetersPerSecond = value * fromUnit.factorToMetersPerSecond;
  return valueInMetersPerSecond / toUnit.factorToMetersPerSecond;
}

export function formatSpeedValue(value: number | null): string {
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