"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import UploadedFileName from "@/components/UploadedFileName";
import JSZip from "jszip";
import { getImageSourceBlob } from "./imageFileDecoder";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import styles from "./FlipImageWorkspace.module.css";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";

const MAX_OUTPUT_PIXELS = 100_000_000;
const MAX_CANVAS_DIMENSION = 32_767;
const PREVIEW_MAX_DIMENSION = 760;

type FlipMode = "none" | "horizontal" | "vertical" | "both";
type OutputFormat = "png" | "jpeg";

type ImageEntry = {
  id: number;
  file: File;
  sourceBlob: Blob;
  previewUrl: string;
  width: number;
  height: number;
  mode: FlipMode;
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
          reject(new Error("flipImage.exportFormatUnsupported"));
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

function drawFlippedImage(
  canvas: HTMLCanvasElement,
  bitmap: ImageBitmap,
  mode: FlipMode,
  preview: boolean,
  format: OutputFormat,
): void {
  const scale = preview
    ? Math.min(
        1,
        PREVIEW_MAX_DIMENSION / Math.max(bitmap.width, bitmap.height),
      )
    : 1;

  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));

  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d", { alpha: format === "png" });
  if (!context) {
    throw new Error("flipImage.browserCouldNotRenderImage");
  }

  context.clearRect(0, 0, width, height);

  if (format === "jpeg") {
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, width, height);
  }

  const horizontal = mode === "horizontal" || mode === "both";
  const vertical = mode === "vertical" || mode === "both";

  context.save();
  context.translate(horizontal ? width : 0, vertical ? height : 0);
  context.scale(horizontal ? -1 : 1, vertical ? -1 : 1);
  context.drawImage(bitmap, 0, 0, width, height);
  context.restore();
}

