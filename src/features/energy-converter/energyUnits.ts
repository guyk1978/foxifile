export type EnergyUnitCategory = "Metric & SI" | "Thermal" | "Electrical";

export type EnergyUnit = {
  id: string;
  name: string;
  symbol: string;
  category: EnergyUnitCategory;
  factorToJoule: number;
};

export const ENERGY_UNITS: EnergyUnit[] = [
  { id: "joule", name: "Joule", symbol: "J", category: "Metric & SI", factorToJoule: 1 },
  { id: "kilojoule", name: "Kilojoule", symbol: "kJ", category: "Metric & SI", factorToJoule: 1000 },
  { id: "calorie", name: "Calorie", symbol: "cal", category: "Thermal", factorToJoule: 4.184 },
  { id: "kilocalorie", name: "Kilocalorie", symbol: "kcal", category: "Thermal", factorToJoule: 4184 },
  { id: "wh", name: "Watt-hour", symbol: "Wh", category: "Electrical", factorToJoule: 3600 },
  { id: "kwh", name: "Kilowatt-hour", symbol: "kWh", category: "Electrical", factorToJoule: 3600000 },
  { id: "btu", name: "British thermal unit", symbol: "BTU", category: "Thermal", factorToJoule: 1055.05585262 },
];

export const ENERGY_UNIT_CATEGORIES: EnergyUnitCategory[] = [
  "Metric & SI",
  "Thermal",
  "Electrical",
];

export function getEnergyUnit(unitId: string): EnergyUnit | undefined {
  return ENERGY_UNITS.find((unit) => unit.id === unitId);
}

export function parseEnergy(value: string): number | null {
  if (!value.trim()) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export function formatEnergyValue(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return "";

  const decimalPlaces = Math.abs(value) < 1 ? 12 : 6;
  const roundedValue = Number(value.toFixed(decimalPlaces));

  if (roundedValue === 0 && value !== 0) return value.toString();
  if (Object.is(roundedValue, -0)) return "0";

  return String(roundedValue);
}

export function convertEnergy(
  value: number,
  fromUnitId: string,
  toUnitId: string,
): number | null {
  if (!Number.isFinite(value) || value < 0) return null;

  const fromUnit = getEnergyUnit(fromUnitId);
  const toUnit = getEnergyUnit(toUnitId);

  if (!fromUnit || !toUnit) return null;
  if (fromUnitId === toUnitId) return value;

  return (value * fromUnit.factorToJoule) / toUnit.factorToJoule;
}