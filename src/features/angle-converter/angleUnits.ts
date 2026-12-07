export type AngleUnitCategory = "Main Units" | "Subdivisions";

export type AngleUnit = {
  id: string;
  name: string;
  symbol: string;
  category: AngleUnitCategory;
};

export const ANGLE_UNITS: AngleUnit[] = [
  { id: "degree", name: "Degree", symbol: "°", category: "Main Units" },
  { id: "radian", name: "Radian", symbol: "rad", category: "Main Units" },
  { id: "gradian", name: "Gradian", symbol: "gon", category: "Main Units" },
  { id: "arcminute", name: "Arcminute", symbol: "′", category: "Subdivisions" },
  { id: "arcsecond", name: "Arcsecond", symbol: "″", category: "Subdivisions" },
  { id: "revolution", name: "Revolution", symbol: "rev", category: "Main Units" },
];

export const ANGLE_UNIT_CATEGORIES: AngleUnitCategory[] = [
  "Main Units",
  "Subdivisions",
];

export function getAngleUnit(id: string): AngleUnit | undefined {
  return ANGLE_UNITS.find((unit) => unit.id === id);
}

export function parseAngle(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : null;
}

export function formatAngleValue(value: number | null): string {
  if (value === null || Number.isNaN(value)) return "";
  if (value === Infinity) return "∞";
  if (value === -Infinity) return "-∞";

  const decimals = Math.abs(value) < 1 ? 12 : 6;
  return Number(value.toFixed(decimals)).toString();
}

function toDegrees(value: number, unitId: string): number {
  switch (unitId) {
    case "degree":
      return value;
    case "radian":
      return value * (180 / Math.PI);
    case "gradian":
      return value * 0.9;
    case "arcminute":
      return value / 60;
    case "arcsecond":
      return value / 3600;
    case "revolution":
      return value * 360;
    default:
      return NaN;
  }
}

function fromDegrees(value: number, unitId: string): number {
  switch (unitId) {
    case "degree":
      return value;
    case "radian":
      return value * (Math.PI / 180);
    case "gradian":
      return value / 0.9;
    case "arcminute":
      return value * 60;
    case "arcsecond":
      return value * 3600;
    case "revolution":
      return value / 360;
    default:
      return NaN;
  }
}

export function convertAngle(
  value: number,
  fromUnitId: string,
  toUnitId: string,
): number {
  if (!Number.isFinite(value)) return NaN;
  if (fromUnitId === toUnitId) return value;
  if (!getAngleUnit(fromUnitId) || !getAngleUnit(toUnitId)) return NaN;

  return fromDegrees(toDegrees(value, fromUnitId), toUnitId);
}