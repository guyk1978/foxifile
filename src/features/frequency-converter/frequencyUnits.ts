export type FrequencyUnitCategory =
  | "Metric & SI"
  | "Radio & High Frequency"
  | "Rotational";

export type FrequencyUnit = {
  id: string;
  name: string;
  symbol: string;
  category: FrequencyUnitCategory;
  factorToHertz: number;
};

export const FREQUENCY_UNITS: FrequencyUnit[] = [
  { id: "hz", name: "Hertz", symbol: "Hz", category: "Metric & SI", factorToHertz: 1 },
  { id: "khz", name: "Kilohertz", symbol: "kHz", category: "Metric & SI", factorToHertz: 1000 },
  { id: "mhz", name: "Megahertz", symbol: "MHz", category: "Radio & High Frequency", factorToHertz: 1000000 },
  { id: "ghz", name: "Gigahertz", symbol: "GHz", category: "Radio & High Frequency", factorToHertz: 1000000000 },
  { id: "thz", name: "Terahertz", symbol: "THz", category: "Radio & High Frequency", factorToHertz: 1000000000000 },
  { id: "rpm", name: "Revolutions per minute", symbol: "RPM", category: "Rotational", factorToHertz: 1 / 60 },
];

export const FREQUENCY_UNIT_CATEGORIES: FrequencyUnitCategory[] = [
  "Metric & SI",
  "Radio & High Frequency",
  "Rotational",
];

export function getFrequencyUnit(unitId: string): FrequencyUnit | undefined {
  return FREQUENCY_UNITS.find((unit) => unit.id === unitId);
}

export function parseFrequency(value: string): number | null {
  if (!value.trim()) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export function formatFrequencyValue(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return "";

  const decimalPlaces = Math.abs(value) < 1 ? 12 : 6;
  const roundedValue = Number(value.toFixed(decimalPlaces));

  if (roundedValue === 0 && value !== 0) return value.toString();
  if (Object.is(roundedValue, -0)) return "0";

  return String(roundedValue);
}

export function convertFrequency(
  value: number,
  fromUnitId: string,
  toUnitId: string,
): number | null {
  if (!Number.isFinite(value) || value < 0) return null;

  const fromUnit = getFrequencyUnit(fromUnitId);
  const toUnit = getFrequencyUnit(toUnitId);

  if (!fromUnit || !toUnit) return null;
  if (fromUnitId === toUnitId) return value;

  return (value * fromUnit.factorToHertz) / toUnit.factorToHertz;
}