export default function FlipImageWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "flip-image");
  const inputRef = useRef<HTMLInputElement>(null);
  const initialInputRef = useRef<HTMLInputElement>(null);
  const { setHasFiles, setOpenFilePicker, header } = useToolFileState();
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const nextIdRef = useRef(0);
  const objectUrlsRef = useRef(new Set<string>());

  const [files, setFiles] = useState<ImageEntry[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [format, setFormat] = useState<OutputFormat>("png");
  const [quality, setQuality] = useState(92);
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const relatedTools = getRelatedTools("flip-image", "image", 12) ?? [];

  const busy = loading || exporting;
  const selectedImage = files.find((item) => item.id === selectedId) ?? files[0] ?? null;

  function updateSelectedMode(nextMode: FlipMode): void {
    if (busy || !selectedImage) return;
    setFiles((current) =>
      current.map((entry) =>
        entry.id === selectedImage.id ? { ...entry, mode: nextMode } : entry,
      ),
    );
  }

  useEffect(() => {
    setHasFiles(files.length > 0);
  }, [files.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  useEffect(() => {
    return () => {
      for (const url of objectUrlsRef.current) {
        URL.revokeObjectURL(url);
      }
      objectUrlsRef.current.clear();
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
        drawFlippedImage(canvas, bitmap, entry.mode, true, format);
      } catch {
        if (!cancelled) {
          setError(t("flipImage.previewCouldNotBeGenerated"));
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
  }, [selectedImage, format]);

  async function addFiles(selected: File[]): Promise<void> {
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
            throw new Error("flipImage.imageExceedsSafeProcessingSize");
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
            mode: "horizontal",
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
        setError(t("flipImage.noSupportedImages"));
      } else if (rejected > 0) {
        setMessage(
  t("flipImage.imagesAddedWithFailures", {
    added: added.length,
    rejected,
  }),
);
      } else if (added.length > 0) {
        setMessage(
  t("flipImage.imagesAddedSuccessfully", {
    added: added.length,
  }),
);
      }
    } finally {
      setLoading(false);
    }
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>): void {
    const selected = Array.from(event.target.files ?? []);
    event.target.value = "";
    void addFiles(selected);
  }

  

  function removeFile(id: number): void {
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
  }

  async function handleExport(): Promise<void> {
    if (busy || files.length === 0) return;

    const snapshot = [...files];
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
        let canvas: HTMLCanvasElement | null = null;

        try {
          setProgress(index + 1);
          bitmap = await createImageBitmap(entry.sourceBlob);

          if (
            bitmap.width * bitmap.height > MAX_OUTPUT_PIXELS ||
            bitmap.width > MAX_CANVAS_DIMENSION ||
            bitmap.height > MAX_CANVAS_DIMENSION
          ) {
            throw new Error(
  t("flipImage.imageExceedsSafeOutputDimensions", {
    name: entry.file.name,
  }),
);
          }

          canvas = document.createElement("canvas");
          drawFlippedImage(canvas, bitmap, entry.mode, false, format);

          const blob = await canvasToBlob(canvas, format, quality);
          const extension = format === "jpeg" ? "jpg" : "png";
          const base = safeFilename(getBaseName(entry.file.name));
          let filename = `${base}-flipped.${extension}`;
          let suffix = 2;

          while (usedNames.has(filename.toLowerCase())) {
            filename = `${base}-flipped-${suffix}.${extension}`;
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
          if (canvas) {
            canvas.width = 0;
            canvas.height = 0;
          }
        }
      }

      if (zip) {
        const archive = await zip.generateAsync({
          type: "blob",
          compression: "STORE",
        });
        downloadBlob(archive, "flipped-images.zip");
      }

      setMessage(
  snapshot.length === 1
    ? t("flipImage.imageReady")
    : t("flipImage.imagesExportedSuccessfully", {
        count: snapshot.length,
      }),
);
    } catch (caught) {
  const errorMessage =
    caught instanceof Error ? caught.message : "";

  if (errorMessage === "flipImage.exportFormatUnsupported") {
    setError(
      t("flipImage.exportFormatUnsupported", {
        format: format.toUpperCase(),
      }),
    );
  } else if (
    errorMessage === "flipImage.browserCouldNotRenderImage"
  ) {
    setError(t("flipImage.browserCouldNotRenderImage"));
  } else if (errorMessage) {
    setError(errorMessage);
  } else {
    setError(t("flipImage.imagesCouldNotExport"));
  }
} finally {
  setExporting(false);
}
  }

    return (
    <main className={styles.page}>
      <section
        className={`${styles.workspace} tool-workspace remove-background-workspace`}
        style={{ width: "100%", maxWidth: "100%", padding: "1.5rem 1rem", boxSizing: "border-box" }}
        aria-label={t("flipImage.workspaceAriaLabel")}
      >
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
              instructionText={t("flipImage.dragDropImages")}
              triggerLabel={t("flipImage.uploadImages")}
              helperText={t("flipImage.localProcessingNotice")}
              showTrigger
              wrapperClassName="compress-image-upload-area clean-upload-area circle-crop-empty-upload ff-global-upload-frame"
            />
          </div>
        )}

        {files.length > 0 && (
          <div className={styles.editor}>
            <aside className={styles.filePanel}>
              <div className={styles.panelHeading}>
                <h2>{t("flipImage.images")}</h2>
                <span className={styles.count}>{files.length}</span>
              </div>

              <div className={styles.fileList}>
                {files.map((entry) => (
                  <div
                    className={`${styles.fileRow}${selectedImage?.id === entry.id ? ` ${styles.selected}` : ""}`}
                    key={entry.id}
                  >
                    <button
                      type="button"
                      className={styles.fileSelect}
                      onClick={() => setSelectedId(entry.id)}
                      disabled={busy}
                      aria-pressed={selectedImage?.id === entry.id}
                    >
                      <span className={styles.thumbnail}>
                        <img src={entry.previewUrl} alt="" />
                      </span>
                      <span className={styles.fileDetails}>
                        <strong title={entry.file.name}>
                          <UploadedFileName value={entry.file.name} focusable={false} />
                        </strong>
                        <small>{formatNumber(entry.width)} ֳ— {formatNumber(entry.height)} px</small>
                      </span>
                    </button>
                    <button
                      type="button"
                      className={styles.removeButton}
                      onClick={() => removeFile(entry.id)}
                      disabled={busy}
                      aria-label={t("flipImage.removeFile", { name: entry.file.name })}
                      title={t("flipImage.removeImage")}
                    >
                      ֳ—
                    </button>
                  </div>
                ))}
              </div>
              <p className={styles.fileHint}>{t("flipImage.selectImageHint")}</p>
            </aside>

            <div className={styles.mainPanel}>
              <section className={styles.previewPanel}>
                <div className={styles.panelHeading}>
                  <h2>{t("flipImage.livePreview")}</h2>
                  {selectedImage && (
                    <span className={styles.dimensions}>
                      {formatNumber(selectedImage.width)} ֳ— {formatNumber(selectedImage.height)} px
                    </span>
                  )}
                </div>
                <div className={styles.previewStage}>
                  {selectedImage ? (
                    <canvas
                      ref={previewCanvasRef}
                      className={styles.previewCanvas}
                      aria-label={t("flipImage.flippedImagePreview")}
                    />
                  ) : (
                    <p className={styles.previewPlaceholder}>
                      {t("flipImage.selectImagePlaceholder")}
                    </p>
                  )}
                </div>
                {selectedImage && (
                  <p className={styles.previewName} title={selectedImage.file.name}>
                    <UploadedFileName value={selectedImage.file.name} />
                  </p>
                )}
              </section>

              <section className={styles.settingsPanel}>
                <div className={styles.settingsGroup}>
                  <h2>{t("flipImage.flipDirection")}</h2>
                  <div className={styles.modeOptions}>
                    <button
                      type="button"
                      className={`${styles.modeButton}${selectedImage?.mode === "horizontal" ? ` ${styles.active}` : ""}`}
                      onClick={() => updateSelectedMode("horizontal")}
                      disabled={busy}
                      aria-pressed={selectedImage?.mode === "horizontal"}
                    >
                      <span className={styles.modeIcon} aria-hidden="true">ג†”</span>
                      <strong>{t("flipImage.horizontal")}</strong>
                      <small>{t("flipImage.leftRight")}</small>
                    </button>
                    <button
                      type="button"
                      className={`${styles.modeButton}${selectedImage?.mode === "vertical" ? ` ${styles.active}` : ""}`}
                      onClick={() => updateSelectedMode("vertical")}
                      disabled={busy}
                      aria-pressed={selectedImage?.mode === "vertical"}
                    >
                      <span className={styles.modeIcon} aria-hidden="true">ג†•</span>
                      <strong>{t("flipImage.vertical")}</strong>
                      <small>{t("flipImage.topBottom")}</small>
                    </button>
                    <button
                      type="button"
                      className={`${styles.modeButton}${selectedImage?.mode === "both" ? ` ${styles.active}` : ""}`}
                      onClick={() => updateSelectedMode("both")}
                      disabled={busy}
                      aria-pressed={selectedImage?.mode === "both"}
                    >
                      <span className={styles.modeIcon} aria-hidden="true">ג₪¢</span>
                      <strong>{t("flipImage.both")}</strong>
                      <small>{t("flipImage.horizontalVertical")}</small>
                    </button>
                  </div>
                  <button
                    type="button"
                    className={styles.resetButton}
                    onClick={() => updateSelectedMode("none")}
                    disabled={busy || !selectedImage || selectedImage.mode === "none"}
                  >
                    {t("flipImage.reset")}
                  </button>
                </div>

                <div className={styles.outputSettings}>
                  <label className={styles.formatControl}>
                    <span>{t("flipImage.outputFormat")}</span>
                    <select
                      value={format}
                      onChange={(event) => setFormat(event.target.value as OutputFormat)}
                      disabled={busy}
                    >
                      <option value="png">PNG</option>
                      <option value="jpeg">JPEG</option>
                    </select>
                  </label>

                  {format === "jpeg" && (
                    <label className={styles.qualityControl}>
                      <span>
                        {t("flipImage.jpegQuality")} <output>{quality}%</output>
                      </span>
                      <input
                        type="range"
                        min="60"
                        max="100"
                        step="1"
                        value={quality}
                        onChange={(event) => setQuality(Number(event.target.value))}
                        disabled={busy}
                      />
                    </label>
                  )}
                </div>
              </section>

              <div className={styles.exportArea}>
                {exporting && (
                  <span className={styles.progress}>
                    {t("flipImage.processingProgress", {
                      progress,
                      total: files.length,
                    })}
                  </span>
                )}
                <button
                  type="button"
                  className={styles.exportButton}
                  onClick={() => void handleExport()}
                  disabled={busy || files.length === 0}
                >
                  {exporting
                    ? t("flipImage.processing")
                    : files.length > 1
                      ? t("flipImage.flipAndDownloadImages", { count: files.length })
                      : t("flipImage.flipAndDownloadImage")}
                </button>
              </div>
            </div>
          </div>
        )}

        {error && <p className={styles.error} role="alert">{error}</p>}
        {message && <p className={styles.status} role="status">{message}</p>}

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
            src="/images/explanatory-illustration/flip-image-illustration.png"
            alt="Flip an image horizontally or vertically to create a mirrored or upside-down version"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}