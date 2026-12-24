"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./WatermarkImageWorkspace.module.css";
import type { ChangeEvent, PointerEvent } from "react";
import { getImageSourceBlob } from "./imageFileDecoder";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import UploadedFileName from "@/components/UploadedFileName";
import JSZip from "jszip";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";

const MAX_OUTPUT_PIXELS = 100_000_000;
const MAX_CANVAS_DIMENSION = 32_767;
const PREVIEW_MAX_DIMENSION = 900;

type WatermarkType = "text" | "image";
type WatermarkMode = "single" | "tiled";
type OutputFormat = "png" | "jpeg";
type Position =
  | "top-left"
  | "top-center"
  | "top-right"
  | "middle-left"
  | "center"
  | "middle-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right"
  | "free";

type DrawOptions = {
  type: WatermarkType;
  mode: WatermarkMode;
  text: string;
  color: string;
  font: string;
  size: number;
  opacity: number;
  rotation: number;
  position: Position;
  margin: number;
  freeX: number;
  freeY: number;
  gap: number;
};

type ImageEntry = {
  id: number;
  file: File;
  sourceBlob: Blob;
  previewUrl: string;
  width: number;
  height: number;
};

function formatNumber(value: number): string {
  return value.toLocaleString();
}

function getBaseName(filename: string): string {
  const lastDot = filename.lastIndexOf(".");
  return lastDot > 0 ? filename.slice(0, lastDot) : filename;
}

function safeFilename(filename: string): string {
  return filename
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-")
    .replace(/[. ]+$/g, "")
    .trim() || "image";
}

function isSupportedImageFile(file: File): boolean {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  return (
    file.type.startsWith("image/") ||
    extension === "heic" ||
    extension === "heif"
  );
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  format: OutputFormat,
  quality: number,
): Promise<Blob> {
  const mime = format === "jpeg" ? "image/jpeg" : "image/png";

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob || blob.type !== mime) {
          reject(new Error(`${format.toUpperCase()} export is not supported by this browser.`));
          return;
        }
        resolve(blob);
      },
      mime,
      format === "jpeg" ? quality / 100 : undefined,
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

function getAnchorPoint(
  position: Position,
  width: number,
  height: number,
  margin: number,
): { x: number; y: number } {
  const insetX = width * margin / 100;
  const insetY = height * margin / 100;

  const columns = {
    left: insetX,
    center: width / 2,
    right: width - insetX,
  };

  const rows = {
    top: insetY,
    middle: height / 2,
    bottom: height - insetY,
  };

  switch (position) {
    case "top-left": return { x: columns.left, y: rows.top };
    case "top-center": return { x: columns.center, y: rows.top };
    case "top-right": return { x: columns.right, y: rows.top };
    case "middle-left": return { x: columns.left, y: rows.middle };
    case "center": return { x: columns.center, y: rows.middle };
    case "middle-right": return { x: columns.right, y: rows.middle };
    case "bottom-left": return { x: columns.left, y: rows.bottom };
    case "bottom-center": return { x: columns.center, y: rows.bottom };
    case "bottom-right": return { x: columns.right, y: rows.bottom };
    case "free":
      return {
        x: Math.max(0, Math.min(1, 0.5)) * width,
        y: Math.max(0, Math.min(1, 0.5)) * height,
      };
  }
}

function drawWatermarkAt(
  context: CanvasRenderingContext2D,
  bitmap: ImageBitmap,
  options: DrawOptions,
  centerX: number,
  centerY: number,
  imageWidth: number,
  imageHeight: number,
): void {
  context.save();
  context.globalAlpha = options.opacity / 100;
  context.translate(centerX, centerY);
  context.rotate((options.rotation * Math.PI) / 180);

  if (options.type === "text") {
    const fontSize = Math.max(8, imageWidth * options.size / 100);
    context.font = `600 ${fontSize}px ${options.font}`;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = options.color;
    context.fillText(options.text, 0, 0, imageWidth * 0.9);
  } else {
    const targetWidth = Math.max(1, imageWidth * options.size / 100);
    const ratio = bitmap.width / bitmap.height;
    const targetHeight = targetWidth / ratio;
    const maxHeight = imageHeight * 0.8;
    const finalWidth =
      targetHeight > maxHeight ? maxHeight * ratio : targetWidth;
    const finalHeight =
      targetHeight > maxHeight ? maxHeight : targetHeight;

    context.drawImage(
      bitmap,
      -finalWidth / 2,
      -finalHeight / 2,
      finalWidth,
      finalHeight,
    );
  }

  context.restore();
}

