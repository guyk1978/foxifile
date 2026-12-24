
"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type PointerEvent,
} from "react";
import { getImageSourceBlob } from "./imageFileDecoder";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import UploadedFileName from "@/components/UploadedFileName";
import JSZip from "jszip";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import styles from "./BlurRedactImageWorkspace.module.css";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import useLocalization from "@/features/localization/useLocalization";

import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
const MAX_FILE_SIZE = 40 * 1024 * 1024;
const MAX_IMAGE_PIXELS = 100_000_000;
const MIN_REGION_SIZE = 4;

type EffectType = "blur" | "pixelate" | "redact";

type Region = {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  effect: EffectType;
  blurStrength: number;
  pixelSize: number;
};

type ImageEntry = {
  id: number;
  file: File;
  blob: Blob;
  previewUrl: string;
  width: number;
  height: number;
  bitmap: ImageBitmap;
  regions: Region[];
};

type PointerStart = {
  pointerId: number;
  x: number;
  y: number;
};

const DEFAULT_BLUR_STRENGTH = 12;
const DEFAULT_PIXEL_SIZE = 10;

function getSupportedImage(file: File): boolean {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";

  return (
    file.type.startsWith("image/") ||
    extension === "heic" ||
    extension === "heif"
  );
}

function getBaseName(filename: string): string {
  const lastDot = filename.lastIndexOf(".");
  return lastDot > 0 ? filename.slice(0, lastDot) : filename;
}

function safeFilename(filename: string): string {
  return (
    filename
      .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-")
      .replace(/[. ]+$/g, "")
      .trim() || "image"
  );
}

function canvasToPng(
  canvas: HTMLCanvasElement,
  t: (key: string, values?: Record<string, string | number>) => string,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob || blob.type !== "image/png") {
        reject(new Error(t("blurRedactImage.pngCreationError")));
        return;
      }

      resolve(blob);
    }, "image/png");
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

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function getEffectLabel(
  effect: EffectType,
  t: (key: string) => string,
): string {
  if (effect === "blur") return t("blurRedactImage.blur");
  if (effect === "pixelate") return t("blurRedactImage.pixelate");
  return t("blurRedactImage.redact");
}

function drawRegions(
  canvas: HTMLCanvasElement,
  bitmap: ImageBitmap,
  regions: Region[],
  t: (key: string) => string,
): void {
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error(t("blurRedactImage.previewPrepareError"));
  }

  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0);

  for (const region of regions) {
    const x = Math.round(region.x);
    const y = Math.round(region.y);
    const width = Math.max(1, Math.round(region.width));
    const height = Math.max(1, Math.round(region.height));

    if (region.effect === "redact") {
      context.fillStyle = "#000000";
      context.fillRect(x, y, width, height);
      continue;
    }

    if (region.effect === "blur") {
      const blurRadius = clamp(region.blurStrength, 1, 40);
      const padding = blurRadius * 2;
      const sourceX = Math.max(0, x - padding);
      const sourceY = Math.max(0, y - padding);
      const sourceRight = Math.min(canvas.width, x + width + padding);
      const sourceBottom = Math.min(canvas.height, y + height + padding);
      const sourceWidth = sourceRight - sourceX;
      const sourceHeight = sourceBottom - sourceY;

      const patch = document.createElement("canvas");
      patch.width = sourceWidth;
      patch.height = sourceHeight;

      const patchContext = patch.getContext("2d");

      if (!patchContext) {
        throw new Error(t("blurRedactImage.blurPreviewError"));
      }

      patchContext.drawImage(
        canvas,
        sourceX,
        sourceY,
        sourceWidth,
        sourceHeight,
        0,
        0,
        sourceWidth,
        sourceHeight,
      );

      context.save();
      context.beginPath();
      context.rect(x, y, width, height);
      context.clip();
      context.filter = `blur(${blurRadius}px)`;
      context.drawImage(patch, sourceX, sourceY);
      context.restore();

      patch.width = 0;
      patch.height = 0;
      continue;
    }

    const pixelSize = clamp(region.pixelSize, 2, 40);
    const smallWidth = Math.max(1, Math.ceil(width / pixelSize));
    const smallHeight = Math.max(1, Math.ceil(height / pixelSize));
    const pixelCanvas = document.createElement("canvas");

    pixelCanvas.width = smallWidth;
    pixelCanvas.height = smallHeight;

    const pixelContext = pixelCanvas.getContext("2d");

    if (!pixelContext) {
      throw new Error(t("blurRedactImage.pixelatePreviewError"));
    }

    pixelContext.imageSmoothingEnabled = true;
    pixelContext.drawImage(
      canvas,
      x,
      y,
      width,
      height,
      0,
      0,
      smallWidth,
      smallHeight,
    );

    context.save();
    context.imageSmoothingEnabled = false;
    context.drawImage(
      pixelCanvas,
      0,
      0,
      smallWidth,
      smallHeight,
      x,
      y,
      width,
      height,
    );
    context.restore();

    pixelCanvas.width = 0;
    pixelCanvas.height = 0;
  }
}

