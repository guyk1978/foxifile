export type FuelConsumptionUnitCategory =
  | "Metric"
  | "US"
  | "UK / Imperial";

export type FuelConsumptionUnit = {
  id: string;
  name: string;
  symbol: string;
  category: FuelConsumptionUnitCategory;
};

export const FUEL_CONSUMPTION_UNITS: FuelConsumptionUnit[] = [
  {
    id: "l-100km",
    name: "Liters per 100 kilometers",
    symbol: "L/100 km",
    category: "Metric",
  },
  {
    id: "km-l",
    name: "Kilometers per liter",
    symbol: "km/L",
    category: "Metric",
  },
  {
    id: "mpg-us",
    name: "Miles per US gallon",
    symbol: "MPG US",
    category: "US",
  },
  {
    id: "mpg-uk",
    name: "Miles per Imperial gallon",
    symbol: "MPG UK",
    category: "UK / Imperial",
  },
];

export const FUEL_CONSUMPTION_UNIT_CATEGORIES: FuelConsumptionUnitCategory[] = [
  "Metric",
  "US",
  "UK / Imperial",
];

const KM_PER_LITER_PER_US_MPG = 0.425143707;
const KM_PER_LITER_PER_UK_MPG = 0.354006189;

export function getFuelConsumptionUnit(
  id: string,
): FuelConsumptionUnit | undefined {
  return FUEL_CONSUMPTION_UNITS.find((unit) => unit.id === id);
}

export function parseFuelConsumption(value: string): number | null {
  const trimmed = value.trim();

  if (!trimmed) return null;

  const parsed = Number(trimmed);

  if (!Number.isFinite(parsed) || parsed < 0) return null;

  return parsed;
}

export function formatFuelConsumptionValue(value: number | null): string {
  if (value === null || Number.isNaN(value)) return "";
  if (value === Infinity) return "∞";

  if (value === -Infinity) return "";

  const decimals = Math.abs(value) < 1 ? 12 : 6;
  return Number(value.toFixed(decimals)).toString();
}

function toKilometersPerLiter(value: number, unitId: string): number {
  switch (unitId) {
    case "l-100km":
      return value === 0 ? Infinity : 100 / value;
    case "km-l":
      return value;
    case "mpg-us":
      return value * KM_PER_LITER_PER_US_MPG;
    case "mpg-uk":
      return value * KM_PER_LITER_PER_UK_MPG;
    default:
      return NaN;
  }
}

function fromKilometersPerLiter(value: number, unitId: string): number {
  switch (unitId) {
    case "l-100km":
      if (value === Infinity) return 0;
      if (value === 0) return Infinity;
      return 100 / value;
    case "km-l":
      return value;
    case "mpg-us":
      return value / KM_PER_LITER_PER_US_MPG;
    case "mpg-uk":
      return value / KM_PER_LITER_PER_UK_MPG;
    default:
      return NaN;
  }
}

export function convertFuelConsumption(
  value: number,
  fromUnitId: string,
  toUnitId: string,
): number | null {
  if (!Number.isFinite(value) || value < 0) return null;

  if (fromUnitId === toUnitId) return value;

  if (
    !getFuelConsumptionUnit(fromUnitId) ||
    !getFuelConsumptionUnit(toUnitId)
  ) {
    return null;
  }

  const kilometersPerLiter = toKilometersPerLiter(value, fromUnitId);
  const result = fromKilometersPerLiter(kilometersPerLiter, toUnitId);

  if (Number.isNaN(result) || result < 0) return null;

  return result;
}