
import type {
  CollageImageState,
  CollageShape,
  CollageSnapshot,
} from "./imageCollageHistory";

export type CollageOutputFormat = "png" | "jpeg" | "webp";

export type CollageImageSource = {
  id: string;
  source: CanvasImageSource;
};

export type CollageRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export const MAX_COLLAGE_OUTPUT_PIXELS = 100_000_000;
export const MAX_COLLAGE_CANVAS_DIMENSION = 32_767;

const FORMAT_MIME_TYPES: Record<CollageOutputFormat, string> = {
  png: "image/png",
  jpeg: "image/jpeg",
  webp: "image/webp",
};

function getSourceDimensions(source: CanvasImageSource): {
  width: number;
  height: number;
} {
  const image = source as CanvasImageSource & {
    width?: number;
    height?: number;
    naturalWidth?: number;
    naturalHeight?: number;
    videoWidth?: number;
    videoHeight?: number;
  };

  const width =
    image.naturalWidth || image.videoWidth || image.width || 0;
  const height =
    image.naturalHeight || image.videoHeight || image.height || 0;

  if (width <= 0 || height <= 0) {
    throw new Error("An image has invalid dimensions.");
  }

  return { width, height };
}

function createShapePath(
  shape: CollageShape,
  width: number,
  height: number,
): Path2D {
  const path = new Path2D();
  const halfWidth = width / 2;
  const halfHeight = height / 2;

  switch (shape) {
    case "circle": {
      path.ellipse(0, 0, halfWidth, halfHeight, 0, 0, Math.PI * 2);
      break;
    }

    case "triangle": {
      path.moveTo(0, -halfHeight);
      path.lineTo(halfWidth, halfHeight);
      path.lineTo(-halfWidth, halfHeight);
      path.closePath();
      break;
    }

    case "diamond": {
      path.moveTo(0, -halfHeight);
      path.lineTo(halfWidth, 0);
      path.lineTo(0, halfHeight);
      path.lineTo(-halfWidth, 0);
      path.closePath();
      break;
    }

    case "hexagon": {
      for (let index = 0; index < 6; index += 1) {
        const angle = (Math.PI / 3) * index - Math.PI / 2;
        const x = Math.cos(angle) * halfWidth;
        const y = Math.sin(angle) * halfHeight;

        if (index === 0) path.moveTo(x, y);
        else path.lineTo(x, y);
      }

      path.closePath();
      break;
    }

    case "star": {
      for (let index = 0; index < 10; index += 1) {
        const angle = (Math.PI / 5) * index - Math.PI / 2;
        const radius = index % 2 === 0 ? 1 : 0.45;
        const x = Math.cos(angle) * halfWidth * radius;
        const y = Math.sin(angle) * halfHeight * radius;

        if (index === 0) path.moveTo(x, y);
        else path.lineTo(x, y);
      }

      path.closePath();
      break;
    }

    case "heart": {
      path.moveTo(0, halfHeight * 0.9);
      path.bezierCurveTo(
        -halfWidth * 1.15,
        halfHeight * 0.15,
        -halfWidth * 1.05,
        -halfHeight * 0.8,
        -halfWidth * 0.45,
        -halfHeight * 0.8,
      );
      path.bezierCurveTo(
        -halfWidth * 0.12,
        -halfHeight * 0.8,
        0,
        -halfHeight * 0.45,
        0,
        -halfHeight * 0.3,
      );
      path.bezierCurveTo(
        0,
        -halfHeight * 0.45,
        halfWidth * 0.12,
        -halfHeight * 0.8,
        halfWidth * 0.45,
        -halfHeight * 0.8,
      );
      path.bezierCurveTo(
        halfWidth * 1.05,
        -halfHeight * 0.8,
        halfWidth * 1.15,
        halfHeight * 0.15,
        0,
        halfHeight * 0.9,
      );
      path.closePath();
      break;
    }

    case "square":
    default: {
      path.rect(-halfWidth, -halfHeight, width, height);
      break;
    }
  }

  return path;
}

export function calculateGridLayout(
  count: number,
  canvasWidth: number,
  canvasHeight: number,
  gap: number,
  templateId = "uniform",
): CollageRect[] {
  if (count <= 0) return [];

  const safeGap = Math.max(0, gap);
  const aspectRatio = canvasWidth / Math.max(1, canvasHeight);

  let columns = Math.ceil(Math.sqrt(count * aspectRatio));
  columns = Math.max(1, Math.min(columns, count));

  if (templateId === "wide") {
    columns = Math.min(count, Math.max(columns, 2));
  } else if (templateId === "tall") {
    columns = Math.max(1, Math.floor(columns * 0.75));
  }

  const rows = Math.ceil(count / columns);
  const cellWidth =
    (canvasWidth - safeGap * (columns + 1)) / columns;
  const cellHeight =
    (canvasHeight - safeGap * (rows + 1)) / rows;

  return Array.from({ length: count }, (_, index) => {
    const column = index % columns;
    const row = Math.floor(index / columns);

    return {
      x: safeGap + column * (cellWidth + safeGap),
      y: safeGap + row * (cellHeight + safeGap),
      width: cellWidth,
      height: cellHeight,
    };
  });
}

