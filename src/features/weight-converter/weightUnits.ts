export type WeightUnitCategory = "Metric" | "Imperial & US" | "Specialized";

export type WeightUnit = {
  id: string;
  name: string;
  symbol: string;
  category: WeightUnitCategory;
  factorToKg: number;
};

export const WEIGHT_UNIT_CATEGORIES: WeightUnitCategory[] = [
  "Metric",
  "Imperial & US",
  "Specialized",
];

export const WEIGHT_UNITS: WeightUnit[] = [
  // Metric
  { id: "microgram", name: "Microgram", symbol: "µg", category: "Metric", factorToKg: 0.000000001 },
  { id: "milligram", name: "Milligram", symbol: "mg", category: "Metric", factorToKg: 0.000001 },
  { id: "gram", name: "Gram", symbol: "g", category: "Metric", factorToKg: 0.001 },
  { id: "kilogram", name: "Kilogram", symbol: "kg", category: "Metric", factorToKg: 1 },
  { id: "metric-tonne", name: "Metric Tonne", symbol: "t", category: "Metric", factorToKg: 1000 },

  // Imperial & US
  { id: "ounce", name: "Ounce", symbol: "oz", category: "Imperial & US", factorToKg: 0.028349523125 },
  { id: "pound", name: "Pound", symbol: "lb", category: "Imperial & US", factorToKg: 0.45359237 },
  { id: "stone", name: "Stone", symbol: "st", category: "Imperial & US", factorToKg: 6.35029318 },
  { id: "us-short-ton", name: "US Short Ton", symbol: "short ton", category: "Imperial & US", factorToKg: 907.18474 },
  { id: "uk-long-ton", name: "UK Long Ton", symbol: "long ton", category: "Imperial & US", factorToKg: 1016.0469088 },

  // Specialized
  { id: "carat", name: "Carat", symbol: "ct", category: "Specialized", factorToKg: 0.0002 },
  { id: "grain", name: "Grain", symbol: "gr", category: "Specialized", factorToKg: 0.00006479891 },
  { id: "troy-ounce", name: "Troy Ounce", symbol: "ozt", category: "Specialized", factorToKg: 0.0311034768 },
  { id: "pennyweight", name: "Pennyweight", symbol: "dwt", category: "Specialized", factorToKg: 0.00155517384 },
  { id: "dram", name: "Dram", symbol: "dr", category: "Specialized", factorToKg: 0.0017718451953125 },
  { id: "slug", name: "Slug", symbol: "slug", category: "Specialized", factorToKg: 14.593902937206363 },
];

export function getWeightUnit(unitId: string): WeightUnit | undefined {
  return WEIGHT_UNITS.find((unit) => unit.id === unitId);
}

export function convertWeight(
  value: number,
  fromUnitId: string,
  toUnitId: string,
): number | null {
  if (!Number.isFinite(value) || value < 0) {
    return null;
  }

  const fromUnit = getWeightUnit(fromUnitId);
  const toUnit = getWeightUnit(toUnitId);

  if (!fromUnit || !toUnit) {
    return null;
  }

  const valueInKilograms = value * fromUnit.factorToKg;
  return valueInKilograms / toUnit.factorToKg;
}

export function formatWeightValue(value: number | null): string {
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