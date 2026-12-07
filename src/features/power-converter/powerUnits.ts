export type PowerUnitCategory = "Metric & SI" | "Imperial & US" | "Electrical";

export type PowerUnit = {
  id: string;
  name: string;
  symbol: string;
  category: PowerUnitCategory;
  factorToWatt: number | null;
};

export const POWER_UNITS: PowerUnit[] = [
  { id: "watt", name: "Watt", symbol: "W", category: "Metric & SI", factorToWatt: 1 },
  { id: "kilowatt", name: "Kilowatt", symbol: "kW", category: "Metric & SI", factorToWatt: 1000 },
  { id: "megawatt", name: "Megawatt", symbol: "MW", category: "Metric & SI", factorToWatt: 1000000 },
  { id: "horsepower", name: "Horsepower", symbol: "hp", category: "Imperial & US", factorToWatt: 745.6998715822702 },
  { id: "btu-per-hour", name: "BTU per hour", symbol: "BTU/h", category: "Imperial & US", factorToWatt: 0.2930710701722222 },
  { id: "kva", name: "Kilovolt-ampere", symbol: "kVA", category: "Electrical", factorToWatt: null },
];
export const POWER_UNIT_CATEGORIES: PowerUnitCategory[] = [
  "Metric & SI",
  "Imperial & US",
  "Electrical",
];

export function getPowerUnit(unitId: string): PowerUnit | undefined {
  return POWER_UNITS.find((unit) => unit.id === unitId);
}

export function parsePower(value: string): number | null {
  if (!value.trim()) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export function formatPowerValue(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return "";

  const decimalPlaces = Math.abs(value) < 1 ? 12 : 6;
  const roundedValue = Number(value.toFixed(decimalPlaces));

  if (roundedValue === 0 && value !== 0) return value.toString();
  if (Object.is(roundedValue, -0)) return "0";

  return String(roundedValue);
}

export function convertPower(
  value: number,
  fromUnitId: string,
  toUnitId: string,
  powerFactor: number,
): number | null {
  if (!Number.isFinite(value) || value < 0) return null;
  if (!Number.isFinite(powerFactor) || powerFactor < 0.01 || powerFactor > 1) return null;

  if (fromUnitId === toUnitId) return value;

  const fromUnit = getPowerUnit(fromUnitId);
  const toUnit = getPowerUnit(toUnitId);

  if (!fromUnit || !toUnit) return null;

  const valueInWatts =
    fromUnitId === "kva"
      ? value * 1000 * powerFactor
      : value * (fromUnit.factorToWatt ?? 1);

  if (toUnitId === "kva") {
    return valueInWatts / (1000 * powerFactor);
  }

  if (toUnit.factorToWatt === null) return null;

  return valueInWatts / toUnit.factorToWatt;
}