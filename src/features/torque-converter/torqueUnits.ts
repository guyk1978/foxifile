export type TorqueUnitCategory =
  | "Metric & SI"
  | "Imperial & US"
  | "Gravitational";

export type TorqueUnit = {
  id: string;
  name: string;
  symbol: string;
  category: TorqueUnitCategory;
  factorToNewtonMeters: number;
};

export const TORQUE_UNITS: TorqueUnit[] = [
  { id: "nm", name: "Newton meter", symbol: "Nm", category: "Metric & SI", factorToNewtonMeters: 1 },
  { id: "knm", name: "Kilonewton meter", symbol: "kNm", category: "Metric & SI", factorToNewtonMeters: 1000 },
  { id: "lb-ft", name: "Pound-foot", symbol: "lb-ft", category: "Imperial & US", factorToNewtonMeters: 1.3558179483314004 },
  { id: "lb-in", name: "Pound-inch", symbol: "lb-in", category: "Imperial & US", factorToNewtonMeters: 0.1129848290276167 },
  { id: "kgf-m", name: "Kilogram-force meter", symbol: "kgf·m", category: "Gravitational", factorToNewtonMeters: 9.80665 },
];

export const TORQUE_UNIT_CATEGORIES: TorqueUnitCategory[] = [
  "Metric & SI",
  "Imperial & US",
  "Gravitational",
];

export function getTorqueUnit(unitId: string): TorqueUnit | undefined {
  return TORQUE_UNITS.find((unit) => unit.id === unitId);
}

export function parseTorque(value: string): number | null {
  if (!value.trim()) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function formatTorqueValue(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return "";

  const decimalPlaces = Math.abs(value) < 1 ? 12 : 6;
  const roundedValue = Number(value.toFixed(decimalPlaces));

  if (roundedValue === 0 && value !== 0) return value.toString();
  if (Object.is(roundedValue, -0)) return "0";

  return String(roundedValue);
}

export function convertTorque(
  value: number,
  fromUnitId: string,
  toUnitId: string,
): number | null {
  if (!Number.isFinite(value)) return null;

  const fromUnit = getTorqueUnit(fromUnitId);
  const toUnit = getTorqueUnit(toUnitId);

  if (!fromUnit || !toUnit) return null;
  if (fromUnitId === toUnitId) return value;

  return (value * fromUnit.factorToNewtonMeters) / toUnit.factorToNewtonMeters;
}