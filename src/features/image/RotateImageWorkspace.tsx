"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import styles from "./RotateImageWorkspace.module.css";
import JSZip from "jszip";
import { getImageSourceBlob } from "./imageFileDecoder";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getRelatedTools } from "@/config/tools";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import useLocalization from "@/features/localization/useLocalization";
import { getToolContent } from "@/features/localization/tool-content";

const MAX_OUTPUT_PIXELS = 100_000_000;
const MAX_CANVAS_DIMENSION = 32_767;
const PREVIEW_MAX_DIMENSION = 760;

type Translate = ReturnType<typeof useLocalization>["t"];

type CanvasMode = "expand" | "original";
type BackgroundMode = "transparent" | "white" | "custom";
type OutputFormat = "png" | "jpeg" | "webp";

type RenderOptions = {
  rotation: number;
  flipHorizontal: boolean;
  flipVertical: boolean;
  canvasMode: CanvasMode;
  backgroundMode: BackgroundMode;
  backgroundColor: string;
};

type RotateImageItem = {
  id: string;
  file: File;
  bitmap: ImageBitmap;
  rotation: number;
  selected: boolean;
};

type OutputDimensions = {
  width: number;
  height: number;
};

function normalizeAngle(angle: number): number {
  const normalized = ((angle % 360) + 360) % 360;
  return normalized > 180 ? normalized - 360 : normalized;
}

function getOutputDimensions(
  sourceWidth: number,
  sourceHeight: number,
  rotation: number,
  canvasMode: CanvasMode,
): OutputDimensions {
  if (canvasMode === "original") {
    return { width: sourceWidth, height: sourceHeight };
  }

  const radians = (normalizeAngle(rotation) * Math.PI) / 180;
  const cosine = Math.abs(Math.cos(radians));
  const sine = Math.abs(Math.sin(radians));

  const width = Math.ceil(sourceWidth * cosine + sourceHeight * sine - 0.000001);
  const height = Math.ceil(sourceWidth * sine + sourceHeight * cosine - 0.000001);

  return {
    width: Math.max(1, width),
    height: Math.max(1, height),
  };
}

function getBackgroundColor(
  options: RenderOptions,
  format: OutputFormat,
): string | null {
  if (options.backgroundMode === "white") return "#ffffff";
  if (options.backgroundMode === "custom") return options.backgroundColor;
  return format === "jpeg" ? "#ffffff" : null;
}

function drawTransformedImage(
  canvas: HTMLCanvasElement,
  bitmap: ImageBitmap,
  options: RenderOptions,
  format: OutputFormat,
  preview: boolean,
  t: Translate,
): OutputDimensions {
  const dimensions = getOutputDimensions(
    bitmap.width,
    bitmap.height,
    options.rotation,
    options.canvasMode,
  );

  const scale = preview
    ? Math.min(
        1,
        PREVIEW_MAX_DIMENSION / Math.max(dimensions.width, dimensions.height),
      )
    : 1;

  const canvasWidth = Math.max(1, Math.round(dimensions.width * scale));
  const canvasHeight = Math.max(1, Math.round(dimensions.height * scale));

  canvas.width = canvasWidth;
  canvas.height = canvasHeight;

  const context = canvas.getContext("2d", { alpha: true });
  if (!context) {
    throw new Error(t("rotateImage.browserRenderError"));
  }

  context.clearRect(0, 0, canvasWidth, canvasHeight);

  const background = getBackgroundColor(options, format);
  if (background) {
    context.fillStyle = background;
    context.fillRect(0, 0, canvasWidth, canvasHeight);
  }

  context.save();
  context.translate(canvasWidth / 2, canvasHeight / 2);
  context.scale(scale, scale);
  context.rotate((normalizeAngle(options.rotation) * Math.PI) / 180);
  context.scale(
    options.flipHorizontal ? -1 : 1,
    options.flipVertical ? -1 : 1,
  );
  context.drawImage(bitmap, -bitmap.width / 2, -bitmap.height / 2);
  context.restore();

  return dimensions;
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  format: OutputFormat,
  quality: number,
  t: Translate,
): Promise<Blob> {
  const mime =
    format === "jpeg"
      ? "image/jpeg"
      : format === "webp"
        ? "image/webp"
        : "image/png";

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob || blob.type !== mime) {
          reject(
            new Error(
              t("rotateImage.exportUnsupported", {
                format: format.toUpperCase(),
              }),
            ),
          );
          return;
        }
        resolve(blob);
      },
      mime,
      format === "png" ? undefined : quality / 100,
    );
  });
}

