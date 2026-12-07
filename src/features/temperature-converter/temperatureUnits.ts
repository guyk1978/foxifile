export type TemperatureUnitCategory = "Temperature";

export type TemperatureUnit = {
  id: string;
  name: string;
  symbol: string;
  category: TemperatureUnitCategory;
  minimumValue: number;
  toKelvin: (value: number) => number;
  fromKelvin: (value: number) => number;
};

export const TEMPERATURE_UNIT_CATEGORIES: TemperatureUnitCategory[] = [
  "Temperature",
];

export const TEMPERATURE_UNITS: TemperatureUnit[] = [
  {
    id: "celsius",
    name: "Celsius",
    symbol: "°C",
    category: "Temperature",
    minimumValue: -273.15,
    toKelvin: (value) => value + 273.15,
    fromKelvin: (value) => value - 273.15,
  },
  {
    id: "fahrenheit",
    name: "Fahrenheit",
    symbol: "°F",
    category: "Temperature",
    minimumValue: -459.67,
    toKelvin: (value) => (value + 459.67) * (5 / 9),
    fromKelvin: (value) => value * (9 / 5) - 459.67,
  },
  {
    id: "kelvin",
    name: "Kelvin",
    symbol: "K",
    category: "Temperature",
    minimumValue: 0,
    toKelvin: (value) => value,
    fromKelvin: (value) => value,
  },
];

export function getTemperatureUnit(
  unitId: string,
): TemperatureUnit | undefined {
  return TEMPERATURE_UNITS.find((unit) => unit.id === unitId);
}

export function convertTemperature(
  value: number,
  fromUnitId: string,
  toUnitId: string,
): number | null {
  if (!Number.isFinite(value)) {
    return null;
  }

  const fromUnit = getTemperatureUnit(fromUnitId);
  const toUnit = getTemperatureUnit(toUnitId);

  if (!fromUnit || !toUnit || value < fromUnit.minimumValue) {
    return null;
  }

  const valueInKelvin = fromUnit.toKelvin(value);

  if (!Number.isFinite(valueInKelvin) || valueInKelvin < 0) {
    return null;
  }

  const result = toUnit.fromKelvin(valueInKelvin);

  return Number.isFinite(result) ? result : null;
}

export function formatTemperatureValue(value: number | null): string {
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