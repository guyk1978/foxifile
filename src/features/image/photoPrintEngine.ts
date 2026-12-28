import { PDFDocument, rgb } from "pdf-lib";
import { saveBrandedPdf } from "@/lib/branding/pdf-branding";
import { getImageSourceBlob } from "./imageFileDecoder";

export type PhotoPaper = "a4" | "a5" | "letter";
export type PhotoOrientation = "portrait" | "landscape";
export type PhotoFit = "fit" | "fill";

export type PhotoPrintSettings = {
  paper: PhotoPaper;
  orientation: PhotoOrientation;
  photosPerPage: 1 | 2 | 4 | 6 | 9 | 12 | 16;
  marginMm: number;
  spacingMm: number;
  fit: PhotoFit;
  backgroundColor: string;
};

const PAPER_SIZES: Record<PhotoPaper, [number, number]> = {
  a4: [210, 297],
  a5: [148, 210],
  letter: [215.9, 279.4],
};

const PT_PER_MM = 72 / 25.4;

function getPageSize(settings: PhotoPrintSettings): [number, number] {
  const [shortSide, longSide] = PAPER_SIZES[settings.paper];
  const mm =
    settings.orientation === "portrait"
      ? [shortSide, longSide]
      : [longSide, shortSide];

  return [mm[0] * PT_PER_MM, mm[1] * PT_PER_MM];
}

function getGrid(count: PhotoPrintSettings["photosPerPage"], orientation: PhotoOrientation) {
  const portrait: Record<number, [number, number]> = {
    1: [1, 1],
    2: [1, 2],
    4: [2, 2],
    6: [2, 3],
    9: [3, 3],
    12: [3, 4],
    16: [4, 4],
  };

  const landscape: Record<number, [number, number]> = {
    1: [1, 1],
    2: [2, 1],
    4: [2, 2],
    6: [3, 2],
    9: [3, 3],
    12: [4, 3],
    16: [4, 4],
  };

  return (orientation === "portrait" ? portrait : landscape)[count];
}

async function createCellImage(
  file: File,
  width: number,
  height: number,
  fit: PhotoFit,
  backgroundColor: string,
): Promise<Uint8Array> {
  const source = await getImageSourceBlob(file);
  const bitmap = await createImageBitmap(source);

  try {
    const canvas = document.createElement("canvas");
    const scale = 2;
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));

    const context = canvas.getContext("2d");
    if (!context) throw new Error("Could not prepare an image for the PDF.");

    context.fillStyle = /^#[0-9a-f]{6}$/i.test(backgroundColor) ? backgroundColor : "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);

    const sourceRatio = bitmap.width / bitmap.height;
    const targetRatio = canvas.width / canvas.height;

    if (fit === "fit") {
      const drawWidth =
        sourceRatio > targetRatio
          ? canvas.width
          : canvas.height * sourceRatio;
      const drawHeight =
        sourceRatio > targetRatio
          ? canvas.width / sourceRatio
          : canvas.height;

      context.drawImage(
        bitmap,
        (canvas.width - drawWidth) / 2,
        (canvas.height - drawHeight) / 2,
        drawWidth,
        drawHeight,
      );
    } else {
      let sx = 0;
      let sy = 0;
      let sw = bitmap.width;
      let sh = bitmap.height;

      if (sourceRatio > targetRatio) {
        sw = bitmap.height * targetRatio;
        sx = (bitmap.width - sw) / 2;
      } else {
        sh = bitmap.width / targetRatio;
        sy = (bitmap.height - sh) / 2;
      }

      context.drawImage(
        bitmap,
        sx,
        sy,
        sw,
        sh,
        0,
        0,
        canvas.width,
        canvas.height,
      );
    }

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (result) => result ? resolve(result) : reject(new Error("Image conversion failed.")),
        "image/png",
      );
    });

    return new Uint8Array(await blob.arrayBuffer());
  } finally {
    bitmap.close();
  }
}

export async function createPhotoPrintPdf(
  files: File[],
  settings: PhotoPrintSettings,
): Promise<Uint8Array> {
  if (!files.length) throw new Error("Add at least one photo before creating the PDF.");

  const pdf = await PDFDocument.create();
  const [pageWidth, pageHeight] = getPageSize(settings);
  const [columns, rows] = getGrid(settings.photosPerPage, settings.orientation);

  const margin = settings.marginMm * PT_PER_MM;
  const spacing = settings.spacingMm * PT_PER_MM;
  const cellWidth =
    (pageWidth - margin * 2 - spacing * (columns - 1)) / columns;
  const cellHeight =
    (pageHeight - margin * 2 - spacing * (rows - 1)) / rows;

  if (cellWidth <= 0 || cellHeight <= 0) {
    throw new Error("The selected margins and spacing are too large for this paper size.");
  }

  for (let start = 0; start < files.length; start += settings.photosPerPage) {
    const page = pdf.addPage([pageWidth, pageHeight]);
    const hex = /^#[0-9a-f]{6}$/i.test(settings.backgroundColor) ? settings.backgroundColor : "#ffffff";
    const red = parseInt(hex.slice(1, 3), 16) / 255;
    const green = parseInt(hex.slice(3, 5), 16) / 255;
    const blue = parseInt(hex.slice(5, 7), 16) / 255;
    page.drawRectangle({
      x: 0,
      y: 0,
      width: pageWidth,
      height: pageHeight,
      color: rgb(red, green, blue),
    });
    const pageFiles = files.slice(start, start + settings.photosPerPage);

    for (let index = 0; index < pageFiles.length; index++) {
      const column = index % columns;
      const row = Math.floor(index / columns);
      const x = margin + column * (cellWidth + spacing);
      const y = pageHeight - margin - (row + 1) * cellHeight - row * spacing;

      const imageBytes = await createCellImage(
        pageFiles[index],
        cellWidth,
        cellHeight,
        settings.fit,
        settings.backgroundColor,
      );
      const image = await pdf.embedPng(imageBytes);

      page.drawImage(image, {
        x,
        y,
        width: cellWidth,
        height: cellHeight,
      });
    }
  }

  return saveBrandedPdf(pdf);
}