function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function getBaseName(filename: string): string {
  const lastDot = filename.lastIndexOf(".");
  return lastDot > 0 ? filename.slice(0, lastDot) : filename;
}

function formatNumber(value: number): string {
  return value.toLocaleString();
}

function isSupportedImageFile(file: File): boolean {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";

  return (
    file.type.startsWith("image/") ||
    extension === "heic" ||
    extension === "heif"
  );
}

function RotateImageThumbnail({ bitmap }: { bitmap: ImageBitmap }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const size = 64;
    const scale = Math.min(size / bitmap.width, size / bitmap.height);

    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));

    canvas.width = size;
    canvas.height = size;
    context.clearRect(0, 0, size, size);
    context.drawImage(
      bitmap,
      (size - width) / 2,
      (size - height) / 2,
      width,
      height,
    );
  }, [bitmap]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={styles.thumbnail}
    />
  );
}

export default function RotateImageWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "rotate-image");
  const { setHasFiles, setOpenFilePicker, header } = useToolFileState();

  const inputRef = useRef<HTMLInputElement>(null);
  const initialInputRef = useRef<HTMLInputElement>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const bitmapRef = useRef<ImageBitmap | null>(null);
  const itemsRef = useRef<RotateImageItem[]>([]);
  const loadSequenceRef = useRef(0);
  const isLoadingFilesRef = useRef(false);

  const [file, setFile] = useState<File | null>(null);
  const [imageReady, setImageReady] = useState(false);
  const [items, setItems] = useState<RotateImageItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [rotation, setRotation] = useState(0);
  const [flipHorizontal, setFlipHorizontal] = useState(false);
  const [flipVertical, setFlipVertical] = useState(false);
  const [canvasMode, setCanvasMode] = useState<CanvasMode>("expand");
  const [backgroundMode, setBackgroundMode] =
    useState<BackgroundMode>("transparent");
  const [backgroundColor, setBackgroundColor] = useState("#ffffff");
  const [format, setFormat] = useState<OutputFormat>("png");
  const [quality, setQuality] = useState(92);
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const relatedTools = getRelatedTools("rotate-image", "image", 12) ?? [];
  const bitmap = bitmapRef.current;

  const outputDimensions = bitmap
    ? getOutputDimensions(bitmap.width, bitmap.height, rotation, canvasMode)
    : null;

  const options: RenderOptions = {
    rotation,
    flipHorizontal,
    flipVertical,
    canvasMode,
    backgroundMode,
    backgroundColor,
  };

  useEffect(() => {
    const currentBitmap = bitmapRef.current;
    const canvas = previewCanvasRef.current;

    if (!imageReady || !currentBitmap || !canvas) return;

    try {
      drawTransformedImage(canvas, currentBitmap, options, format, true, t);
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("rotateImage.previewUpdateError"),
      );
    }
  }, [
    imageReady,
    activeId,
    rotation,
    flipHorizontal,
    flipVertical,
    canvasMode,
    backgroundMode,
    backgroundColor,
    format,
    t,
  ]);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    return () => {
      loadSequenceRef.current += 1;

      const closedBitmaps = new Set<ImageBitmap>();

      for (const item of itemsRef.current) {
        if (!closedBitmaps.has(item.bitmap)) {
          item.bitmap.close();
          closedBitmaps.add(item.bitmap);
        }
      }

      const currentBitmap = bitmapRef.current;

      if (currentBitmap && !closedBitmaps.has(currentBitmap)) {
        currentBitmap.close();
      }

      bitmapRef.current = null;
      itemsRef.current = [];
    };
  }, []);

  async function handleFiles(fileList: FileList | File[]): Promise<void> {
    const files = Array.from(fileList);

    if (files.length === 0 || isLoadingFilesRef.current) return;

    isLoadingFilesRef.current = true;

    const requestId = ++loadSequenceRef.current;
    const newlyCreatedBitmaps: ImageBitmap[] = [];
    let committed = false;
    const nextItems = [...itemsRef.current];
    const initialCount = nextItems.length;
    const errors: string[] = [];
    let addedCount = 0;

    setLoading(true);
    setError("");
    setMessage("");

    try {
      for (const selected of files) {
        if (requestId !== loadSequenceRef.current) return;

        if (!isSupportedImageFile(selected)) {
          errors.push(
            t("rotateImage.fileProcessingError", {
              filename: selected.name,
              reason: t("rotateImage.unsupportedFileType"),
            }),
          );
          continue;
        }

        const duplicate = nextItems.some(
          (item) =>
            item.file.name === selected.name &&
            item.file.size === selected.size &&
            item.file.lastModified === selected.lastModified,
        );

        if (duplicate) continue;

        let nextBitmap: ImageBitmap | null = null;

        try {
          const sourceBlob = await getImageSourceBlob(selected);
          nextBitmap = await createImageBitmap(sourceBlob);

          if (requestId !== loadSequenceRef.current) return;

          if (
            nextBitmap.width < 1 ||
            nextBitmap.height < 1 ||
            nextBitmap.width * nextBitmap.height > MAX_OUTPUT_PIXELS
          ) {
            throw new Error(t("rotateImage.imageTooLarge"));
          }

          const item: RotateImageItem = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
            file: selected,
            bitmap: nextBitmap,
            rotation: 0,
            selected: true,
          };

          nextItems.push(item);
          newlyCreatedBitmaps.push(item.bitmap);
          nextBitmap = null;
          addedCount += 1;
        } catch (caught) {
          if (requestId !== loadSequenceRef.current) return;

          const reason =
            caught instanceof Error
              ? caught.message
              : t("rotateImage.couldNotOpenImage");

          errors.push(
            t("rotateImage.fileProcessingError", {
              filename: selected.name,
              reason,
            }),
          );
        } finally {
          nextBitmap?.close();
        }
      }

      if (requestId !== loadSequenceRef.current) return;

      itemsRef.current = nextItems;
      setItems(nextItems);
      committed = true;

      if (nextItems.length > 0) {
        const activeItem =
          nextItems.find((item) => item.id === activeId) ?? nextItems[0];

        bitmapRef.current = activeItem.bitmap;
        setFile(activeItem.file);
        setActiveId(activeItem.id);
        setRotation(activeItem.rotation);
        setImageReady(true);
      }

      if (errors.length > 0) {
        setError(
          t("rotateImage.filesNotAdded", {
            count: errors.length,
            details: errors.slice(0, 3).join("; "),
          }),
        );
      }

      if (addedCount > 0) {
        setMessage(
          t("rotateImage.imagesAdded", {
            count: addedCount,
            images: nextItems.length,
          }),
        );
      } else if (nextItems.length === initialCount && errors.length === 0) {
        setMessage(t("rotateImage.imagesAlreadyAdded"));
      }
    } finally {
      if (!committed) {
        for (const bitmap of newlyCreatedBitmaps) {
          bitmap.close();
        }
      }

      isLoadingFilesRef.current = false;

      if (requestId === loadSequenceRef.current) {
        setLoading(false);
      }
    }
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>): void {
    const files = Array.from(event.target.files ?? []) as File[];
    event.target.value = "";

    if (files.length > 0) {
      void handleFiles(files);
    }
  }

  function setActiveImage(id: string): void {
    const activeItem = itemsRef.current.find((item) => item.id === id);
    if (!activeItem) return;

    bitmapRef.current = activeItem.bitmap;
    setFile(activeItem.file);
    setActiveId(activeItem.id);
    setRotation(activeItem.rotation);
    setImageReady(true);
    setError("");
    setMessage("");
  }

  function toggleImageSelection(id: string): void {
    const nextItems = itemsRef.current.map((item) =>
      item.id === id ? { ...item, selected: !item.selected } : item,
    );

    itemsRef.current = nextItems;
    setItems(nextItems);
  }

  function setAllImagesSelected(selected: boolean): void {
    const nextItems = itemsRef.current.map((item) => ({
      ...item,
      selected,
    }));

    itemsRef.current = nextItems;
    setItems(nextItems);
  }

  function removeImage(id: string): void {
    const currentItems = itemsRef.current;
    const removedItem = currentItems.find((item) => item.id === id);
    if (!removedItem) return;

    const nextItems = currentItems.filter((item) => item.id !== id);

    itemsRef.current = nextItems;
    setItems(nextItems);

    removedItem.bitmap.close();

    if (activeId !== id) return;

    if (nextItems.length > 0) {
      const nextActive =
        nextItems[
          Math.min(
            currentItems.findIndex((item) => item.id === id),
            nextItems.length - 1,
          )
        ];

      setActiveImage(nextActive.id);
    } else {
      bitmapRef.current = null;
      setFile(null);
      setActiveId(null);
      setRotation(0);
      setImageReady(false);
      setError("");
      setMessage(t("rotateImage.allImagesRemoved"));
    }
  }

  function updateRotation(value: number): void {
    if (!Number.isFinite(value)) return;

    const nextRotation = Math.max(-180, Math.min(180, value));
    setRotation(nextRotation);

    if (activeId) {
      const nextItems = itemsRef.current.map((item) =>
        item.id === activeId ? { ...item, rotation: nextRotation } : item,
      );

      itemsRef.current = nextItems;
      setItems(nextItems);
    }

    setError("");
    setMessage("");
  }

  function rotateBy(amount: number): void {
    updateRotation(rotation + amount);
  }

  function rotateSelectedBy(amount: number): void {
    if (!Number.isFinite(amount)) return;

    const selectedItems = itemsRef.current.filter((item) => item.selected);

    if (selectedItems.length === 0) {
      setMessage(t("rotateImage.selectImageToRotate"));
      return;
    }

    const nextItems = itemsRef.current.map((item) =>
      item.selected
        ? { ...item, rotation: normalizeAngle(item.rotation + amount) }
        : item,
    );

    itemsRef.current = nextItems;
    setItems(nextItems);

    const activeItem = nextItems.find((item) => item.id === activeId);
    if (activeItem) setRotation(activeItem.rotation);

    setError("");
    setMessage(
      t("rotateImage.selectedImagesRotated", {
        count: selectedItems.length,
        amount,
      }),
    );
  }

  function handleReset(): void {
    updateRotation(0);
    setFlipHorizontal(false);
    setFlipVertical(false);
    setCanvasMode("expand");
    setBackgroundMode("transparent");
    setBackgroundColor("#ffffff");
    setFormat("png");
    setQuality(92);
    setError("");
    setMessage("");
  }

  async function handleExport(): Promise<void> {
    const source = bitmapRef.current;

    if (!source || !file || exporting || loading) return;

    const dimensions = getOutputDimensions(
      source.width,
      source.height,
      rotation,
      canvasMode,
    );

    if (
      dimensions.width > MAX_CANVAS_DIMENSION ||
      dimensions.height > MAX_CANVAS_DIMENSION ||
      dimensions.width * dimensions.height > MAX_OUTPUT_PIXELS
    ) {
      setError(t("rotateImage.outputTooLarge"));
      return;
    }

    setExporting(true);
    setError("");
    setMessage("");

    const output = document.createElement("canvas");

    try {
      drawTransformedImage(output, source, options, format, false, t);

      const blob = await canvasToBlob(output, format, quality, t);
      const extension =
        format === "jpeg" ? "jpg" : format === "webp" ? "webp" : "png";
      const baseName = getBaseName(file.name);

      downloadBlob(blob, `${baseName}-rotated.${extension}`);

      setMessage(
        `${formatNumber(dimensions.width)} ג€” ${formatNumber(dimensions.height)} px ֲ· ${extension.toUpperCase()} ֲ· ${(blob.size / 1024).toFixed(1)} KB`,
      );
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("rotateImage.exportError"),
      );
    } finally {
      output.width = 0;
      output.height = 0;
      setExporting(false);
    }
  }

  async function handleExportSelectedZip(): Promise<void> {
    const selectedItems = itemsRef.current.filter((item) => item.selected);

    if (selectedItems.length === 0 || exporting || loading) return;

    setExporting(true);
    setError("");
    setMessage("");

    const zip = new JSZip();
    const usedNames = new Set<string>();

    try {
      const extension =
        format === "jpeg" ? "jpg" : format === "webp" ? "webp" : "png";

      for (const item of selectedItems) {
        const dimensions = getOutputDimensions(
          item.bitmap.width,
          item.bitmap.height,
          item.rotation,
          canvasMode,
        );

        if (
          dimensions.width > MAX_CANVAS_DIMENSION ||
          dimensions.height > MAX_CANVAS_DIMENSION ||
          dimensions.width * dimensions.height > MAX_OUTPUT_PIXELS
        ) {
          throw new Error(
            t("rotateImage.zipOutputTooLarge", {
              filename: item.file.name,
            }),
          );
        }

        const output = document.createElement("canvas");

        try {
          drawTransformedImage(
            output,
            item.bitmap,
            { ...options, rotation: item.rotation },
            format,
            false,
            t,
          );

          const blob = await canvasToBlob(output, format, quality, t);
          const baseName = getBaseName(item.file.name);
          const baseFilename = `${baseName}-rotated`;
          let filename = `${baseFilename}.${extension}`;
          let suffix = 2;

          while (usedNames.has(filename.toLowerCase())) {
            filename = `${baseFilename}-${suffix}.${extension}`;
            suffix += 1;
          }

          usedNames.add(filename.toLowerCase());
          zip.file(filename, blob);
        } finally {
          output.width = 0;
          output.height = 0;
        }
      }

      const zipBlob = await zip.generateAsync({ type: "blob" });

      downloadBlob(zipBlob, "rotated-images.zip");

      setMessage(
        t("rotateImage.zipExportSuccess", {
          count: selectedItems.length,
          size: (zipBlob.size / 1024).toFixed(1),
        }),
      );
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("rotateImage.zipExportError"),
      );
    } finally {
      setExporting(false);
    }
  }

  const busy = loading || exporting;

  useEffect(() => {
    setHasFiles(items.length > 0);
  }, [items.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => {
      if (!busy) inputRef.current?.click();
    });

    return () => setOpenFilePicker(null);
  }, [busy, setOpenFilePicker]);

  return (
    <main className={`${styles.page} rotate-image-workspace`}>
      <section
        className={`${styles.workspace} tool-workspace`}
        aria-label={t("rotateImage.rotate")}
      >
        {items.length === 0 && (
          <div className="circle-crop-empty-state">
            <div className="tool-page-header">{header}</div>

            <GlobalToolUploadArea
              inputRef={initialInputRef}
              onChange={handleInputChange}
              onFilesDrop={(files) => void handleFiles(files)}
              disabled={busy}
              multiple
              accept="image/*,.heic,.heif"
              emptyState
              instructionText={t("rotateImage.uploadInstruction")}
              triggerLabel={t("rotateImage.uploadButton")}
              helperText={t("upload.privacy")}
              showTrigger
              wrapperClassName="compress-image-upload-area clean-upload-area circle-crop-empty-upload ff-global-upload-frame"
            />
          </div>
        )}

        <GlobalToolUploadArea
          inputRef={inputRef}
          onChange={handleInputChange}
          onFilesDrop={(files) => void handleFiles(files)}
          disabled={busy}
          multiple
          accept="image/*,.heic,.heif"
          showTrigger={false}
          showHelper={false}
        />

        {items.length > 0 && (
          <section
            aria-label={t("rotateImage.uploadedImages")}
            style={{
              width: "100%",
              marginBottom: "1.5rem",
              padding: "1rem",
              border: "1px solid var(--border-color, rgba(128,128,128,0.2))",
              borderRadius: "12px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                marginBottom: "1rem",
              }}
            >
              <strong>
                {t("rotateImage.imagesSelected", {
                  count: items.length,
                  selected: items.filter((item) => item.selected).length,
                })}
              </strong>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <button
                  type="button"
                  className={`${styles.secondaryButton} rotate-image-secondary-button`}
                  onClick={() => setAllImagesSelected(true)}
                  disabled={busy}
                >
                  {t("rotateImage.selectAll")}
                </button>
                <button
                  type="button"
                  className={`${styles.secondaryButton} rotate-image-secondary-button`}
                  onClick={() => setAllImagesSelected(false)}
                  disabled={busy}
                >
                  {t("rotateImage.deselectAll")}
                </button>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {items.map((item, index) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "12px",
                    padding: "10px",
                    borderRadius: "10px",
                    border:
                      item.id === activeId
                        ? "1px solid #ff713d"
                        : "1px solid var(--border-color, rgba(128,128,128,0.15))",
                    background:
                      item.id === activeId
                        ? "rgba(255,113,61,0.06)"
                        : "transparent",
                    boxSizing: "border-box",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={item.selected}
                    onChange={() => toggleImageSelection(item.id)}
                    aria-label={t("rotateImage.selectImage", {
                      filename: item.file.name,
                    })}
                    disabled={busy}
                  />

                  <RotateImageThumbnail bitmap={item.bitmap} />

                  <button
                    type="button"
                    onClick={() => setActiveImage(item.id)}
                    aria-pressed={item.id === activeId}
                    disabled={busy}
                    style={{
                      flex: "1 1 150px",
                      minWidth: 0,
                      border: 0,
                      padding: 0,
                      background: "transparent",
                      color: "var(--text-primary, inherit)",
                      textAlign: "left",
                      cursor: "pointer",
                    }}
                  >
                    <span
                      style={{
                        display: "block",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        fontWeight: item.id === activeId ? 700 : 500,
                      }}
                      title={item.file.name}
                    >
                      {index + 1}.{" "}
                      <UploadedFileName
                        value={item.file.name}
                        focusable={false}
                      />
                    </span>
                    <span style={{ fontSize: "12px", opacity: 0.7 }}>
                      {item.rotation}ֲ°
                      {item.id === activeId
                        ? ` ֲ· ${t("rotateImage.editing")}`
                        : ""}
                    </span>
                  </button>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                    <button
                      type="button"
                      className={`${styles.secondaryButton} rotate-image-secondary-button`}
                      onClick={() => {
                        const nextRotation = normalizeAngle(item.rotation - 90);
                        const nextItems = itemsRef.current.map((current) =>
                          current.id === item.id
                            ? { ...current, rotation: nextRotation }
                            : current,
                        );
                        itemsRef.current = nextItems;
                        setItems(nextItems);
                        if (activeId === item.id) setRotation(nextRotation);
                      }}
                      disabled={busy}
                      aria-label={t("rotateImage.rotateImageLeft", {
                        filename: item.file.name,
                      })}
                    >
                      -90ֲ°
                    </button>
                    <button
                      type="button"
                      className={`${styles.secondaryButton} rotate-image-secondary-button`}
                      onClick={() => {
                        const nextRotation = normalizeAngle(item.rotation + 90);
                        const nextItems = itemsRef.current.map((current) =>
                          current.id === item.id
                            ? { ...current, rotation: nextRotation }
                            : current,
                        );
                        itemsRef.current = nextItems;
                        setItems(nextItems);
                        if (activeId === item.id) setRotation(nextRotation);
                      }}
                      disabled={busy}
                      aria-label={t("rotateImage.rotateImageRight", {
                        filename: item.file.name,
                      })}
                    >
                      +90ֲ°
                    </button>
                    <button
                      type="button"
                      className={`${styles.secondaryButton} rotate-image-secondary-button`}
                      onClick={() => removeImage(item.id)}
                      disabled={busy}
                      aria-label={t("rotateImage.removeImage", {
                        filename: item.file.name,
                      })}
                    >
                      {t("rotateImage.remove")}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {imageReady && file && (
          <div style={{ width: "100%", boxSizing: "border-box" }}>
            <div
              className={`${styles.fileRow} circle-crop-file-row`}
              style={{
                width: "100%",
                boxSizing: "border-box",
                marginBottom: "1.5rem",
              }}
            >
              <span className="circle-crop-filename" title={file.name}>
                <UploadedFileName value={file.name} focusable={false} />
              </span>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "2rem",
                width: "100%",
                boxSizing: "border-box",
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  flex: "1 1 350px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.5rem",
                  boxSizing: "border-box",
                }}
              >
                <div
                  className={`${styles.controls} rotate-image-controls`}
                  style={{ width: "100%", margin: 0 }}
                >
                  <div
                    className={`${styles.controlGroup} rotate-image-control-group`}
                  >
                    <div
                      className={`${styles.controlHeading} rotate-image-control-heading`}
                    >
                      <span>{t("rotateImage.rotate")}</span>
                      <output>{rotation}ֲ°</output>
                    </div>

                    <div
                      className={`${styles.quickActions} rotate-image-quick-actions`}
                    >
                      <button
                        type="button"
                        className={`${styles.secondaryButton} rotate-image-secondary-button`}
                        onClick={() => rotateBy(-90)}
                        disabled={busy}
                      >
                        {t("rotateImage.rotateLeft")}
                      </button>
                      <button
                        type="button"
                        className={`${styles.secondaryButton} rotate-image-secondary-button`}
                        onClick={() => rotateBy(90)}
                        disabled={busy}
                      >
                        {t("rotateImage.rotateRight")}
                      </button>
                      <button
                        type="button"
                        className={`${styles.secondaryButton} rotate-image-secondary-button`}
                        onClick={() => updateRotation(180)}
                        disabled={busy}
                      >
                        180ֲ°
                      </button>
                    </div>

                    <div
                      className={`${styles.angleControl} rotate-image-angle-control`}
                    >
                      <input
                        type="range"
                        min="-180"
                        max="180"
                        step="1"
                        value={rotation}
                        onChange={(event) =>
                          updateRotation(Number(event.target.value))
                        }
                        disabled={busy}
                        aria-label={t("rotateImage.rotationAngle")}
                      />
                      <input
                        type="number"
                        min="-180"
                        max="180"
                        step="1"
                        value={rotation}
                        onChange={(event) => {
                          if (event.target.value === "") return;
                          updateRotation(Number(event.target.value));
                        }}
                        disabled={busy}
                        aria-label={t("rotateImage.rotationAngleDegrees")}
                      />
                    </div>
                  </div>

                  <div
                    className={`${styles.controlGroup} rotate-image-control-group`}
                  >
                    <span className="rotate-image-control-title">
                      {t("rotateImage.rotateSelected")}
                    </span>
                    <div
                      className={`${styles.quickActions} rotate-image-quick-actions`}
                    >
                      <button
                        type="button"
                        className={`${styles.secondaryButton} rotate-image-secondary-button`}
                        onClick={() => rotateSelectedBy(-90)}
                        disabled={busy || !items.some((item) => item.selected)}
                      >
                        -90ֲ°
                      </button>
                      <button
                        type="button"
                        className={`${styles.secondaryButton} rotate-image-secondary-button`}
                        onClick={() => rotateSelectedBy(90)}
                        disabled={busy || !items.some((item) => item.selected)}
                      >
                        +90ֲ°
                      </button>
                      <button
                        type="button"
                        className={`${styles.secondaryButton} rotate-image-secondary-button`}
                        onClick={() => rotateSelectedBy(180)}
                        disabled={busy || !items.some((item) => item.selected)}
                      >
                        +180ֲ°
                      </button>
                    </div>
                  </div>

                  <div
                    className={`${styles.controlGroup} rotate-image-control-group`}
                  >
                    <span className="rotate-image-control-title">
                      {t("rotateImage.flip")}
                    </span>
                    <div
                      className={`${styles.quickActions} rotate-image-quick-actions`}
                    >
                      <button
                        type="button"
                        className={`${styles.secondaryButton} rotate-image-secondary-button${flipHorizontal ? " is-active" : ""}`}
                        aria-pressed={flipHorizontal}
                        onClick={() =>
                          setFlipHorizontal((value) => !value)
                        }
                        disabled={busy}
                      >
                        {t("rotateImage.flipHorizontal")}
                      </button>
                      <button
                        type="button"
                        className={`${styles.secondaryButton} rotate-image-secondary-button${flipVertical ? " is-active" : ""}`}
                        aria-pressed={flipVertical}
                        onClick={() => setFlipVertical((value) => !value)}
                        disabled={busy}
                      >
                        {t("rotateImage.flipVertical")}
                      </button>
                    </div>
                  </div>

                  <div
                    className={`${styles.controlGroup} rotate-image-control-group`}
                  >
                    <label
                      className="rotate-image-control-title"
                      htmlFor="rotate-image-canvas-mode"
                    >
                      {t("rotateImage.canvasSize")}
                    </label>
                    <select
                      id="rotate-image-canvas-mode"
                      value={canvasMode}
                      onChange={(event) =>
                        setCanvasMode(event.target.value as CanvasMode)
                      }
                      disabled={busy}
                    >
                      <option value="expand">
                        {t("rotateImage.expandCanvas")}
                      </option>
                      <option value="original">
                        {t("rotateImage.keepOriginalSize")}
                      </option>
                    </select>
                  </div>

                  <div
                    className={`${styles.controlGroup} rotate-image-control-group`}
                  >
                    <label
                      className="rotate-image-control-title"
                      htmlFor="rotate-image-background"
                    >
                      {t("rotateImage.background")}
                    </label>
                    <select
                      id="rotate-image-background"
                      value={backgroundMode}
                      onChange={(event) =>
                        setBackgroundMode(
                          event.target.value as BackgroundMode,
                        )
                      }
                      disabled={busy}
                    >
                      <option value="transparent">
                        {t("rotateImage.transparent")}
                      </option>
                      <option value="white">
                        {t("rotateImage.white")}
                      </option>
                      <option value="custom">
                        {t("rotateImage.customColor")}
                      </option>
                    </select>

                    {backgroundMode === "custom" && (
                      <div
                        className={`${styles.colorControl} rotate-image-color-control`}
                      >
                        <input
                          type="color"
                          value={backgroundColor}
                          onChange={(event) =>
                            setBackgroundColor(event.target.value)
                          }
                          disabled={busy}
                          aria-label={t(
                            "rotateImage.customBackgroundColor",
                          )}
                        />
                        <span>{backgroundColor.toUpperCase()}</span>
                      </div>
                    )}
                  </div>

                  <div
                    className={`${styles.exportSettings} rotate-image-export-settings`}
                  >
                    <label>
                      {t("rotateImage.format")}
                      <select
                        value={format}
                        onChange={(event) =>
                          setFormat(event.target.value as OutputFormat)
                        }
                        disabled={busy}
                      >
                        <option value="png">PNG</option>
                        <option value="jpeg">JPEG</option>
                        <option value="webp">WebP</option>
                      </select>
                    </label>

                    {format !== "png" && (
                      <label>
                        {format === "webp" ? "WebP" : "JPEG"}{" "}
                        {t("rotateImage.quality")}
                        <div
                          className={`${styles.qualityControl} rotate-image-quality-control`}
                        >
                          <input
                            type="range"
                            min="50"
                            max="100"
                            step="1"
                            value={quality}
                            onChange={(event) =>
                              setQuality(Number(event.target.value))
                            }
                            disabled={busy}
                          />
                          <output>{quality}%</output>
                        </div>
                      </label>
                    )}
                  </div>
                </div>

                <div
                  className={`${styles.actions} rotate-image-actions`}
                  style={{ justifyContent: "flex-start" }}
                >
                  <button
                    type="button"
                    className={`${styles.secondaryButton} rotate-image-secondary-button`}
                    onClick={handleReset}
                    disabled={busy}
                  >
                    {t("rotateImage.reset")}
                  </button>
                  <button
                    type="button"
                    className="rotate-image-download-button"
                    onClick={() => void handleExport()}
                    disabled={busy}
                  >
                    {exporting
                      ? t("rotateImage.preparingImage")
                      : t("rotateImage.downloadImage")}
                  </button>
                  <button
                    type="button"
                    className={`${styles.secondaryButton} rotate-image-secondary-button`}
                    onClick={() => void handleExportSelectedZip()}
                    disabled={busy || !items.some((item) => item.selected)}
                  >
                    {exporting
                      ? t("rotateImage.preparingZip")
                      : t("rotateImage.downloadSelectedZip")}
                  </button>
                </div>
              </div>

              <div
                style={{
                  flex: "1 1 400px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                  boxSizing: "border-box",
                  position: "sticky",
                  top: "1rem",
                }}
              >
                <div
                  className={`${styles.previewWrap} rotate-image-preview-wrap`}
                  style={{ margin: 0, width: "100%" }}
                >
                  <div
                    className={`${styles.previewStage} rotate-image-preview-stage`}
                    style={{ width: "100%" }}
                  >
                    <canvas
                      ref={previewCanvasRef}
                      className={`${styles.preview} rotate-image-preview`}
                      aria-label={t("rotateImage.livePreview")}
                    />
                  </div>
                </div>

                {outputDimensions && (
                  <div
                    className={`${styles.dimensions} rotate-image-dimensions`}
                    style={{ width: "100%", boxSizing: "border-box" }}
                  >
                    <span>{t("rotateImage.outputDimensions")}</span>
                    <strong>
                      {formatNumber(outputDimensions.width)} ג€”{" "}
                      {formatNumber(outputDimensions.height)} px
                    </strong>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {error && (
          <p className={`${styles.error} rotate-image-error`} role="alert">
            {error}
          </p>
        )}
        {message && (
          <p className={`${styles.status} rotate-image-status`} role="status">
            {message}
          </p>
        )}
      </section>

      <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/rotate-image-illustration.png"
            alt="Rotate an image by 90 degrees to change its orientation"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}