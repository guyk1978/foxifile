export type PressureUnitCategory = "Metric" | "Imperial & US";

export type PressureUnit = {
  id: string;
  name: string;
  symbol: string;
  category: PressureUnitCategory;
  factorToPascals: number;
};

export const PRESSURE_UNIT_CATEGORIES: PressureUnitCategory[] = [
  "Metric",
  "Imperial & US",
];

export const PRESSURE_UNITS: PressureUnit[] = [
  // Metric
  { id: "pascal", name: "Pascal", symbol: "Pa", category: "Metric", factorToPascals: 1 },
  { id: "kilopascal", name: "Kilopascal", symbol: "kPa", category: "Metric", factorToPascals: 1000 },
  { id: "megapascal", name: "Megapascal", symbol: "MPa", category: "Metric", factorToPascals: 1000000 },
  { id: "bar", name: "Bar", symbol: "bar", category: "Metric", factorToPascals: 100000 },
  { id: "millibar", name: "Millibar", symbol: "mbar", category: "Metric", factorToPascals: 100 },

  // Imperial & US
  { id: "psi", name: "Pounds per Square Inch", symbol: "psi", category: "Imperial & US", factorToPascals: 6894.757293168 },
  { id: "atmosphere", name: "Standard Atmosphere", symbol: "atm", category: "Imperial & US", factorToPascals: 101325 },
  { id: "torr", name: "Torr", symbol: "Torr", category: "Imperial & US", factorToPascals: 101325 / 760 },
  { id: "mmhg", name: "Millimeters of Mercury", symbol: "mmHg", category: "Imperial & US", factorToPascals: 133.322387415 },
  { id: "inhg", name: "Inches of Mercury", symbol: "inHg", category: "Imperial & US", factorToPascals: 3386.389 },
];

export function getPressureUnit(unitId: string): PressureUnit | undefined {
  return PRESSURE_UNITS.find((unit) => unit.id === unitId);
}

export function convertPressure(
  value: number,
  fromUnitId: string,
  toUnitId: string,
): number | null {
  if (!Number.isFinite(value) || value < 0) {
    return null;
  }

  const fromUnit = getPressureUnit(fromUnitId);
  const toUnit = getPressureUnit(toUnitId);

  if (!fromUnit || !toUnit) {
    return null;
  }

  const valueInPascals = value * fromUnit.factorToPascals;
  return valueInPascals / toUnit.factorToPascals;
}

export function formatPressureValue(value: number | null): string {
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