"use client";

import { useRef, useState, useEffect, type ChangeEvent } from "react";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import styles from "./RemoveImageMetadataWorkspace.module.css";
import UploadedFileName from "@/components/UploadedFileName";
import { getImageSourceBlob } from "./imageFileDecoder";
import JSZip from "jszip";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";

type ImageFormat = "jpeg" | "png" | "webp" | "heic";

type LoadedImage = {
  id: number;
  file: File;
  blob: Blob;
  previewUrl: string;
  format: ImageFormat;
  width: number;
  height: number;
};

const MAX_OUTPUT_PIXELS = 100_000_000;
const MAX_CANVAS_DIMENSION = 32_767;
const PREVIEW_MAX_DIMENSION = 760;

const FORMAT_EXTENSIONS: Record<ImageFormat, string> = {
  jpeg: "jpg",
  png: "png",
  webp: "webp",
  heic: "png",
};

function getImageFormat(file: File): ImageFormat | null {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  const mime = file.type.toLowerCase().split(";")[0].trim();

  const extensionFormats: Record<string, ImageFormat> = {
    jpg: "jpeg",
    jpeg: "jpeg",
    png: "png",
    webp: "webp",
    heic: "heic",
    heif: "heic",
  };

  const mimeFormats: Record<string, ImageFormat> = {
    "image/jpeg": "jpeg",
    "image/jpg": "jpeg",
    "image/png": "png",
    "image/webp": "webp",
    "image/heic": "heic",
    "image/heif": "heic",
    "image/heic-sequence": "heic",
    "image/heif-sequence": "heic",
  };

  const extensionFormat = extensionFormats[extension];
  const mimeFormat = mimeFormats[mime];

  if (!extensionFormat && !mimeFormat) return null;
  if (extensionFormat && mimeFormat && extensionFormat !== mimeFormat) return null;

  return extensionFormat ?? mimeFormat ?? null;
}

async function isAnimatedWebP(file: File): Promise<boolean> {
  const buffer = await file.slice(0, 16 * 1024 * 1024).arrayBuffer();
  const bytes = new DataView(buffer);

  if (bytes.byteLength < 12) return false;

  const readFourCC = (offset: number) =>
    String.fromCharCode(
      bytes.getUint8(offset),
      bytes.getUint8(offset + 1),
      bytes.getUint8(offset + 2),
      bytes.getUint8(offset + 3),
    );

  if (readFourCC(0) !== "RIFF" || readFourCC(8) !== "WEBP") return false;

  let offset = 12;
  while (offset + 8 <= bytes.byteLength) {
    const chunk = readFourCC(offset);
    const chunkSize = bytes.getUint32(offset + 4, true);

    if (chunk === "ANIM" || chunk === "ANMF") return true;
    if (chunkSize > bytes.byteLength - offset - 8) break;

    offset += 8 + chunkSize + (chunkSize % 2);
  }

  return false;
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mime: string,
  t: (key: string) => string,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error(t("removeImageMetadata.imageExportFailed")));
        return;
      }
      if (blob.type !== mime) {
        reject(new Error(t("removeImageMetadata.unsupportedFormat")));
        return;
      }
      resolve(blob);
    }, mime, mime === "image/jpeg" || mime === "image/webp" ? 0.98 : undefined);
  });
}

function getSafeBaseName(name: string): string {
  const withoutExtension = name.replace(/\.[^.]+$/, "");
  const safe = withoutExtension
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[.-]+|[.-]+$/g, "");

  return safe || "image";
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

