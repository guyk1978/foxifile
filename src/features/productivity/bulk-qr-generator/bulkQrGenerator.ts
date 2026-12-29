import JSZip from "jszip";
import {
  generateQrPngDataUrl,
  type QrExportOptions,
} from "../qr-code-generator/exportQrCode";

export type BulkQrSourceRow = {
  id: number;
  values: string[];
};

export type BulkQrItem = {
  id: number;
  label: string;
  content: string;
  fileName: string;
};

export type BulkQrWorkbook = {
  sheetNames: string[];
  rowsBySheet: Record<string, string[][]>;
};

export type BulkQrBuildResult = {
  items: BulkQrItem[];
  skippedRows: number;
};

export type BulkQrProgress = {
  completed: number;
  total: number;
};

const DEFAULT_LABEL = "QR code";

function cellToString(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }

  return String(value);
}

export function parseBulkQrText(value: string): string[] {
  return value
    .replace(/^\uFEFF/, "")
    .split(/\r\n|\n|\r/)
    .filter((line) => line.trim().length > 0);
}

export async function readBulkQrWorkbook(
  file: File
): Promise<BulkQrWorkbook> {
  const XLSX = await import("xlsx");
  const buffer = await file.arrayBuffer();

  const workbook = XLSX.read(buffer, {
    type: "array",
    raw: false,
    cellDates: false,
  });

  const rowsBySheet: Record<string, string[][]> = {};

  for (const sheetName of workbook.SheetNames) {
    const worksheet = workbook.Sheets[sheetName];

    if (!worksheet) {
      rowsBySheet[sheetName] = [];
      continue;
    }

    const rows = XLSX.utils.sheet_to_json<unknown[]>(worksheet, {
      header: 1,
      defval: "",
      blankrows: false,
      raw: false,
    });

    rowsBySheet[sheetName] = rows.map((row) =>
      row.map(cellToString)
    );
  }

  return {
    sheetNames: [...workbook.SheetNames],
    rowsBySheet,
  };
}

export function getBulkQrColumnOptions(
  rows: string[][]
): Array<{ value: number; label: string }> {
  const headers = rows[0] ?? [];
  const columnCount = Math.max(
    headers.length,
    ...rows.map((row) => row.length),
    0
  );

  return Array.from({ length: columnCount }, (_, index) => {
    const header = headers[index]?.trim();

    return {
      value: index,
      label: header || `Column ${index + 1}`,
    };
  });
}

export function buildBulkQrItems(
  rows: string[][],
  contentColumn: number,
  labelColumn: number | null
): BulkQrBuildResult {
  const dataRows = rows.slice(1);
  const items: BulkQrItem[] = [];
  let skippedRows = 0;

  dataRows.forEach((row, index) => {
    const content = row[contentColumn] ?? "";

    if (!content.trim()) {
      skippedRows += 1;
      return;
    }

    const rawLabel =
      labelColumn === null ? "" : row[labelColumn] ?? "";

    const label = rawLabel.trim() || `${DEFAULT_LABEL} ${items.length + 1}`;

    items.push({
      id: index + 1,
      label,
      content,
      fileName: "",
    });
  });

  const usedNames = new Map<string, number>();

  for (const item of items) {
    const baseName = sanitizeBulkQrFileName(item.label);
    const count = (usedNames.get(baseName.toLowerCase()) ?? 0) + 1;

    usedNames.set(baseName.toLowerCase(), count);

    const suffix = count > 1 ? `-${count}` : "";
    item.fileName = `${baseName}${suffix}.png`;
  }

  return {
    items,
    skippedRows,
  };
}

export function sanitizeBulkQrFileName(value: string): string {
  const cleaned = value
    .normalize("NFKC")
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, "-")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[.\- ]+|[.\- ]+$/g, "")
    .slice(0, 100);

  return cleaned || "qr-code";
}

function dataUrlToBlob(dataUrl: string): Blob {
  const separatorIndex = dataUrl.indexOf(",");

  if (separatorIndex < 0) {
    throw new Error("INVALID_QR_DATA_URL");
  }

  const metadata = dataUrl.slice(0, separatorIndex);
  const encoded = dataUrl.slice(separatorIndex + 1);

  if (!metadata.includes("base64")) {
    throw new Error("UNSUPPORTED_QR_DATA_URL");
  }

  const binary = atob(encoded);
  const bytes = new Uint8Array(binary.length);

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }

  return new Blob([bytes], { type: "image/png" });
}

export async function generateBulkQrZip(
  items: BulkQrItem[],
  options: QrExportOptions,
  onProgress?: (progress: BulkQrProgress) => void
): Promise<Blob> {
  const zip = new JSZip();
  const folder = zip.folder("qr-codes");

  if (!folder) {
    throw new Error("ZIP_FOLDER_CREATION_FAILED");
  }

  for (let index = 0; index < items.length; index += 1) {
    const item = items[index];

    try {
      const dataUrl = await generateQrPngDataUrl(
        item.content,
        options
      );

      folder.file(item.fileName, dataUrlToBlob(dataUrl));
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "UNKNOWN_ERROR";

      folder.file(
        `${sanitizeBulkQrFileName(item.label)}-${item.id}-error.txt`,
        `QR generation failed.\n${message}`
      );
    }

    onProgress?.({
      completed: index + 1,
      total: items.length,
    });
  }

  return zip.generateAsync({
    type: "blob",
    compression: "DEFLATE",
    compressionOptions: { level: 6 },
  });
}

export function downloadBulkQrBlob(
  blob: Blob,
  fileName: string
): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = fileName;
  anchor.style.display = "none";

  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

export async function generateBulkQrPreview(
  item: BulkQrItem,
  options: QrExportOptions
): Promise<string> {
  return generateQrPngDataUrl(item.content, options);
}