export function applyGridLayout(
  images: CollageImageState[],
  canvasWidth: number,
  canvasHeight: number,
  gap: number,
  templateId: string,
): CollageImageState[] {
  const positions = calculateGridLayout(
    images.length,
    canvasWidth,
    canvasHeight,
    gap,
    templateId,
  );

  return images.map((image, index) => ({
    ...image,
    ...positions[index],
  }));
}

function drawCollageImage(
  context: CanvasRenderingContext2D,
  image: CollageImageState,
  source: CanvasImageSource,
): void {
  const { width: sourceWidth, height: sourceHeight } =
    getSourceDimensions(source);

  const width = Math.max(1, image.width);
  const height = Math.max(1, image.height);
  const scale = Math.max(0.01, image.imageScale);

  const coverScale = Math.max(
    width / sourceWidth,
    height / sourceHeight,
  );

  const drawWidth = sourceWidth * coverScale * scale;
  const drawHeight = sourceHeight * coverScale * scale;

  const path = createShapePath(image.shape, width, height);

  context.save();
  context.translate(
    image.x + width / 2,
    image.y + height / 2,
  );

  context.beginPath();
  context.clip(path);

  context.save();
  context.rotate((image.rotation * Math.PI) / 180);

  context.drawImage(
    source,
    -drawWidth / 2 + image.imageOffsetX * Math.max(0, drawWidth - width) / 2,
    -drawHeight / 2 + image.imageOffsetY * Math.max(0, drawHeight - height) / 2,
    drawWidth,
    drawHeight,
  );

  context.restore();

  if (image.borderWidth > 0) {
    context.beginPath();
    context.strokeStyle = image.borderColor;
    context.lineWidth = image.borderWidth;
    context.lineJoin = "round";
    context.stroke(path);
  }

  context.restore();
}

export function renderCollage(
  context: CanvasRenderingContext2D,
  snapshot: CollageSnapshot,
  sources: CollageImageSource[],
): void {
  const sourceMap = new Map(
    sources.map((item) => [item.id, item.source]),
  );

  context.clearRect(
    0,
    0,
    snapshot.canvasWidth,
    snapshot.canvasHeight,
  );

  context.fillStyle = snapshot.backgroundColor;
  context.fillRect(
    0,
    0,
    snapshot.canvasWidth,
    snapshot.canvasHeight,
  );

  for (const image of snapshot.images) {
    const source = sourceMap.get(image.id);

    if (!source) {
      throw new Error(`Missing image source: ${image.id}`);
    }

    drawCollageImage(context, image, source);
  }
}

export function createCollageCanvas(
  snapshot: CollageSnapshot,
  sources: CollageImageSource[],
): HTMLCanvasElement {
  const { canvasWidth, canvasHeight } = snapshot;

  if (
    !Number.isFinite(canvasWidth) ||
    !Number.isFinite(canvasHeight) ||
    canvasWidth <= 0 ||
    canvasHeight <= 0 ||
    canvasWidth > MAX_COLLAGE_CANVAS_DIMENSION ||
    canvasHeight > MAX_COLLAGE_CANVAS_DIMENSION ||
    canvasWidth * canvasHeight > MAX_COLLAGE_OUTPUT_PIXELS
  ) {
    throw new Error("The requested canvas dimensions are too large or invalid.");
  }

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(canvasWidth);
  canvas.height = Math.round(canvasHeight);

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Could not initialize the canvas renderer.");
  }

  renderCollage(context, snapshot, sources);

  return canvas;
}

export function canvasToBlob(
  canvas: HTMLCanvasElement,
  format: CollageOutputFormat,
  quality: number,
): Promise<Blob> {
  const mimeType = FORMAT_MIME_TYPES[format];
  const safeQuality = Math.min(1, Math.max(0, quality));

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Could not create the output image."));
          return;
        }

        if (blob.type !== mimeType) {
          reject(new Error(`The ${format.toUpperCase()} format is not supported.`));
          return;
        }

        resolve(blob);
      },
      mimeType,
      format === "png" ? undefined : safeQuality,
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

  return safe || "image-collage";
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
