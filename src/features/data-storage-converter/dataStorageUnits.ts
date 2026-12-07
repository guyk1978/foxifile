export type DataStorageUnitCategory = "Basic" | "Decimal (SI)" | "Binary (IEC)";

export type DataStorageUnit = {
  id: string;
  name: string;
  symbol: string;
  category: DataStorageUnitCategory;
  factorToBits: number;
};

export const DATA_STORAGE_UNIT_CATEGORIES: DataStorageUnitCategory[] = [
  "Basic",
  "Decimal (SI)",
  "Binary (IEC)",
];

export const DATA_STORAGE_UNITS: DataStorageUnit[] = [
  // Basic
  { id: "bit", name: "Bit", symbol: "bit", category: "Basic", factorToBits: 1 },
  { id: "byte", name: "Byte", symbol: "B", category: "Basic", factorToBits: 8 },

  // Decimal SI (base 1,000)
  { id: "kb", name: "Kilobyte", symbol: "KB", category: "Decimal (SI)", factorToBits: 8e3 },
  { id: "mb", name: "Megabyte", symbol: "MB", category: "Decimal (SI)", factorToBits: 8e6 },
  { id: "gb", name: "Gigabyte", symbol: "GB", category: "Decimal (SI)", factorToBits: 8e9 },
  { id: "tb", name: "Terabyte", symbol: "TB", category: "Decimal (SI)", factorToBits: 8e12 },
  { id: "pb", name: "Petabyte", symbol: "PB", category: "Decimal (SI)", factorToBits: 8e15 },

  // Binary IEC (base 1,024)
  { id: "kib", name: "Kibibyte", symbol: "KiB", category: "Binary (IEC)", factorToBits: 8 * 1024 },
  { id: "mib", name: "Mebibyte", symbol: "MiB", category: "Binary (IEC)", factorToBits: 8 * 1024 ** 2 },
  { id: "gib", name: "Gibibyte", symbol: "GiB", category: "Binary (IEC)", factorToBits: 8 * 1024 ** 3 },
  { id: "tib", name: "Tebibyte", symbol: "TiB", category: "Binary (IEC)", factorToBits: 8 * 1024 ** 4 },
];

export function getDataStorageUnit(unitId: string): DataStorageUnit | undefined {
  return DATA_STORAGE_UNITS.find((unit) => unit.id === unitId);
}

export function convertDataStorage(
  value: number,
  fromUnitId: string,
  toUnitId: string,
): number | null {
  if (!Number.isFinite(value) || value < 0) {
    return null;
  }

  const fromUnit = getDataStorageUnit(fromUnitId);
  const toUnit = getDataStorageUnit(toUnitId);

  if (!fromUnit || !toUnit) {
    return null;
  }

  const valueInBits = value * fromUnit.factorToBits;
  const result = valueInBits / toUnit.factorToBits;

  return Number.isFinite(result) ? result : null;
}

export function formatDataStorageValue(value: number | null): string {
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
