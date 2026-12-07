export type VolumeUnitCategory = "Metric" | "US" | "Imperial";

export type VolumeUnit = {
  id: string;
  name: string;
  symbol: string;
  category: VolumeUnitCategory;
  factorToLiters: number;
};

export const VOLUME_UNIT_CATEGORIES: VolumeUnitCategory[] = [
  "Metric",
  "US",
  "Imperial",
];

export const VOLUME_UNITS: VolumeUnit[] = [
  // Metric
  { id: "milliliter", name: "Milliliter", symbol: "ml", category: "Metric", factorToLiters: 0.001 },
  { id: "liter", name: "Liter", symbol: "L", category: "Metric", factorToLiters: 1 },
  { id: "cubic-meter", name: "Cubic Meter", symbol: "m³", category: "Metric", factorToLiters: 1000 },

  // US
  { id: "us-teaspoon", name: "US Teaspoon", symbol: "tsp", category: "US", factorToLiters: 0.00492892159375 },
  { id: "us-tablespoon", name: "US Tablespoon", symbol: "tbsp", category: "US", factorToLiters: 0.01478676478125 },
  { id: "us-fluid-ounce", name: "US Fluid Ounce", symbol: "US fl oz", category: "US", factorToLiters: 0.0295735295625 },
  { id: "us-cup", name: "US Cup", symbol: "US cup", category: "US", factorToLiters: 0.2365882365 },
  { id: "us-pint", name: "US Pint", symbol: "US pt", category: "US", factorToLiters: 0.473176473 },
  { id: "us-quart", name: "US Quart", symbol: "US qt", category: "US", factorToLiters: 0.946352946 },
  { id: "us-gallon", name: "US Gallon", symbol: "US gal", category: "US", factorToLiters: 3.785411784 },

  // Imperial
  { id: "imperial-fluid-ounce", name: "Imperial Fluid Ounce", symbol: "Imp fl oz", category: "Imperial", factorToLiters: 0.0284130625 },
  { id: "imperial-pint", name: "Imperial Pint", symbol: "Imp pt", category: "Imperial", factorToLiters: 0.56826125 },
  { id: "imperial-gallon", name: "Imperial Gallon", symbol: "Imp gal", category: "Imperial", factorToLiters: 4.54609 },
];

export function getVolumeUnit(unitId: string): VolumeUnit | undefined {
  return VOLUME_UNITS.find((unit) => unit.id === unitId);
}

export function convertVolume(
  value: number,
  fromUnitId: string,
  toUnitId: string,
): number | null {
  if (!Number.isFinite(value) || value < 0) {
    return null;
  }

  const fromUnit = getVolumeUnit(fromUnitId);
  const toUnit = getVolumeUnit(toUnitId);

  if (!fromUnit || !toUnit) {
    return null;
  }

  const valueInLiters = value * fromUnit.factorToLiters;
  return valueInLiters / toUnit.factorToLiters;
}

export function formatVolumeValue(value: number | null): string {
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