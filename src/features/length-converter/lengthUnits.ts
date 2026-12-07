export type LengthUnitCategory = "Metric" | "Imperial & US" | "Additional";

export type LengthUnit = {
  id: string;
  name: string;
  symbol: string;
  category: LengthUnitCategory;
  factorToMeters: number;
};

export const LENGTH_UNIT_CATEGORIES: LengthUnitCategory[] = [
  "Metric",
  "Imperial & US",
  "Additional",
];

export const LENGTH_UNITS: LengthUnit[] = [
  // Metric
  { id: "millimeter", name: "Millimeter", symbol: "mm", category: "Metric", factorToMeters: 0.001 },
  { id: "centimeter", name: "Centimeter", symbol: "cm", category: "Metric", factorToMeters: 0.01 },
  { id: "meter", name: "Meter", symbol: "m", category: "Metric", factorToMeters: 1 },
  { id: "kilometer", name: "Kilometer", symbol: "km", category: "Metric", factorToMeters: 1000 },

  // Imperial & US
  { id: "inch", name: "Inch", symbol: "in", category: "Imperial & US", factorToMeters: 0.0254 },
  { id: "foot", name: "Foot", symbol: "ft", category: "Imperial & US", factorToMeters: 0.3048 },
  { id: "yard", name: "Yard", symbol: "yd", category: "Imperial & US", factorToMeters: 0.9144 },
  { id: "mile", name: "Mile", symbol: "mi", category: "Imperial & US", factorToMeters: 1609.344 },

  // Additional
  { id: "nautical-mile", name: "Nautical Mile", symbol: "nmi", category: "Additional", factorToMeters: 1852 },
];

export function getLengthUnit(unitId: string): LengthUnit | undefined {
  return LENGTH_UNITS.find((unit) => unit.id === unitId);
}

export function convertLength(
  value: number,
  fromUnitId: string,
  toUnitId: string,
): number | null {
  if (!Number.isFinite(value) || value < 0) {
    return null;
  }

  const fromUnit = getLengthUnit(fromUnitId);
  const toUnit = getLengthUnit(toUnitId);

  if (!fromUnit || !toUnit) {
    return null;
  }

  const valueInMeters = value * fromUnit.factorToMeters;
  return valueInMeters / toUnit.factorToMeters;
}

export function formatLengthValue(value: number | null): string {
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