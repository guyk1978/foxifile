import type {
  TextLayer,
  TextOutputFormat,
} from "./AddTextToImageWorkspace";

export const MAX_OUTPUT_PIXELS = 100_000_000;
export const MAX_CANVAS_DIMENSION = 32_767;
export const PREVIEW_MAX_DIMENSION = 1_200;

export function getPreviewScale(width: number, height: number): number {
  return Math.min(1, PREVIEW_MAX_DIMENSION / Math.max(width, height));
}

export function getFontString(layer: TextLayer): string {
  const style = layer.italic ? "italic " : "";
  const weight = layer.bold ? "700 " : "400 ";
  return `${style}${weight}${Math.max(1, layer.fontSize)}px "${layer.fontFamily}"`;
}

function roundedRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): void {
  const r = Math.max(0, Math.min(radius, width / 2, height / 2));

  context.beginPath();
  context.moveTo(x + r, y);
  context.lineTo(x + width - r, y);
  context.quadraticCurveTo(x + width, y, x + width, y + r);
  context.lineTo(x + width, y + height - r);
  context.quadraticCurveTo(
    x + width,
    y + height,
    x + width - r,
    y + height,
  );
  context.lineTo(x + r, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - r);
  context.lineTo(x, y + r);
  context.quadraticCurveTo(x, y, x + r, y);
  context.closePath();
}

function splitLongWord(
  context: CanvasRenderingContext2D,
  word: string,
  maxWidth: number,
): string[] {
  const parts: string[] = [];
  let current = "";

  for (const character of word) {
    const candidate = current + character;

    if (current && context.measureText(candidate).width > maxWidth) {
      parts.push(current);
      current = character;
    } else {
      current = candidate;
    }
  }

  if (current) parts.push(current);
  return parts;
}

function wrapParagraph(
  context: CanvasRenderingContext2D,
  paragraph: string,
  maxWidth: number,
): string[] {
  if (!paragraph) return [""];

  const words = paragraph.split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    if (context.measureText(word).width > maxWidth) {
      if (current) {
        lines.push(current);
        current = "";
      }

      const parts = splitLongWord(context, word, maxWidth);
      if (parts.length > 1) {
        lines.push(...parts.slice(0, -1));
      }
      current = parts[parts.length - 1] ?? "";
      continue;
    }

    const candidate = current ? `${current} ${word}` : word;

    if (current && context.measureText(candidate).width > maxWidth) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }

  if (current) lines.push(current);
  return lines.length ? lines : [""];
}

export function measureTextLines(
  context: CanvasRenderingContext2D,
  layer: TextLayer,
): string[] {
  context.save();
  context.font = getFontString(layer);

  const padding = layer.background.enabled
    ? Math.max(0, layer.background.padding)
    : 0;

  const availableWidth = Math.max(1, layer.width - padding * 2);
  const paragraphs = layer.text.replace(/\r\n/g, "\n").split("\n");
  const lines = paragraphs.flatMap((paragraph) =>
    wrapParagraph(context, paragraph, availableWidth),
  );

  context.restore();
  return lines.length ? lines : [""];
}

export function getTextLayerHeight(
  context: CanvasRenderingContext2D,
  layer: TextLayer,
): number {
  const lines = measureTextLines(context, layer);
  const lineHeight = Math.max(1, layer.fontSize * layer.lineSpacing);
  const padding = layer.background.enabled
    ? Math.max(0, layer.background.padding)
    : 0;

  return Math.max(
    layer.height,
    lines.length * lineHeight + padding * 2,
  );
}