function drawWatermarkedImage(
  canvas: HTMLCanvasElement,
  source: ImageBitmap,
  watermarkBitmap: ImageBitmap | null,
  options: DrawOptions,
  preview: boolean,
  opaqueBackground = false,
): void {
  const scale = preview
    ? Math.min(
        1,
        PREVIEW_MAX_DIMENSION / Math.max(source.width, source.height),
      )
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

  if (options.type === "text" && !options.text.trim()) return;
  if (options.type === "image" && !watermarkBitmap) return;

  const bitmap = watermarkBitmap ?? source;

  if (options.mode === "tiled") {
    const stepX = Math.max(24, width * options.size / 100 * (1 + options.gap / 100));
    const stepY = Math.max(24, height * options.size / 100 * (1 + options.gap / 100));

    for (let y = -stepY; y <= height + stepY; y += stepY) {
      for (let x = -stepX; x <= width + stepX; x += stepX) {
        drawWatermarkAt(
          context,
          bitmap,
          options,
          x + stepX / 2,
          y + stepY / 2,
          width,
          height,
        );
      }
    }
    return;
  }

  const point = options.position === "free"
    ? {
        x: Math.max(0, Math.min(1, options.freeX)) * width,
        y: Math.max(0, Math.min(1, options.freeY)) * height,
      }
    : getAnchorPoint(options.position, width, height, options.margin);

  drawWatermarkAt(
    context,
    bitmap,
    options,
    point.x,
    point.y,
    width,
    height,
  );
}