export default function RemoveImageMetadataWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "remove-image-metadata");

  const inputRef = useRef<HTMLInputElement>(null);
  const initialInputRef = useRef<HTMLInputElement>(null);
  const { setHasFiles, setOpenFilePicker, header } = useToolFileState();
  const nextIdRef = useRef(0);
  const objectUrlsRef = useRef(new Set<string>());

  const [files, setFiles] = useState<LoadedImage[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [processingId, setProcessingId] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const relatedTools = getRelatedTools("remove-image-metadata", "image", 12) ?? [];

  const busy = loading || processing || processingId !== null;
  const selectedImage = files.find((item) => item.id === selectedId) ?? files[0] ?? null;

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

  async function addFiles(selected: File[]) {
    if (busy || selected.length === 0) return;

    setError("");
    setMessage("");
    setLoading(true);

    const added: LoadedImage[] = [];
    let rejected = 0;

    try {
      for (const file of selected) {
        const format = getImageFormat(file);
        if (!format) {
          rejected += 1;
          continue;
        }

        let bitmap: ImageBitmap | null = null;
        try {
          if (format === "webp" && await isAnimatedWebP(file)) {
            rejected += 1;
            continue;
          }

          const blob = await getImageSourceBlob(file);
          bitmap = await createImageBitmap(blob);

          if (
            bitmap.width * bitmap.height > MAX_OUTPUT_PIXELS ||
            bitmap.width > MAX_CANVAS_DIMENSION ||
            bitmap.height > MAX_CANVAS_DIMENSION
          ) {
            rejected += 1;
            bitmap.close();
            continue;
          }

          const previewUrl = URL.createObjectURL(blob);
          objectUrlsRef.current.add(previewUrl);

          added.push({
            id: ++nextIdRef.current,
            file,
            blob,
            previewUrl,
            format,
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
        setError(t("removeImageMetadata.invalidImages"));
      } else if (rejected > 0) {
        setMessage(
          t("removeImageMetadata.imagesAddedSkipped")
            .replace("{added}", String(added.length))
            .replace("{skipped}", String(rejected)),
        );
      } else if (added.length > 0) {
        setMessage(
          t("removeImageMetadata.imagesAdded").replace(
            "{count}",
            String(added.length),
          ),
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
    }

    const remaining = files.filter((item) => item.id !== id);
    setFiles(remaining);

    if (selectedId === id) {
      setSelectedId(remaining[0]?.id ?? null);
    }

    setError("");
    setMessage("");
  }

  async function processSingleImage(
    loaded: LoadedImage,
  ): Promise<{ filename: string; blob: Blob }> {
    const bitmap = await createImageBitmap(loaded.blob);
    const canvas = document.createElement("canvas");

    try {
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;

      const context = canvas.getContext("2d", {
        alpha: loaded.format !== "jpeg",
      });

      if (!context) {
        throw new Error(t("removeImageMetadata.browserPrepareFailed"));
      }

      if (loaded.format === "jpeg") {
        context.fillStyle = "#FFFFFF";
        context.fillRect(0, 0, canvas.width, canvas.height);
      }

      context.drawImage(bitmap, 0, 0);

      const outputFormat = loaded.format === "heic" ? "png" : loaded.format;
      const mime = outputFormat === "jpeg"
        ? "image/jpeg"
        : outputFormat === "webp"
          ? "image/webp"
          : "image/png";

      const outputBlob = await canvasToBlob(canvas, mime, t);
      const extension = FORMAT_EXTENSIONS[loaded.format];
      const filename = `${getSafeBaseName(loaded.file.name)}-metadata-removed.${extension}`;

      return { filename, blob: outputBlob };
    } finally {
      bitmap.close();
      canvas.width = 0;
      canvas.height = 0;
    }
  }

  async function handleRemoveSingleMetadata(item: LoadedImage) {
    if (busy) return;

    setProcessingId(item.id);
    setError("");
    setMessage("");

    try {
      const { filename, blob } = await processSingleImage(item);
      downloadBlob(blob, filename);

      setMessage(
        t("removeImageMetadata.metadataRemovedDownloaded").replace(
          "{filename}",
          item.file.name,
        ),
      );
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("removeImageMetadata.unexpectedError"),
      );
    } finally {
      setProcessingId(null);
    }
  }

  async function handleRemoveMetadata() {
    if (files.length === 0 || busy) return;

    setProcessing(true);
    setProgress(0);
    setError("");
    setMessage("");

    const snapshot = [...files];
    const zip = snapshot.length > 1 ? new JSZip() : null;
    const usedNames = new Set<string>();

    try {
      for (let i = 0; i < snapshot.length; i++) {
        setProgress(i + 1);
        const item = snapshot[i];
        const { filename, blob } = await processSingleImage(item);

        let uniqueName = filename;
        let suffix = 2;

        while (usedNames.has(uniqueName.toLowerCase())) {
          const base = getSafeBaseName(item.file.name);
          const ext = FORMAT_EXTENSIONS[item.format];
          uniqueName = `${base}-metadata-removed-${suffix}.${ext}`;
          suffix++;
        }

        usedNames.add(uniqueName.toLowerCase());

        if (zip) {
          zip.file(uniqueName, blob, { compression: "STORE" });
        } else {
          downloadBlob(blob, uniqueName);
        }
      }

      if (zip) {
        const archive = await zip.generateAsync({
          type: "blob",
          compression: "STORE",
        });

        downloadBlob(archive, "images-metadata-removed.zip");
      }

      setMessage(
        snapshot.length === 1
          ? t("removeImageMetadata.metadataRemovedSingle")
          : t("removeImageMetadata.imagesProcessed").replace(
              "{count}",
              String(snapshot.length),
            ),
      );
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("removeImageMetadata.unexpectedError"),
      );
    } finally {
      setProcessing(false);
    }
  }

  return (
    <main
      style={{
        width: "100%",
        maxWidth: "100%",
        boxSizing: "border-box",
        paddingBottom: "4rem",
      }}
    >
      <section
        className={`tool-workspace remove-image-metadata-workspace ${styles.workspace}`}
        aria-label={t("removeImageMetadata.workspaceLabel")}
        style={{
          width: "100%",
          maxWidth: "100%",
          margin: "0 auto",
          padding: "1.5rem 1rem",
          boxSizing: "border-box",
        }}
      >
        {files.length === 0 && (
          <div className="circle-crop-empty-state">
            <div className="tool-page-header">{header}</div>

            <GlobalToolUploadArea
              inputRef={initialInputRef}
              onChange={handleInputChange}
              onFilesDrop={(files) => void addFiles(Array.from(files))}
              disabled={busy}
              showTrigger
              accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp,.heic,.heif"
              multiple
              emptyState
              triggerLabel={
                loading
                  ? t("removeImageMetadata.loadingImages")
                  : t("removeImageMetadata.uploadTrigger")
              }
              instructionText={t("removeImageMetadata.uploadInstruction")}
              helperText={t("removeImageMetadata.uploadHelper")}
              icon={
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="5"
                    y="12"
                    width="39"
                    height="39"
                    rx="5"
                    stroke="#FF713D"
                    strokeWidth="2.2"
                  />
                  <circle cx="16" cy="22" r="3.2" fill="#8CC4FF" />
                  <path
                    d="M8 44L19 32L26 39L34 29L41 38V46H8V44Z"
                    fill="#1768C4"
                    stroke="#8CC4FF"
                    strokeWidth="1.3"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="35"
                    y="9"
                    width="24"
                    height="35"
                    rx="4"
                    fill="#25354D"
                    stroke="#8CC4FF"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M41 17H53M41 23H53M41 29H49"
                    stroke="#8CC4FF"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="49"
                    cy="43"
                    r="9"
                    fill="#FF5722"
                    stroke="#FF9A73"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M45 43H53"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              }
              wrapperClassName="compress-image-upload-area clean-upload-area circle-crop-empty-upload ff-global-upload-frame"
            />
          </div>
        )}

        {files.length > 0 && (
          <div className={styles.editor}>
            <div className={styles.operationsColumn}>
              <section className={styles.filePanel}>
                <div className={styles.panelHeading}>
                  <h2>{t("removeImageMetadata.images")}</h2>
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
                        <img
                          src={entry.previewUrl}
                          alt=""
                          className={styles.thumbnail}
                        />

                        <span className={styles.fileDetails}>
                          <strong title={entry.file.name}>
                            <UploadedFileName
                              value={entry.file.name}
                              focusable={false}
                            />
                          </strong>

                          <small>
                            {entry.width.toLocaleString()} ֳ—{" "}
                            {entry.height.toLocaleString()} px ֲ·{" "}
                            {(entry.file.size / (1024 * 1024)).toFixed(2)} MB
                          </small>
                        </span>
                      </button>

                      <button
                        type="button"
                        className={styles.singleAction}
                        onClick={() => void handleRemoveSingleMetadata(entry)}
                        disabled={busy}
                        aria-label={t(
                          "removeImageMetadata.cleanDownloadAria",
                        ).replace("{filename}", entry.file.name)}
                        title={t("removeImageMetadata.cleanDownloadTitle")}
                      >
                        {processingId === entry.id
                          ? "..."
                          : t("removeImageMetadata.clean")}
                      </button>

                      <button
                        type="button"
                        className={styles.removeButton}
                        onClick={() => removeFile(entry.id)}
                        disabled={busy}
                        aria-label={t(
                          "removeImageMetadata.removeFileAria",
                        ).replace("{filename}", entry.file.name)}
                        title={t("removeImageMetadata.removeImageTitle")}
                      >
                        ֳ—
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              <div className={styles.actions}>
                {processing && (
                  <span className={styles.progress}>
                    {t("removeImageMetadata.processingProgress")
                      .replace("{current}", String(progress))
                      .replace("{total}", String(files.length))}
                  </span>
                )}

                <button
                  type="button"
                  className="remove-image-metadata-action"
                  onClick={() => void handleRemoveMetadata()}
                  disabled={busy || files.length === 0}
                >
                  {processing
                    ? t("removeImageMetadata.removingMetadata")
                    : files.length > 1
                      ? t("removeImageMetadata.removeMetadataDownloadCount").replace(
                          "{count}",
                          String(files.length),
                        )
                      : t("removeImageMetadata.removeMetadataDownload")}
                </button>
              </div>
            </div>

            <section className={styles.previewPanel}>
              <div className={styles.panelHeading}>
                <h2>{t("removeImageMetadata.preview")}</h2>

                {selectedImage && (
                  <span>
                    {selectedImage.width.toLocaleString()} ֳ—{" "}
                    {selectedImage.height.toLocaleString()} px
                  </span>
                )}
              </div>

              <div className={styles.previewStage}>
                {selectedImage && (
                  <img
                    src={selectedImage.previewUrl}
                    alt={selectedImage.file.name}
                    className={styles.previewImage}
                  />
                )}
              </div>

              {selectedImage && (
                <p
                  className={styles.previewName}
                  title={selectedImage.file.name}
                >
                  {selectedImage.file.name.length > 25
                    ? selectedImage.file.name.slice(0, 25) + "ג€¦"
                    : selectedImage.file.name}{" "}
                  ({t("removeImageMetadata.output")}:{" "}
                  {selectedImage.format === "heic"
                    ? "PNG"
                    : selectedImage.format.toUpperCase()})
                </p>
              )}
            </section>
          </div>
        )}

        {error && (
          <p
            className="remove-image-metadata-message is-error"
            role="alert"
          >
            {error}
          </p>
        )}

        {message && (
          <p
            className="remove-image-metadata-message is-success"
            role="status"
          >
            {message}
          </p>
        )}

        <GlobalToolUploadArea
          inputRef={inputRef}
          onChange={handleInputChange}
          onFilesDrop={(files) => void addFiles(Array.from(files))}
          disabled={busy}
          accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp,.heic,.heif"
          multiple
          showTrigger={false}
          showHelper={false}
        />
      </section>

      <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/remove-image-metadata-illustration.png"
            alt="Before and after example showing image metadata removed while the photo remains unchanged"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}
