export type AreaUnitCategory = "Metric" | "Imperial & US" | "Land Measurement";

export type AreaUnit = {
  id: string;
  name: string;
  symbol: string;
  category: AreaUnitCategory;
  factorToSquareMeters: number;
};

export const AREA_UNIT_CATEGORIES: AreaUnitCategory[] = [
  "Metric",
  "Imperial & US",
  "Land Measurement",
];

export const AREA_UNITS: AreaUnit[] = [
  // Metric
  { id: "square-millimeter", name: "Square Millimeter", symbol: "mm²", category: "Metric", factorToSquareMeters: 0.000001 },
  { id: "square-centimeter", name: "Square Centimeter", symbol: "cm²", category: "Metric", factorToSquareMeters: 0.0001 },
  { id: "square-meter", name: "Square Meter", symbol: "m²", category: "Metric", factorToSquareMeters: 1 },
  { id: "square-kilometer", name: "Square Kilometer", symbol: "km²", category: "Metric", factorToSquareMeters: 1000000 },

  // Imperial & US
  { id: "square-inch", name: "Square Inch", symbol: "in²", category: "Imperial & US", factorToSquareMeters: 0.00064516 },
  { id: "square-foot", name: "Square Foot", symbol: "ft²", category: "Imperial & US", factorToSquareMeters: 0.09290304 },
  { id: "square-yard", name: "Square Yard", symbol: "yd²", category: "Imperial & US", factorToSquareMeters: 0.83612736 },
  { id: "square-mile", name: "Square Mile", symbol: "mi²", category: "Imperial & US", factorToSquareMeters: 2589988.110336 },

  // Land Measurement
  { id: "hectare", name: "Hectare", symbol: "ha", category: "Land Measurement", factorToSquareMeters: 10000 },
  { id: "acre", name: "Acre", symbol: "ac", category: "Land Measurement", factorToSquareMeters: 4046.8564224 },
];

export function getAreaUnit(unitId: string): AreaUnit | undefined {
  return AREA_UNITS.find((unit) => unit.id === unitId);
}

export function convertArea(
  value: number,
  fromUnitId: string,
  toUnitId: string,
): number | null {
  if (!Number.isFinite(value) || value < 0) {
    return null;
  }

  const fromUnit = getAreaUnit(fromUnitId);
  const toUnit = getAreaUnit(toUnitId);

  if (!fromUnit || !toUnit) {
    return null;
  }

  const valueInSquareMeters = value * fromUnit.factorToSquareMeters;
  return valueInSquareMeters / toUnit.factorToSquareMeters;
}

export function formatAreaValue(value: number | null): string {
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