export default function WatermarkImageWorkspace() {
  const { t, language } = useLocalization();
  const inputRef = useRef<HTMLInputElement>(null);
  const initialInputRef = useRef<HTMLInputElement>(null);
  const { setHasFiles, setOpenFilePicker, header } = useToolFileState();
  const watermarkInputRef = useRef<HTMLInputElement>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const nextIdRef = useRef(0);
  const objectUrlsRef = useRef(new Set<string>());
  const watermarkBitmapRef = useRef<ImageBitmap | null>(null);
  const watermarkSequenceRef = useRef(0);
  const draggingRef = useRef(false);

  const [files, setFiles] = useState<ImageEntry[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [watermarkFile, setWatermarkFile] = useState<File | null>(null);
  
  const [loading, setLoading] = useState(false);
  const [watermarkLoading, setWatermarkLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [type, setType] = useState<WatermarkType>("text");
  const [mode, setMode] = useState<WatermarkMode>("single");
  const [text, setText] = useState(t("watermarkImage.defaultText"));
  const [color, setColor] = useState("#ffffff");
  const [font, setFont] = useState("Arial, sans-serif");
  const [size, setSize] = useState(10);
  const [opacity, setOpacity] = useState(45);
  const [rotation, setRotation] = useState(-30);
  const [position, setPosition] = useState<Position>("center");
  const [margin, setMargin] = useState(5);
  const [freeX, setFreeX] = useState(0.5);
  const [freeY, setFreeY] = useState(0.5);
  const [gap, setGap] = useState(100);
  const [format, setFormat] = useState<OutputFormat>("png");
  const [quality, setQuality] = useState(92);
  
  const relatedTools = getRelatedTools("watermark-image", "image", 12) ?? [];
  const toolContent = getToolContent(language, "watermark-image");

  const busy = loading || watermarkLoading || exporting;

  useEffect(() => {
    setHasFiles(files.length > 0);
  }, [files.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => {
      if (!busy) inputRef.current?.click();
    });
    return () => setOpenFilePicker(null);
  }, [busy, setOpenFilePicker]);
  const selectedImage = files.find((item) => item.id === selectedId) ?? files[0] ?? null;

  const drawOptions: DrawOptions = {
    type,
    mode,
    text,
    color,
    font,
    size,
    opacity,
    rotation,
    position,
    margin,
    freeX,
    freeY,
    gap,
  };

  useEffect(() => {
    return () => {
      for (const url of objectUrlsRef.current) {
        URL.revokeObjectURL(url);
      }
      objectUrlsRef.current.clear();
      watermarkBitmapRef.current?.close();
      watermarkBitmapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const canvas = previewCanvasRef.current;
    const entry = selectedImage;
    if (!canvas || !entry) return;

    let cancelled = false;
    let bitmap: ImageBitmap | null = null;

    async function renderPreview() {
      try {
        bitmap = await createImageBitmap(entry.sourceBlob);
        if (cancelled || !canvas) return;
        drawWatermarkedImage(
          canvas,
          bitmap,
          watermarkBitmapRef.current,
          drawOptions,
          true,
        );
      } catch {
        if (!cancelled) {
          setError("The preview could not be updated.");
        }
      } finally {
        bitmap?.close();
      }
    }

    void renderPreview();

    return () => {
      cancelled = true;
      bitmap?.close();
    };
  }, [
    selectedImage,
    type,
    mode,
    text,
    color,
    font,
    size,
    opacity,
    rotation,
    position,
    margin,
    freeX,
    freeY,
    gap,
    watermarkFile,
  ]);

  const addFiles = useCallback(async (selected: File[]) => {
    if (busy || selected.length === 0) return;

    setLoading(true);
    setError("");
    setMessage("");

    const added: ImageEntry[] = [];
    let rejected = 0;

    try {
      for (const file of selected) {
        if (!isSupportedImageFile(file)) {
          rejected += 1;
          continue;
        }

        let bitmap: ImageBitmap | null = null;

        try {
          const sourceBlob = await getImageSourceBlob(file);
          bitmap = await createImageBitmap(sourceBlob);

          if (
            bitmap.width < 1 ||
            bitmap.height < 1 ||
            bitmap.width * bitmap.height > MAX_OUTPUT_PIXELS ||
            bitmap.width > MAX_CANVAS_DIMENSION ||
            bitmap.height > MAX_CANVAS_DIMENSION
          ) {
            throw new Error("watermarkImage.imageExceedsSafeProcessingDimensions");
          }

          const previewUrl = URL.createObjectURL(sourceBlob);
          objectUrlsRef.current.add(previewUrl);

          added.push({
            id: ++nextIdRef.current,
            file,
            sourceBlob,
            previewUrl,
            width: bitmap.width,
            height: bitmap.height,
          });
        } catch {
          rejected += 1;
        } finally {
          bitmap?.close();
        }
      }

      if (added.length > 0) {
        setFiles((current) => [...current, ...added]);
        setSelectedId((current) => current ?? added[0].id);
      }

      if (added.length === 0 && rejected > 0) {
        setError(t("watermarkImage.noSupportedImages"));
      } else if (rejected > 0) {
        setMessage(t("watermarkImage.imagesAddedWithFailures", {
  added: added.length,
  rejected,
}));
      } else if (added.length > 0) {
        setMessage(t("watermarkImage.imagesAddedSuccessfully", {
  added: added.length,
}));
      }
    } finally {
      setLoading(false);
    }
  }, [busy]);

  const loadWatermarkFile = useCallback(async (selected: File | null) => {
    if (!selected) return;

    if (!isSupportedImageFile(selected)) {
      setError(t("watermarkImage.selectSupportedWatermarkImage"));
      return;
    }

    const sequence = ++watermarkSequenceRef.current;
    setWatermarkLoading(true);
    setError("");
    setMessage("");

    try {
      const sourceBlob = await getImageSourceBlob(selected);
      const bitmap = await createImageBitmap(sourceBlob);

      if (sequence !== watermarkSequenceRef.current) {
        bitmap.close();
        return;
      }

      if (
        bitmap.width * bitmap.height > MAX_OUTPUT_PIXELS ||
        bitmap.width > MAX_CANVAS_DIMENSION ||
        bitmap.height > MAX_CANVAS_DIMENSION
      ) {
        bitmap.close();
        throw new Error("watermarkImage.watermarkImageTooLarge");
      }

      watermarkBitmapRef.current?.close();
      watermarkBitmapRef.current = bitmap;
      setWatermarkFile(selected);
    } catch (caught) {
  if (sequence === watermarkSequenceRef.current) {
    const errorMessage = caught instanceof Error ? caught.message : "";

    setError(
      errorMessage === "watermarkImage.watermarkImageTooLarge"
        ? t("watermarkImage.watermarkImageTooLarge")
        : t("watermarkImage.watermarkImageCouldNotOpen"),
    );
  }
} finally {
  if (sequence === watermarkSequenceRef.current) {
    setWatermarkLoading(false);
  }
}
  }, []);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files ?? []);
    event.target.value = "";
    void addFiles(selected);
  };

  const handleWatermarkInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    void loadWatermarkFile(event.target.files?.[0] ?? null);
    event.target.value = "";
  };

  

  const removeFile = (id: number) => {
    if (busy) return;

    const removed = files.find((item) => item.id === id);
    if (removed) {
      URL.revokeObjectURL(removed.previewUrl);
      objectUrlsRef.current.delete(removed.previewUrl);
    }

    const remaining = files.filter((item) => item.id !== id);
    setFiles(remaining);

    if (selectedId === id) {
      setSelectedId(remaining[0]?.id ?? null);
    }

    setError("");
    setMessage("");
  };

  const handlePreviewPointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    if (mode !== "single" || files.length === 0 || busy) return;

    const canvas = event.currentTarget;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    draggingRef.current = true;
    setPosition("free");
    setFreeX(Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)));
    setFreeY(Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height)));
    canvas.setPointerCapture(event.pointerId);
  };

  const handlePreviewPointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!draggingRef.current || mode !== "single") return;

    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    setFreeX(Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)));
    setFreeY(Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height)));
  };

  const handlePreviewPointerUp = () => {
    draggingRef.current = false;
  };

  const validateExport = () => {
    if (type === "text" && !text.trim()) {
      setError("Enter watermark text before exporting.");
      return false;
    }

    if (type === "image" && !watermarkBitmapRef.current) {
      setError("Upload a watermark image before exporting.");
      return false;
    }

    return true;
  };

  const exportEntries = async (snapshot: ImageEntry[]) => {
    setExporting(true);
    setProgress(0);
    setError("");
    setMessage("");

    const zip = snapshot.length > 1 ? new JSZip() : null;
    const usedNames = new Set<string>();

    try {
      for (let index = 0; index < snapshot.length; index += 1) {
        const entry = snapshot[index];
        let bitmap: ImageBitmap | null = null;
        let output: HTMLCanvasElement | null = null;

        try {
          setProgress(index + 1);
          bitmap = await createImageBitmap(entry.sourceBlob);

          if (
            bitmap.width * bitmap.height > MAX_OUTPUT_PIXELS ||
            bitmap.width > MAX_CANVAS_DIMENSION ||
            bitmap.height > MAX_CANVAS_DIMENSION
          ) {
            throw new Error(`${entry.file.name} exceeds safe output dimensions.`);
          }

          output = document.createElement("canvas");
          drawWatermarkedImage(
            output,
            bitmap,
            watermarkBitmapRef.current,
            drawOptions,
            false,
            format === "jpeg",
          );

          const blob = await canvasToBlob(output, format, quality);
          const extension = format === "jpeg" ? "jpg" : "png";
          const base = safeFilename(getBaseName(entry.file.name));
          let filename = `${base}-watermarked.${extension}`;
          let suffix = 2;

          while (usedNames.has(filename.toLowerCase())) {
            filename = `${base}-watermarked-${suffix}.${extension}`;
            suffix += 1;
          }
          usedNames.add(filename.toLowerCase());

          if (zip) {
            zip.file(filename, blob, { compression: "STORE" });
          } else {
            downloadBlob(blob, filename);
          }
        } finally {
          bitmap?.close();
          if (output) {
            output.width = 0;
            output.height = 0;
          }
        }
      }

      if (zip) {
        const archive = await zip.generateAsync({
          type: "blob",
          compression: "STORE",
        });
        downloadBlob(archive, "watermarked-images.zip");
      }

      setMessage(
        snapshot.length === 1
          ? "Your watermarked image is ready."
          : `${snapshot.length} images exported successfully.`,
      );
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "The images could not be exported. Please try again.",
      );
    } finally {
      setExporting(false);
    }
  };

  const handleExport = async () => {
    if (files.length === 0 || busy || !validateExport()) return;
    await exportEntries([...files]);
  };

  const handleExportSingle = async (entry: ImageEntry) => {
    if (busy || !validateExport()) return;
    setSelectedId(entry.id);
    await exportEntries([entry]);
  };

  const removeWatermarkImage = () => {
    watermarkSequenceRef.current += 1;
    watermarkBitmapRef.current?.close();
    watermarkBitmapRef.current = null;
    setWatermarkFile(null);
    setError("");
    setMessage("");
  };

  const resetSettings = () => {
    setType("text");
    setMode("single");
    setText(t("watermarkImage.defaultText"));
    setColor("#ffffff");
    setFont("Arial, sans-serif");
    setSize(10);
    setOpacity(45);
    setRotation(-30);
    setPosition("center");
    setMargin(5);
    setFreeX(0.5);
    setFreeY(0.5);
    setGap(100);
    setFormat("png");
    setQuality(92);
    setError("");
    setMessage("");
  };

  const positions: { value: Position; label: string }[] = [
    { value: "top-left", label: "Top left" },
    { value: "top-center", label: "Top center" },
    { value: "top-right", label: "Top right" },
    { value: "middle-left", label: "Middle left" },
    { value: "center", label: "Center" },
    { value: "middle-right", label: "Middle right" },
    { value: "bottom-left", label: "Bottom left" },
    { value: "bottom-center", label: "Bottom center" },
    { value: "bottom-right", label: "Bottom right" },
  ];

  