export default function BlurRedactImageWorkspace() {
  const { t, language } = useLocalization();
  const {
    header,
    setHasFiles,
    setOpenFilePicker,
  } = useToolFileState();

  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<PointerStart | null>(null);
  const nextIdRef = useRef(1);
  const nextRegionIdRef = useRef(1);
  const objectUrlsRef = useRef(new Set<string>());
  const filesRef = useRef<ImageEntry[]>([]);

  const [files, setFiles] = useState<ImageEntry[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [selectedRegionId, setSelectedRegionId] = useState<number | null>(null);
  const [effect, setEffect] = useState<EffectType>("blur");
  const [blurStrength, setBlurStrength] = useState(DEFAULT_BLUR_STRENGTH);
  const [pixelSize, setPixelSize] = useState(DEFAULT_PIXEL_SIZE);
  const [zoom, setZoom] = useState(100);
  const [draft, setDraft] = useState<Region | null>(null);

  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const relatedTools = getRelatedTools("blur-redact-image", "image", 12) ?? [];
  const toolContent = getToolContent(language, "blur-redact-image");

  const busy = loading || exporting;
  const selectedImage =
    files.find((item) => item.id === selectedId) ?? files[0] ?? null;

  const selectedRegion =
    selectedImage?.regions.find((region) => region.id === selectedRegionId) ??
    null;

  filesRef.current = files;

  useEffect(() => {
    setHasFiles(files.length > 0);
  }, [files.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());

    return () => {
      setOpenFilePicker(null);
    };
  }, [setOpenFilePicker]);

  useEffect(() => {
    return () => {
      for (const url of objectUrlsRef.current) {
        URL.revokeObjectURL(url);
      }

      objectUrlsRef.current.clear();

      for (const file of filesRef.current) {
        file.bitmap.close();
      }
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas || !selectedImage) return;

    try {
      drawRegions(canvas, selectedImage.bitmap, selectedImage.regions, t);
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("blurRedactImage.previewUpdateError"),
      );
    }
  }, [selectedImage, t]);

  async function addFiles(selected: File[]) {
    if (busy || selected.length === 0) return;

    setError("");
    setMessage("");
    setLoading(true);

    const added: ImageEntry[] = [];
    let rejected = 0;

    try {
      for (const file of selected) {
        if (
          !getSupportedImage(file) ||
          file.size === 0 ||
          file.size > MAX_FILE_SIZE
        ) {
          rejected += 1;
          continue;
        }

        let bitmap: ImageBitmap | null = null;
        let previewUrl: string | null = null;
        let retained = false;

        try {
          const blob = await getImageSourceBlob(file);
          bitmap = await createImageBitmap(blob);

          const pixels = bitmap.width * bitmap.height;

          if (
            !bitmap.width ||
            !bitmap.height ||
            pixels > MAX_IMAGE_PIXELS
          ) {
            rejected += 1;
            continue;
          }

          previewUrl = URL.createObjectURL(blob);
          objectUrlsRef.current.add(previewUrl);

          const entry: ImageEntry = {
            id: ++nextIdRef.current,
            file,
            blob,
            previewUrl,
            width: bitmap.width,
            height: bitmap.height,
            bitmap,
            regions: [],
          };

          added.push(entry);
          retained = true;
        } catch {
          rejected += 1;
        } finally {
          if (!retained) {
            bitmap?.close();

            if (previewUrl) {
              URL.revokeObjectURL(previewUrl);
              objectUrlsRef.current.delete(previewUrl);
            }
          }
        }
      }

      if (added.length > 0) {
        setFiles((current) => [...current, ...added]);
        setSelectedId((current) => current ?? added[0].id);
      }

      if (added.length === 0 && rejected > 0) {
        setError(t("blurRedactImage.noSupportedImages"));
      } else if (rejected > 0) {
        setMessage(
          t("blurRedactImage.imagesAddedSkipped", {
            count: added.length,
            rejected,
          }),
        );
      } else if (added.length > 0) {
        setMessage(
          t("blurRedactImage.imagesAddedSuccess", {
            count: added.length,
          }),
        );
      }
    } finally {
      setLoading(false);
    }
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? []);
    event.target.value = "";
    void addFiles(selected);
  }

  function removeFile(id: number) {
    if (busy) return;

    const removed = files.find((item) => item.id === id);

    if (removed) {
      URL.revokeObjectURL(removed.previewUrl);
      objectUrlsRef.current.delete(removed.previewUrl);
      removed.bitmap.close();
    }

    const remaining = files.filter((item) => item.id !== id);
    setFiles(remaining);

    if (selectedId === id) {
      setSelectedId(remaining[0]?.id ?? null);
      setSelectedRegionId(null);
      setZoom(100);
    }

    setError("");
    setMessage("");
  }

  function selectImage(id: number) {
    if (busy) return;

    setSelectedId(id);
    setSelectedRegionId(null);
    setDraft(null);
    setZoom(100);
    setError("");
    setMessage("");
  }

  function getImagePoint(
    event: PointerEvent<HTMLCanvasElement>,
  ): { x: number; y: number } | null {
    const canvas = canvasRef.current;

    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();

    if (!rect.width || !rect.height) return null;

    return {
      x: clamp(
        ((event.clientX - rect.left) / rect.width) * canvas.width,
        0,
        canvas.width,
      ),
      y: clamp(
        ((event.clientY - rect.top) / rect.height) * canvas.height,
        0,
        canvas.height,
      ),
    };
  }

  function handlePointerDown(event: PointerEvent<HTMLCanvasElement>) {
    if (!selectedImage || busy || event.button !== 0) return;

    const point = getImagePoint(event);

    if (!point) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);

    setSelectedRegionId(null);

    pointerRef.current = {
      pointerId: event.pointerId,
      x: point.x,
      y: point.y,
    };

    setDraft({
      id: 0,
      x: point.x,
      y: point.y,
      width: 0,
      height: 0,
      effect,
      blurStrength,
      pixelSize,
    });

    setMessage("");
  }

  function handlePointerMove(event: PointerEvent<HTMLCanvasElement>) {
    const start = pointerRef.current;

    if (!start || start.pointerId !== event.pointerId) return;

    const point = getImagePoint(event);

    if (!point) return;

    setDraft({
      id: 0,
      x: Math.min(start.x, point.x),
      y: Math.min(start.y, point.y),
      width: Math.abs(point.x - start.x),
      height: Math.abs(point.y - start.y),
      effect,
      blurStrength,
      pixelSize,
    });
  }

  function handlePointerUp(event: PointerEvent<HTMLCanvasElement>) {
    const start = pointerRef.current;

    if (!start || start.pointerId !== event.pointerId || !selectedImage) {
      return;
    }

    const point = getImagePoint(event);
    pointerRef.current = null;

    if (!point) {
      setDraft(null);
      return;
    }

    const x = Math.min(start.x, point.x);
    const y = Math.min(start.y, point.y);
    const width = Math.abs(point.x - start.x);
    const height = Math.abs(point.y - start.y);

    setDraft(null);

    if (width < MIN_REGION_SIZE || height < MIN_REGION_SIZE) {
      setMessage(t("blurRedactImage.areaTooSmall"));
      return;
    }

    const newRegion: Region = {
      id: nextRegionIdRef.current++,
      x,
      y,
      width,
      height,
      effect,
      blurStrength,
      pixelSize,
    };

    setFiles((current) =>
      current.map((file) =>
        file.id === selectedImage.id
          ? { ...file, regions: [...file.regions, newRegion] }
          : file,
      ),
    );

    setSelectedRegionId(newRegion.id);
    setMessage(
      t("blurRedactImage.areaAdded", {
        effect: getEffectLabel(effect, t),
      }),
    );
  }

  function handlePointerCancel(event: PointerEvent<HTMLCanvasElement>) {
    if (pointerRef.current?.pointerId !== event.pointerId) return;

    pointerRef.current = null;
    setDraft(null);
  }

  function updateSelectedRegion(updates: Partial<Region>) {
    if (!selectedImage || !selectedRegionId || busy) return;

    setFiles((current) =>
      current.map((file) =>
        file.id === selectedImage.id
          ? {
              ...file,
              regions: file.regions.map((region) =>
                region.id === selectedRegionId
                  ? { ...region, ...updates }
                  : region,
              ),
            }
          : file,
      ),
    );
  }

  function chooseEffect(nextEffect: EffectType) {
    if (busy) return;

    setEffect(nextEffect);

    if (selectedRegion) {
      updateSelectedRegion({ effect: nextEffect });
      setMessage(
        t("blurRedactImage.effectChanged", {
          effect: getEffectLabel(nextEffect, t),
        }),
      );
    }
  }

  function changeBlurStrength(value: number) {
    const nextValue = clamp(value, 1, 40);

    setBlurStrength(nextValue);

    if (selectedRegion?.effect === "blur") {
      updateSelectedRegion({ blurStrength: nextValue });
    }
  }

  function changePixelSize(value: number) {
    const nextValue = clamp(value, 2, 40);

    setPixelSize(nextValue);

    if (selectedRegion?.effect === "pixelate") {
      updateSelectedRegion({ pixelSize: nextValue });
    }
  }

  function selectRegion(region: Region) {
    if (busy) return;

    setSelectedRegionId(region.id);
    setEffect(region.effect);
    setBlurStrength(region.blurStrength);
    setPixelSize(region.pixelSize);
    setMessage(
      t("blurRedactImage.areaSelected", {
        count: (selectedImage?.regions.indexOf(region) ?? -1) + 1,
      }),
    );
  }

  function deleteSelectedRegion() {
    if (!selectedImage || !selectedRegion || busy) return;

    setFiles((current) =>
      current.map((file) =>
        file.id === selectedImage.id
          ? {
              ...file,
              regions: file.regions.filter(
                (region) => region.id !== selectedRegion.id,
              ),
            }
          : file,
      ),
    );

    setSelectedRegionId(null);
    setMessage(t("blurRedactImage.areaRemoved"));
    setError("");
  }

  function undoLast() {
    if (!selectedImage || !selectedImage.regions.length || busy) return;

    const lastRegion = selectedImage.regions[selectedImage.regions.length - 1];

    setFiles((current) =>
      current.map((file) =>
        file.id === selectedImage.id
          ? { ...file, regions: file.regions.slice(0, -1) }
          : file,
      ),
    );

    if (selectedRegionId === lastRegion.id) {
      setSelectedRegionId(null);
    }

    setMessage(t("blurRedactImage.lastAreaRemoved"));
    setError("");
  }

  function clearAll() {
    if (!selectedImage || !selectedImage.regions.length || busy) return;

    setFiles((current) =>
      current.map((file) =>
        file.id === selectedImage.id ? { ...file, regions: [] } : file,
      ),
    );

    setSelectedRegionId(null);
    setDraft(null);
    setMessage(t("blurRedactImage.allAreasCleared"));
    setError("");
  }

  async function renderEditedCanvas(entry: ImageEntry): Promise<Blob> {
    const tempCanvas = document.createElement("canvas");

    try {
      drawRegions(tempCanvas, entry.bitmap, entry.regions, t);
      return await canvasToPng(tempCanvas, t);
    } finally {
      tempCanvas.width = 0;
      tempCanvas.height = 0;
    }
  }

  async function handleDownload() {
    if (files.length === 0 || busy) return;

    setError("");
    setMessage("");
    setExporting(true);

    const snapshot = [...files];
    const editedEntries = snapshot.filter((entry) => entry.regions.length > 0);
    const zip = editedEntries.length > 1 ? new JSZip() : null;
    const usedNames = new Set<string>();

    try {
      for (const entry of editedEntries) {
        const blob = await renderEditedCanvas(entry);
        const base = safeFilename(getBaseName(entry.file.name));

        let filename = `${base}-edited.png`;
        let suffix = 2;

        while (usedNames.has(filename.toLowerCase())) {
          filename = `${base}-edited-${suffix}.png`;
          suffix++;
        }

        usedNames.add(filename.toLowerCase());

        if (zip) {
          zip.file(filename, blob, { compression: "STORE" });
        } else {
          downloadBlob(blob, filename);
        }
      }

      if (zip) {
        const archive = await zip.generateAsync({
          type: "blob",
          compression: "STORE",
        });

        downloadBlob(archive, "edited-images.zip");
      }

      setMessage(t("blurRedactImage.downloadSuccess"));
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("blurRedactImage.exportError"),
      );
    } finally {
      setExporting(false);
    }
  }


  return (
  <main className={styles.page}>
    <section
      className={`${styles.workspace} tool-workspace blur-redact-image-workspace`}
      aria-label={t("blurRedactImage.workspace")}
    >
      <div
        className={
          files.length === 0 ? styles.emptyState : styles.filePickerHost
        }
      >
        {files.length === 0 && (
          <div className="tool-page-header">{header}</div>
        )}

        <GlobalToolUploadArea
          inputRef={inputRef}
          onChange={handleInputChange}
          onFilesDrop={(selectedFiles) =>
            void addFiles(Array.from(selectedFiles))
          }
          disabled={busy}
          showTrigger={files.length === 0}
          showHelper={files.length === 0}
          emptyState={files.length === 0}
          accept="image/jpeg,image/png,image/webp,image/bmp,.jpg,.jpeg,.png,.webp,.bmp,.heic,.heif"
          multiple
          instructionText={t("blurRedactImage.uploadInstruction")}
          triggerLabel={
            loading
              ? t("blurRedactImage.loading")
              : t("blurRedactImage.uploadButton")
          }
          helperText={t("upload.privacy")}
          wrapperClassName="clean-upload-area ff-global-upload-frame"
          icon={
            <svg
              width="48"
              height="48"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="6"
                y="11"
                width="52"
                height="42"
                rx="5"
                stroke="#FF713D"
                strokeWidth="2.2"
              />
              <circle cx="19" cy="23" r="4" fill="#8CC4FF" />
              <path
                d="M9 45L22 31L30 39L40 27L55 43V48H9V45Z"
                fill="#1768C4"
                stroke="#8CC4FF"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <circle
                cx="19"
                cy="23"
                r="7"
                stroke="#8CC4FF"
                strokeWidth="1.4"
                strokeDasharray="2 2"
              />
              <rect
                x="29"
                y="31"
                width="23"
                height="9"
                rx="2"
                fill="#FF5722"
                stroke="#FF9A73"
                strokeWidth="1.3"
              />
              <path
                d="M33 35.5H48"
                stroke="#FFFFFF"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M13 8H18M46 8H51M13 56H18M46 56H51"
                stroke="#8CC4FF"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          }
        />
      </div>

      {files.length > 0 && selectedImage && (
        <div className={styles.editor}>
          <div className={styles.editorHeader}>
            <div>
              <h2 className={styles.editorTitle}>
                {t("blurRedactImage.editorTitle")}
              </h2>
              <p className={styles.editorSubtitle}>
                {t("blurRedactImage.subtitle")}
              </p>
            </div>

            <div className={styles.imageCount}>
              {files.length}{" "}
              {t(
                files.length === 1
                  ? "blurRedactImage.image"
                  : "blurRedactImage.images",
              )}
            </div>
          </div>

          <div className={styles.editorLayout}>
            <aside className={styles.sidebar}>
              <section className={styles.panel}>
                <div className={styles.panelHeading}>
                  <h3>{t("blurRedactImage.imagesHeading")}</h3>
                  <span>{files.length}</span>
                </div>

                <div className={styles.fileList}>
                  {files.map((entry) => (
                    <div
                      key={entry.id}
                      className={`${styles.fileRow} ${
                        selectedImage.id === entry.id
                          ? styles.fileRowActive
                          : ""
                      }`}
                    >
                      <button
                        type="button"
                        className={styles.fileSelect}
                        onClick={() => selectImage(entry.id)}
                        disabled={busy}
                        aria-pressed={selectedImage.id === entry.id}
                      >
                        <img src={entry.previewUrl} alt="" />

                        <span className={styles.fileDetails}>
                          <strong title={entry.file.name}>
                            <UploadedFileName
                              value={entry.file.name}
                              focusable={false}
                            />
                          </strong>

                          <small>
                            {entry.width.toLocaleString()} ֳ—{" "}
                            {entry.height.toLocaleString()} px
                          </small>

                          <small>
                            {entry.regions.length}{" "}
                            {t(
                              entry.regions.length === 1
                                ? "blurRedactImage.area"
                                : "blurRedactImage.areas",
                            )}{" "}
                            {t("blurRedactImage.edited")}
                          </small>
                        </span>
                      </button>

                      <button
                        type="button"
                        className={styles.removeFile}
                        onClick={() => removeFile(entry.id)}
                        disabled={busy}
                        aria-label={`${t("blurRedactImage.removeImage")} ${entry.file.name}`}
                        title={t("blurRedactImage.removeImage")}
                      >
                        ֳ—
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              <section className={styles.panel}>
                <div className={styles.panelHeading}>
                  <h3>{t("blurRedactImage.chooseEffect")}</h3>
                </div>

                <div className={styles.effectList}>
                  {(
                    [
                      {
                        value: "blur",
                        title: t("blurRedactImage.blur"),
                        description: t("blurRedactImage.blurDescription"),
                        symbol: "ג—",
                      },
                      {
                        value: "pixelate",
                        title: t("blurRedactImage.pixelate"),
                        description: t("blurRedactImage.pixelateDescription"),
                        symbol: "ג–¦",
                      },
                      {
                        value: "redact",
                        title: t("blurRedactImage.redact"),
                        description: t("blurRedactImage.redactDescription"),
                        symbol: "ג– ",
                      },
                    ] as const
                  ).map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      className={`${styles.effectButton} ${
                        effect === option.value ? styles.effectActive : ""
                      }`}
                      onClick={() => chooseEffect(option.value)}
                      disabled={busy}
                      aria-pressed={effect === option.value}
                    >
                      <span className={styles.effectIcon}>
                        {option.symbol}
                      </span>

                      <span className={styles.effectText}>
                        <strong>{option.title}</strong>
                        <small>{option.description}</small>
                      </span>

                      <span className={styles.effectCheck}>
                        {effect === option.value ? "ג“" : ""}
                      </span>
                    </button>
                  ))}
                </div>

                {effect === "blur" && (
                  <div className={styles.settingControl}>
                    <div className={styles.settingLabel}>
                      <label htmlFor="blur-strength">
                        {t("blurRedactImage.intensity")}
                      </label>
                      <strong>{blurStrength}px</strong>
                    </div>

                    <input
                      id="blur-strength"
                      type="range"
                      min="1"
                      max="40"
                      step="1"
                      value={blurStrength}
                      onChange={(event) =>
                        changeBlurStrength(Number(event.target.value))
                      }
                      disabled={busy}
                    />

                    <div className={styles.rangeLabels}>
                      <span>{t("blurRedactImage.light")}</span>
                      <span>{t("blurRedactImage.strong")}</span>
                    </div>
                  </div>
                )}

                {effect === "pixelate" && (
                  <div className={styles.settingControl}>
                    <div className={styles.settingLabel}>
                      <label htmlFor="pixel-size">
                        {t("blurRedactImage.pixelSize")}
                      </label>
                      <strong>{pixelSize}px</strong>
                    </div>

                    <input
                      id="pixel-size"
                      type="range"
                      min="2"
                      max="40"
                      step="1"
                      value={pixelSize}
                      onChange={(event) =>
                        changePixelSize(Number(event.target.value))
                      }
                      disabled={busy}
                    />

                    <div className={styles.rangeLabels}>
                      <span>{t("blurRedactImage.fine")}</span>
                      <span>{t("blurRedactImage.coarse")}</span>
                    </div>
                  </div>
                )}

                <div className={styles.tip}>
                  <strong>{t("blurRedactImage.howToUse")}</strong>
                  <p>{t("blurRedactImage.instructions")}</p>
                </div>

                <div className={styles.warning}>
                  <strong>{t("blurRedactImage.privacyTip")}</strong>
                  <p>{t("blurRedactImage.privacyWarning")}</p>
                </div>
              </section>

              <section className={styles.panel}>
                <div className={styles.panelHeading}>
                  <h3>{t("blurRedactImage.editedAreas")}</h3>
                  <span>{selectedImage.regions.length}</span>
                </div>

                {selectedImage.regions.length === 0 ? (
                  <p className={styles.noRegions}>
                    {t("blurRedactImage.noAreas")}
                  </p>
                ) : (
                  <div className={styles.regionList}>
                    {selectedImage.regions.map((region, index) => (
                      <div
                        key={region.id}
                        className={`${styles.regionRow} ${
                          selectedRegionId === region.id
                            ? styles.regionRowActive
                            : ""
                        }`}
                      >
                        <button
                          type="button"
                          className={styles.regionSelect}
                          onClick={() => selectRegion(region)}
                          disabled={busy}
                          aria-pressed={selectedRegionId === region.id}
                        >
                          <span className={styles.regionNumber}>
                            {index + 1}
                          </span>

                          <span className={styles.regionDetails}>
                            <strong>
                              {t(
                                region.effect === "blur"
                                  ? "blurRedactImage.blur"
                                  : region.effect === "pixelate"
                                    ? "blurRedactImage.pixelate"
                                    : "blurRedactImage.redact",
                              )}
                            </strong>
                            <small>
                              {Math.round(region.width)} ֳ—{" "}
                              {Math.round(region.height)} px
                            </small>
                          </span>
                        </button>

                        <button
                          type="button"
                          className={styles.regionDelete}
                          onClick={() => {
                            setSelectedRegionId(region.id);
                            setFiles((current) =>
                              current.map((file) =>
                                file.id === selectedImage.id
                                  ? {
                                      ...file,
                                      regions: file.regions.filter(
                                        (item) => item.id !== region.id,
                                      ),
                                    }
                                  : file,
                              ),
                            );
                            setSelectedRegionId(null);
                            setMessage(t("blurRedactImage.areaRemoved"));
                          }}
                          disabled={busy}
                          aria-label={`${t("blurRedactImage.deleteArea")} ${index + 1}`}
                          title={t("blurRedactImage.deleteArea")}
                        >
                          ֳ—
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {selectedRegion && (
                  <div className={styles.selectedRegionInfo}>
                    <span>
                      {t("blurRedactImage.editingArea")}{" "}
                      {selectedImage.regions.findIndex(
                        (region) => region.id === selectedRegion.id,
                      ) + 1}
                    </span>

                    <button
                      type="button"
                      onClick={deleteSelectedRegion}
                      disabled={busy}
                    >
                      {t("blurRedactImage.deleteSelected")}
                    </button>
                  </div>
                )}
              </section>
            </aside>

            <div className={styles.mainEditor}>
              <section className={styles.previewPanel}>
                <div className={styles.previewHeader}>
                  <div>
                    <h3>{t("blurRedactImage.previewEditor")}</h3>
                    <p title={selectedImage.file.name}>
                      {selectedImage.file.name}
                    </p>
                  </div>

                  <span>
                    {selectedImage.width.toLocaleString()} ֳ—{" "}
                    {selectedImage.height.toLocaleString()} px
                  </span>
                </div>

                <div className={styles.zoomToolbar}>
                  <span>{t("blurRedactImage.zoom")}</span>

                  <button
                    type="button"
                    onClick={() =>
                      setZoom((value) => clamp(value - 10, 50, 200))
                    }
                    disabled={zoom <= 50}
                    aria-label={t("blurRedactImage.zoomOut")}
                    title={t("blurRedactImage.zoomOut")}
                  >
                    גˆ’
                  </button>

                  <strong>{zoom}%</strong>

                  <button
                    type="button"
                    onClick={() =>
                      setZoom((value) => clamp(value + 10, 50, 200))
                    }
                    disabled={zoom >= 200}
                    aria-label={t("blurRedactImage.zoomIn")}
                    title={t("blurRedactImage.zoomIn")}
                  >
                    +
                  </button>

                  <button
                    type="button"
                    className={styles.fitButton}
                    onClick={() => setZoom(100)}
                  >
                    {t("blurRedactImage.fit")}
                  </button>
                </div>

                <div className={styles.canvasStage}>
                  <div
                    className={styles.canvasWrap}
                    style={{ width: `${zoom}%` }}
                  >
                    <canvas
                      ref={canvasRef}
                      className="blur-redact-image-canvas"
                      onPointerDown={handlePointerDown}
                      onPointerMove={handlePointerMove}
                      onPointerUp={handlePointerUp}
                      onPointerCancel={handlePointerCancel}
                      onLostPointerCapture={handlePointerCancel}
                      aria-label={t("blurRedactImage.canvasLabel")}
                    />

                    {(selectedImage.regions.length > 0 || draft) && (
                      <svg
                        className={styles.canvasOverlay}
                        viewBox={`0 0 ${selectedImage.width} ${selectedImage.height}`}
                        preserveAspectRatio="none"
                      >
                        {selectedImage.regions.map((region, index) => (
                          <g key={region.id}>
                            <rect
                              x={region.x}
                              y={region.y}
                              width={region.width}
                              height={region.height}
                              className={`blur-redact-image-region blur-redact-image-region-${region.effect} ${
                                selectedRegionId === region.id
                                  ? styles.regionOverlayActive
                                  : ""
                              }`}
                              onPointerDown={(event) => {
                                event.stopPropagation();
                                event.preventDefault();
                                selectRegion(region);
                              }}
                              onClick={(event) => {
                                event.stopPropagation();
                                selectRegion(region);
                              }}
                            />

                            <text
                              x={region.x + 5}
                              y={region.y + 18}
                              className={styles.regionOverlayNumber}
                              pointerEvents="none"
                            >
                              {index + 1}
                            </text>
                          </g>
                        ))}

                        {draft && (
                          <rect
                            x={draft.x}
                            y={draft.y}
                            width={draft.width}
                            height={draft.height}
                            className="blur-redact-image-selection"
                            pointerEvents="none"
                          />
                        )}
                      </svg>
                    )}
                  </div>
                </div>

                <div className={styles.previewFooter}>
                  <span>
                    {t("blurRedactImage.activeEffect")}{" "}
                    <strong>
                      {t(
                        effect === "blur"
                          ? "blurRedactImage.blur"
                          : effect === "pixelate"
                            ? "blurRedactImage.pixelate"
                            : "blurRedactImage.redact",
                      )}
                    </strong>
                  </span>

                  <span>
                    {selectedImage.regions.length}{" "}
                    {t("blurRedactImage.edited")}{" "}
                    {t(
                      selectedImage.regions.length === 1
                        ? "blurRedactImage.area"
                        : "blurRedactImage.areas",
                    )}
                  </span>
                </div>
              </section>

              <section className={styles.actionsPanel}>
                <div className={styles.editActions}>
                  <button
                    type="button"
                    className="blur-redact-image-secondary-button"
                    onClick={undoLast}
                    disabled={!selectedImage.regions.length || busy}
                  >
                    {t("blurRedactImage.undo")}
                  </button>

                  <button
                    type="button"
                    className="blur-redact-image-secondary-button"
                    onClick={clearAll}
                    disabled={!selectedImage.regions.length || busy}
                  >
                    {t("blurRedactImage.clearAll")}
                  </button>
                </div>

                <button
                  type="button"
                  className="watermark-image-export-button"
                  onClick={() => void handleDownload()}
                  disabled={
                    files.every((file) => file.regions.length === 0) || busy
                  }
                >
                  {exporting
                    ? t("blurRedactImage.preparingDownload")
                    : files.filter((file) => file.regions.length > 0).length >
                        1
                      ? t("blurRedactImage.downloadImages", {
                          count: files.filter(
                            (file) => file.regions.length > 0,
                          ).length,
                        })
                      : t("blurRedactImage.downloadPng")}
                </button>
              </section>
            </div>
          </div>
        </div>
      )}

      {error && (
        <p
          className="blur-redact-image-error"
          role="alert"
          style={{ marginTop: "1rem" }}
        >
          {error}
        </p>
      )}

      {message && (
        <p
          className="blur-redact-image-status"
          role="status"
          style={{ marginTop: "1rem" }}
        >
          {message}
        </p>
      )}
    </section>

    <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/blur-redact-image-illustration.png"
            alt="Before and after example showing a selected sensitive area blurred or redacted in an image"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
        <RelatedToolsSection items={relatedTools} />
  </main>
);
}