export function drawTextLayer(
  context: CanvasRenderingContext2D,
  layer: TextLayer,
): void {
  if (!layer.text) return;

  const width = Math.max(1, layer.width);
  const height = Math.max(1, getTextLayerHeight(context, layer));
  const centerX = layer.x + width / 2;
  const centerY = layer.y + height / 2;

  context.save();
  context.globalAlpha = Math.max(0, Math.min(1, layer.opacity / 100));
  context.translate(centerX, centerY);
  context.rotate((layer.rotation * Math.PI) / 180);
  context.translate(-width / 2, -height / 2);

  if (layer.background.enabled) {
    context.save();
    context.globalAlpha *= Math.max(
      0,
      Math.min(1, layer.background.opacity / 100),
    );
    context.fillStyle = layer.background.color;
    roundedRect(
      context,
      0,
      0,
      width,
      height,
      layer.background.radius,
    );
    context.fill();
    context.restore();
  }

  const padding = layer.background.enabled
    ? Math.max(0, layer.background.padding)
    : 0;

  const lines = measureTextLines(context, layer);
  const lineHeight = Math.max(1, layer.fontSize * layer.lineSpacing);
  const availableWidth = Math.max(1, width - padding * 2);
  const textDirection = layer.direction;

  context.font = getFontString(layer);
  context.textAlign = layer.alignment;
  context.textBaseline = "top";
  context.direction = textDirection;
  context.fillStyle = layer.color;
  context.lineJoin = "round";

  let textX = padding;
  if (layer.alignment === "center") {
    textX = width / 2;
  } else if (layer.alignment === "right") {
    textX = width - padding;
  }

  const textBlockHeight = lines.length * lineHeight;
  const startY = Math.max(
    padding,
    (height - textBlockHeight) / 2,
  );

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const y = startY + index * lineHeight;

    if (layer.shadow.enabled) {
      context.save();
      context.shadowColor = layer.shadow.color;
      context.shadowBlur = Math.max(0, layer.shadow.blur);
      context.shadowOffsetX = layer.shadow.offsetX;
      context.shadowOffsetY = layer.shadow.offsetY;
      context.globalAlpha *= Math.max(
        0,
        Math.min(1, layer.shadow.opacity / 100),
      );
      context.fillText(line, textX, y, availableWidth);
      context.restore();
    }

    if (layer.outline.enabled && layer.outline.width > 0) {
      context.save();
      context.strokeStyle = layer.outline.color;
      context.lineWidth = layer.outline.width * 2;
      context.strokeText(line, textX, y, availableWidth);
      context.restore();
    }

    context.fillText(line, textX, y, availableWidth);

    if (layer.underline) {
      const measuredWidth = Math.min(
        availableWidth,
        context.measureText(line).width,
      );

      let underlineX = textX;
      if (layer.alignment === "center") {
        underlineX -= measuredWidth / 2;
      } else if (layer.alignment === "right") {
        underlineX -= measuredWidth;
      }

      const underlineY = y + Math.max(1, layer.fontSize * 1.08);
      context.save();
      context.strokeStyle = layer.color;
      context.lineWidth = Math.max(1, layer.fontSize / 16);
      context.beginPath();
      context.moveTo(underlineX, underlineY);
      context.lineTo(underlineX + measuredWidth, underlineY);
      context.stroke();
      context.restore();
    }
  }

  context.restore();
}

export function renderTextImage(
  canvas: HTMLCanvasElement,
  source: ImageBitmap,
  layers: TextLayer[],
  preview: boolean,
  opaqueBackground = false,
): void {
  const scale = preview
    ? getPreviewScale(source.width, source.height)
    : 1;

  const width = Math.max(1, Math.round(source.width * scale));
  const height = Math.max(1, Math.round(source.height * scale));

  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d", { alpha: true });
  if (!context) {
    throw new Error("Your browser could not render the image.");
  }

  context.clearRect(0, 0, width, height);

  if (opaqueBackground) {
    context.fillStyle = "#FFFFFF";
    context.fillRect(0, 0, width, height);
  }

  context.drawImage(source, 0, 0, width, height);

  if (scale !== 1) {
    context.save();
    context.scale(scale, scale);
  }

  for (const layer of layers) {
    drawTextLayer(context, layer);
  }

  if (scale !== 1) {
    context.restore();
  }
}

export function canvasToBlob(
  canvas: HTMLCanvasElement,
  format: TextOutputFormat,
  quality: number,
): Promise<Blob> {
  const mimeType =
    format === "jpeg"
      ? "image/jpeg"
      : format === "webp"
        ? "image/webp"
        : "image/png";

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("The image could not be exported."));
          return;
        }

        if (blob.type !== mimeType) {
          reject(new Error("This image format is not supported by your browser."));
          return;
        }

        resolve(blob);
      },
      mimeType,
      format === "png" ? undefined : Math.max(0.1, Math.min(1, quality)),
    );
  });
}

export function getSafeBaseName(filename: string): string {
  const withoutExtension = filename.replace(/\.[^.]+$/, "");
  const safe = withoutExtension
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, "-")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  return safe.slice(0, 100) || "image";
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = "none";

  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
}