return (
  <main style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", paddingBottom: "4rem" }}>
    <section
      className="tool-workspace watermark-image-workspace"
      aria-label={t("watermarkImage.workspaceAriaLabel")}
      style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", padding: "1.5rem 1rem" }}
    >
      <input
        ref={watermarkInputRef}
        className="ff-visually-hidden"
        type="file"
        accept="image/*,.heic,.heif"
        onChange={handleWatermarkInputChange}
        disabled={busy}
      />

      {files.length === 0 && (
        <div className="circle-crop-empty-state">
          <div className="tool-page-header">{header}</div>
          <GlobalToolUploadArea
            inputRef={initialInputRef}
            onChange={handleInputChange}
            onFilesDrop={(files) => void addFiles(Array.from(files))}
            disabled={busy}
            accept="image/*,.heic,.heif"
            multiple
            emptyState
            instructionText={t("watermarkImage.dragDropImages")}
            triggerLabel={t("watermarkImage.uploadImages")}
            helperText={t("watermarkImage.localProcessingNotice")}
            showTrigger
            wrapperClassName="compress-image-upload-area clean-upload-area circle-crop-empty-upload ff-global-upload-frame"
          />
        </div>
      )}

      {files.length > 0 && (
        <div className={styles.operationLayout}>
          <div className={styles.settingsColumn}>
            <div className="flip-image-file-panel" style={{ width: "100%", margin: 0 }}>
              <div className="flip-image-section-heading">
                <span>{t("watermarkImage.images")}</span>
                <span>{files.length}</span>
              </div>

              <div className="flip-image-file-list" style={{ maxHeight: "240px", overflowY: "auto" }}>
                {files.map((entry) => (
                  <div
                    className={`flip-image-file-row${selectedImage?.id === entry.id ? " is-selected" : ""}`}
                    key={entry.id}
                  >
                    <button
                      type="button"
                      className="flip-image-file-select"
                      onClick={() => setSelectedId(entry.id)}
                      disabled={busy}
                      aria-pressed={selectedImage?.id === entry.id}
                    >
                      <img src={entry.previewUrl} alt="" />
                      <span className="flip-image-file-details">
                        <strong title={entry.file.name}>
                          <UploadedFileName value={entry.file.name} focusable={false} />
                        </strong>
                        <small>
                          {formatNumber(entry.width)} ֳ— {formatNumber(entry.height)} px
                        </small>
                      </span>
                    </button>
                    <button
                      type="button"
                      className="flip-image-download-button"
                      onClick={() => void handleExportSingle(entry)}
                      disabled={busy}
                      aria-label={t("watermarkImage.downloadWatermarked", {
                        name: entry.file.name,
                      })}
                      title={t("watermarkImage.downloadWatermarkedTitle")}
                    >
                      ג†“
                    </button>
                    <button
                      type="button"
                      className="flip-image-remove-button"
                      onClick={() => removeFile(entry.id)}
                      disabled={busy}
                      aria-label={t("watermarkImage.removeFile", {
                        name: entry.file.name,
                      })}
                      title={t("watermarkImage.removeImage")}
                    >
                      ֳ—
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className={`${styles.settingsCard} watermark-image-controls`}>
              <div className="watermark-image-control-group">
                <span className="watermark-image-control-title">
                  {t("watermarkImage.watermarkType")}
                </span>
                <div className="watermark-image-segmented">
                  <button
                    type="button"
                    className={type === "text" ? "is-active" : ""}
                    onClick={() => setType("text")}
                    disabled={busy}
                    aria-pressed={type === "text"}
                  >
                    {t("watermarkImage.text")}
                  </button>
                  <button
                    type="button"
                    className={type === "image" ? "is-active" : ""}
                    onClick={() => setType("image")}
                    disabled={busy}
                    aria-pressed={type === "image"}
                  >
                    {t("watermarkImage.imageLogo")}
                  </button>
                </div>
              </div>

              {type === "text" ? (
                <div className="watermark-image-control-group">
                  <label className="watermark-image-control-title" htmlFor="watermark-image-text">
                    {t("watermarkImage.watermarkText")}
                  </label>
                  <input
                    id="watermark-image-text"
                    type="text"
                    value={text}
                    maxLength={120}
                    onChange={(event) => setText(event.target.value)}
                    disabled={busy}
                    placeholder={t("watermarkImage.enterWatermarkText")}
                  />
                  <div className="watermark-image-inline-fields" style={{ marginTop: "0.75rem" }}>
                    <label>
                      {t("watermarkImage.color")}
                      <input
                        type="color"
                        value={color}
                        onChange={(event) => setColor(event.target.value)}
                        disabled={busy}
                      />
                    </label>
                    <label>
                      {t("watermarkImage.font")}
                      <select
                        value={font}
                        onChange={(event) => setFont(event.target.value)}
                        disabled={busy}
                      >
                        <option value="Arial, sans-serif">{t("watermarkImage.sansSerif")}</option>
                        <option value="Georgia, serif">{t("watermarkImage.serif")}</option>
                        <option value="monospace">{t("watermarkImage.monospace")}</option>
                      </select>
                    </label>
                  </div>
                </div>
              ) : (
                <div className="watermark-image-control-group">
                  <span className="watermark-image-control-title">
                    {t("watermarkImage.watermarkImage")}
                  </span>
                  {watermarkFile ? (
                    <div className="watermark-image-logo-row">
                      <UploadedFileName value={watermarkFile.name} />
                      <button
                        type="button"
                        className="watermark-image-secondary-button"
                        onClick={() => watermarkInputRef.current?.click()}
                        disabled={busy}
                      >
                        {t("watermarkImage.replace")}
                      </button>
                      <button
                        type="button"
                        className="watermark-image-secondary-button"
                        onClick={removeWatermarkImage}
                        disabled={busy}
                      >
                        {t("watermarkImage.removeWatermark")}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="watermark-image-secondary-button"
                      onClick={() => watermarkInputRef.current?.click()}
                      disabled={busy}
                    >
                      {watermarkLoading
                        ? t("watermarkImage.loadingLogo")
                        : t("watermarkImage.uploadWatermarkImage")}
                    </button>
                  )}
                </div>
              )}

              <div className="watermark-image-control-group">
                <div className="watermark-image-control-heading">
                  <label htmlFor="watermark-image-size">{t("watermarkImage.size")}</label>
                  <output>{size}%</output>
                </div>
                <input
                  id="watermark-image-size"
                  type="range"
                  min="2"
                  max="40"
                  step="1"
                  value={size}
                  onChange={(event) => setSize(Number(event.target.value))}
                  disabled={busy}
                />
              </div>

              <div className="watermark-image-control-group">
                <div className="watermark-image-control-heading">
                  <label htmlFor="watermark-image-opacity">{t("watermarkImage.opacity")}</label>
                  <output>{opacity}%</output>
                </div>
                <input
                  id="watermark-image-opacity"
                  type="range"
                  min="5"
                  max="100"
                  step="1"
                  value={opacity}
                  onChange={(event) => setOpacity(Number(event.target.value))}
                  disabled={busy}
                />
              </div>

              <div className="watermark-image-control-group">
                <div className="watermark-image-control-heading">
                  <label htmlFor="watermark-image-rotation">{t("watermarkImage.rotation")}</label>
                  <output>{rotation}ֲ°</output>
                </div>
                <input
                  id="watermark-image-rotation"
                  type="range"
                  min="-180"
                  max="180"
                  step="1"
                  value={rotation}
                  onChange={(event) => setRotation(Number(event.target.value))}
                  disabled={busy}
                />
              </div>

              <div className="watermark-image-control-group">
                <span className="watermark-image-control-title">{t("watermarkImage.layout")}</span>
                <div className="watermark-image-segmented">
                  <button
                    type="button"
                    className={mode === "single" ? "is-active" : ""}
                    onClick={() => setMode("single")}
                    disabled={busy}
                    aria-pressed={mode === "single"}
                  >
                    {t("watermarkImage.single")}
                  </button>
                  <button
                    type="button"
                    className={mode === "tiled" ? "is-active" : ""}
                    onClick={() => setMode("tiled")}
                    disabled={busy}
                    aria-pressed={mode === "tiled"}
                  >
                    {t("watermarkImage.tiled")}
                  </button>
                </div>
              </div>

              {mode === "single" ? (
                <>
                  <div className="watermark-image-control-group">
                    <span className="watermark-image-control-title">
                      {t("watermarkImage.position")}
                    </span>
                    <div className="watermark-image-position-grid">
                      {positions.map((item) => (
                        <button
                          key={item.value}
                          type="button"
                          className={position === item.value ? "is-active" : ""}
                          onClick={() => setPosition(item.value)}
                          disabled={busy}
                          aria-label={item.label}
                          aria-pressed={position === item.value}
                          title={item.label}
                        >
                          <span />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="watermark-image-control-group">
                    <div className="watermark-image-control-heading">
                      <label htmlFor="watermark-image-margin">
                        {t("watermarkImage.edgeMargin")}
                      </label>
                      <output>{margin}%</output>
                    </div>
                    <input
                      id="watermark-image-margin"
                      type="range"
                      min="0"
                      max="20"
                      step="1"
                      value={margin}
                      onChange={(event) => setMargin(Number(event.target.value))}
                      disabled={busy || position === "free"}
                    />
                  </div>
                </>
              ) : (
                <div className="watermark-image-control-group">
                  <div className="watermark-image-control-heading">
                    <label htmlFor="watermark-image-gap">
                      {t("watermarkImage.tileSpacing")}
                    </label>
                    <output>{gap}%</output>
                  </div>
                  <input
                    id="watermark-image-gap"
                    type="range"
                    min="0"
                    max="300"
                    step="5"
                    value={gap}
                    onChange={(event) => setGap(Number(event.target.value))}
                    disabled={busy}
                  />
                </div>
              )}
            </div>

            <div className={`${styles.settingsCard} ${styles.exportSettings} watermark-image-export-settings`}>
              <label>
                <span className="watermark-image-control-title">
                  {t("watermarkImage.outputFormat")}
                </span>
                <select
                  value={format}
                  onChange={(event) => setFormat(event.target.value as OutputFormat)}
                  disabled={busy}
                >
                  <option value="png">PNG</option>
                  <option value="jpeg">JPG</option>
                </select>
              </label>

              {format === "jpeg" && (
                <label>
                  <span className="watermark-image-control-title">
                    {t("watermarkImage.quality")}
                  </span>
                  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <input
                      type="range"
                      min="50"
                      max="100"
                      step="1"
                      value={quality}
                      onChange={(event) => setQuality(Number(event.target.value))}
                      disabled={busy}
                    />
                    <output>{quality}%</output>
                  </div>
                </label>
              )}
            </div>
          </div>

          <div className={styles.previewColumn}>
            <div className={`${styles.previewPanel} watermark-image-preview-panel`}>
              <div className="watermark-image-section-heading">
                <span>{t("watermarkImage.preview")}</span>
                {selectedImage && (
                  <span>
                    {formatNumber(selectedImage.width)} ֳ— {formatNumber(selectedImage.height)} px
                  </span>
                )}
              </div>
              <div className={`${styles.previewStage} watermark-image-preview-stage`}>
                <canvas
                  ref={previewCanvasRef}
                  className={`watermark-image-preview${mode === "single" ? " is-draggable" : ""}`}
                  aria-label={t("watermarkImage.livePreviewAria")}
                  onPointerDown={handlePreviewPointerDown}
                  onPointerMove={handlePreviewPointerMove}
                  onPointerUp={handlePreviewPointerUp}
                  onPointerCancel={handlePreviewPointerUp}
                  onLostPointerCapture={handlePreviewPointerUp}
                />
              </div>
              {mode === "single" && (
                <p className="watermark-image-hint">
                  {t("watermarkImage.dragHint")}
                </p>
              )}
              {selectedImage && (
                <p
                  className="watermark-image-preview-name"
                  title={selectedImage.file.name}
                  style={{ marginTop: "0.5rem" }}
                >
                  <UploadedFileName value={selectedImage.file.name} />
                </p>
              )}
            </div>

            <div className={`${styles.actions} watermark-image-actions`}>
              <button
                type="button"
                className="watermark-image-secondary-button"
                onClick={resetSettings}
                disabled={busy}
              >
                {t("watermarkImage.resetSettings")}
              </button>
              <button
                type="button"
                className="watermark-image-export-button"
                style={{ width: "auto", minWidth: "220px", padding: "0.75rem 1.5rem" }}
                onClick={() => void handleExport()}
                disabled={busy || (type === "image" && !watermarkFile)}
              >
                {exporting
                  ? t("watermarkImage.processingProgress", {
                      progress,
                      total: files.length,
                    })
                  : files.length > 1
                    ? t("watermarkImage.watermarkAndDownloadImages", {
                        count: files.length,
                      })
                    : t("watermarkImage.addWatermarkDownload")}
              </button>
            </div>
          </div>
        </div>
      )}

      {error && (
        <p className="watermark-image-message is-error" role="alert">
          {error}
        </p>
      )}
      {message && (
        <p className="watermark-image-message is-success" role="status">
          {message}
        </p>
      )}

      <GlobalToolUploadArea
        inputRef={inputRef}
        onChange={handleInputChange}
        onFilesDrop={(files) => void addFiles(Array.from(files))}
        disabled={busy}
        accept="image/*,.heic,.heif"
        multiple
        showTrigger={false}
        showHelper={false}
      />
    </section>

    <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/watermark-image-illustration.png"
            alt="Before and after example showing a text watermark added to an image"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
    <RelatedToolsSection items={relatedTools} />
  </main>
);

}
