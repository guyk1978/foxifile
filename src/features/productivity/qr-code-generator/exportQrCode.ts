import QRCode from "qrcode";

export type QrErrorCorrection = "L" | "M" | "Q" | "H";

export interface QrExportOptions {
  width: number;
  margin: number;
  errorCorrectionLevel: QrErrorCorrection;
  foreground: string;
  background: string;
}

export const QR_DOWNLOAD_SIZES = [256, 512, 1024, 2048] as const;

export const DEFAULT_QR_EXPORT_OPTIONS: QrExportOptions = {
  width: 512,
  margin: 4,
  errorCorrectionLevel: "M",
  foreground: "#000000",
  background: "#FFFFFF",
};

function getQrOptions(options: QrExportOptions) {
  return {
    width: options.width,
    margin: options.margin,
    errorCorrectionLevel: options.errorCorrectionLevel,
    color: {
      dark: options.foreground,
      light: options.background,
    },
  };
}

export async function generateQrPngDataUrl(
  content: string,
  options: QrExportOptions = DEFAULT_QR_EXPORT_OPTIONS,
): Promise<string> {
  if (!content) {
    throw new Error("QR_CONTENT_EMPTY");
  }

  return QRCode.toDataURL(content, {
    ...getQrOptions(options),
    type: "image/png",
  });
}

export async function generateQrSvg(
  content: string,
  options: QrExportOptions = DEFAULT_QR_EXPORT_OPTIONS,
): Promise<string> {
  if (!content) {
    throw new Error("QR_CONTENT_EMPTY");
  }

  return QRCode.toString(content, {
    ...getQrOptions(options),
    type: "svg",
  });
}

function triggerDownload(blob: Blob, filename: string): void {
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = objectUrl;
  anchor.download = filename;
  anchor.style.display = "none";

  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  URL.revokeObjectURL(objectUrl);
}

export async function downloadQrPng(
  content: string,
  options: QrExportOptions,
  filename = "foxifile-qr-code.png",
): Promise<void> {
  const dataUrl = await generateQrPngDataUrl(content, options);
  const response = await fetch(dataUrl);
  const blob = await response.blob();

  triggerDownload(blob, filename);
}

export async function downloadQrSvg(
  content: string,
  options: QrExportOptions,
  filename = "foxifile-qr-code.svg",
): Promise<void> {
  const svg = await generateQrSvg(content, options);
  const blob = new Blob([svg], {
    type: "image/svg+xml;charset=utf-8",
  });

  triggerDownload(blob, filename);
}

export async function copyQrPngToClipboard(
  content: string,
  options: QrExportOptions,
): Promise<boolean> {
  if (
    !navigator.clipboard ||
    typeof ClipboardItem === "undefined" ||
    typeof navigator.clipboard.write !== "function"
  ) {
    return false;
  }

  const dataUrl = await generateQrPngDataUrl(content, options);
  const response = await fetch(dataUrl);
  const blob = await response.blob();

  await navigator.clipboard.write([
    new ClipboardItem({ "image/png": blob }),
  ]);

  return true;
}