
"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";

import JSZip from "jszip";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";

type Translate = ReturnType<typeof useLocalization>["t"];

type ResizeMode = "dimensions" | "percentage";
type OutputFormat = "webp" | "jpeg" | "png";

type ResizeSettings = {
  mode: ResizeMode;
  width: string;
  height: string;
  percentage: number;
  maintainRatio: boolean;
  format: OutputFormat;
  quality: number;
};

type ImageItem = {
  id: string;
  file: File;
  previewUrl: string;
  originalWidth: number;
  originalHeight: number;
  settingsOverride: ResizeSettings | null;
  status: "pending" | "processing" | "completed" | "failed";
  resultBlob: Blob | null;
  outputName: string | null;
  processingError: string | null;
  resizeResultText: string | null;
};

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getFileKey(file: File) {
  return `${file.name}|${file.size}|${file.lastModified}|${file.type}`;
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  format: OutputFormat,
  quality: number,
  t: Translate,
): Promise<Blob> {
  const mimeType = `image/${format}`;

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob || blob.type !== mimeType) {
          reject(
            new Error(
              t("resizeImage.browserExportUnsupported", {
                format: format.toUpperCase(),
              }),
            ),
          );
          return;
        }
        resolve(blob);
      },
      mimeType,
      format === "png" ? undefined : quality / 100,
    );
  });
}

async function resizeSingleImage(
  file: File,
  originalWidth: number,
  originalHeight: number,
  settings: ResizeSettings,
  t: Translate,
): Promise<{ blob: Blob; outputName: string; resultText: string }> {
  let bitmap: ImageBitmap | null = null;
  let canvas: HTMLCanvasElement | null = null;

  try {
    bitmap = await createImageBitmap(file);

    const targetWidth =
      settings.mode === "percentage"
        ? Math.round((originalWidth * settings.percentage) / 100)
        : Number(settings.width);

    const targetHeight =
      settings.mode === "percentage"
        ? Math.round((originalHeight * settings.percentage) / 100)
        : Number(settings.height);

    if (
      !Number.isInteger(targetWidth) ||
      !Number.isInteger(targetHeight) ||
      targetWidth < 1 ||
      targetHeight < 1 ||
      targetWidth > 32767 ||
      targetHeight > 32767 ||
      targetWidth * targetHeight > 100_000_000
    ) {
      throw new Error(t("resizeImage.invalidDimensions"));
    }

    canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error(t("resizeImage.browserProcessError"));
    }

    if (settings.format === "jpeg") {
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, targetWidth, targetHeight);
    }

    context.drawImage(bitmap, 0, 0, targetWidth, targetHeight);

    const outputBlob = await canvasToBlob(
      canvas,
      settings.format,
      settings.quality,
      t,
    );

    const baseName = file.name.replace(/\.[^.]+$/, "") || "image";
    const outputName = `${baseName}-resized.${settings.format}`;
    const resultText = `${targetWidth} ֳ— ${targetHeight} px ֲ· ${settings.format.toUpperCase()} ֲ· ${formatBytes(outputBlob.size)}`;

    return { blob: outputBlob, outputName, resultText };
  } finally {
    bitmap?.close();
    if (canvas) {
      canvas.width = 0;
      canvas.height = 0;
    }
  }
}

export default function ResizeImageWorkspace() {
  const { t, language } = useLocalization();

  const [items, setItems] = useState<ImageItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  // Global Settings
  const [globalMode, setGlobalMode] = useState<ResizeMode>("dimensions");
  const [globalWidth, setGlobalWidth] = useState("");
  const [globalHeight, setGlobalHeight] = useState("");
  const [globalPercentage, setGlobalPercentage] = useState(100);
  const [globalMaintainRatio, setGlobalMaintainRatio] = useState(true);
  const [globalFormat, setGlobalFormat] = useState<OutputFormat>("webp");
  const [globalQuality, setGlobalQuality] = useState(85);

  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCreatingZip, setIsCreatingZip] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const initialInputRef = useRef<HTMLInputElement>(null);
  const knownFilesRef = useRef<Set<string>>(new Set());
  const itemsRef = useRef<ImageItem[]>([]);
  const relatedTools = getRelatedTools("resize-image", "image", 12);
  const toolContent = getToolContent(language, "resize-image");
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const { setHasFiles, setOpenFilePicker, header } = useToolFileState();

  useEffect(() => {
    setHasFiles(items.length > 0);
  }, [items.length, setHasFiles]);

  const activeItem = items.find((item) => item.id === activeId) ?? null;
  const activeSettings: ResizeSettings = activeItem?.settingsOverride ?? {
    mode: globalMode,
    width: globalWidth,
    height: globalHeight,
    percentage: globalPercentage,
    maintainRatio: globalMaintainRatio,
    format: globalFormat,
    quality: globalQuality,
  };

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    return () => {
      itemsRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    };
  }, []);

  async function addFiles(selectedFiles: File[]) {
    if (!selectedFiles.length || isLoadingFiles) return;

    setIsLoadingFiles(true);
    setError("");
    setMessage("");

    let addedCount = 0;
    const failures: string[] = [];

    try {
      for (const file of selectedFiles) {
        if (!file.type.startsWith("image/") && !/\.(heic|heif)$/i.test(file.name)) {
          failures.push(
            `${file.name}: ${t("resizeImage.unsupportedFileType")}`,
          );
          continue;
        }

        const fileKey = getFileKey(file);
        if (knownFilesRef.current.has(fileKey)) continue;
        knownFilesRef.current.add(fileKey);

        let bitmap: ImageBitmap | null = null;
        let previewUrl = "";

        try {
          const sourceBlob = file;
          bitmap = await createImageBitmap(sourceBlob);

          if (!bitmap.width || !bitmap.height) {
            throw new Error(t("resizeImage.invalidImageDimensions"));
          }

          const width = bitmap.width;
          const height = bitmap.height;
          bitmap.close();
          bitmap = null;

          previewUrl = URL.createObjectURL(sourceBlob);

          const newItem: ImageItem = {
            id: crypto.randomUUID(),
            file,
            previewUrl,
            originalWidth: width,
            originalHeight: height,
            settingsOverride: null,
            status: "pending",
            resultBlob: null,
            outputName: null,
            processingError: null,
            resizeResultText: null,
          };

          setItems((current) => {
            const updated = [...current, newItem];
            if (updated.length === 1) {
              setGlobalWidth(String(width));
              setGlobalHeight(String(height));
            }
            return updated;
          });

          setActiveId((current) => current ?? newItem.id);
          addedCount += 1;
        } catch (caught) {
          bitmap?.close();
          if (previewUrl) URL.revokeObjectURL(previewUrl);
          knownFilesRef.current.delete(fileKey);

          const errorMessage =
            caught instanceof Error
              ? caught.message
              : t("resizeImage.failedLoadImage");

          failures.push(`${file.name}: ${errorMessage}`);
        }
      }
    } finally {
      setIsLoadingFiles(false);
    }

    if (failures.length) {
      setError(failures.join(" "));
    } else if (addedCount > 0) {
      setMessage(t("resizeImage.imagesAdded", { count: addedCount }));
    }
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? []);
    event.target.value = "";
    void addFiles(selected);
  }

  function handleDrop(event: DragEvent<HTMLElement>) {
    event.preventDefault();
    if (isProcessing || isLoadingFiles) return;
    void addFiles(Array.from(event.dataTransfer.files));
  }

  function removeItem(id: string) {
    const removed = items.find((item) => item.id === id);
    if (!removed) return;

    URL.revokeObjectURL(removed.previewUrl);
    knownFilesRef.current.delete(getFileKey(removed.file));

    const remaining = items.filter((item) => item.id !== id);
    setItems(remaining);
    if (activeId === id) setActiveId(remaining[0]?.id ?? null);
    setError("");
    setMessage("");
  }

  function clearAll() {
    items.forEach((item) => {
      URL.revokeObjectURL(item.previewUrl);
      knownFilesRef.current.delete(getFileKey(item.file));
    });
    setItems([]);
    setActiveId(null);
    setError("");
    setMessage("");
  }

  function updateActiveSettings(
    updater: (prev: ResizeSettings) => ResizeSettings,
  ) {
    if (!activeItem) return;
    const current: ResizeSettings = activeItem.settingsOverride ?? {
      mode: globalMode,
      width: globalWidth,
      height: globalHeight,
      percentage: globalPercentage,
      maintainRatio: globalMaintainRatio,
      format: globalFormat,
      quality: globalQuality,
    };
    const updated = updater(current);

    setItems((curr) =>
      curr.map((item) =>
        item.id === activeItem.id
          ? { ...item, settingsOverride: updated }
          : item,
      ),
    );
  }

  async function handleResizeSingle(itemToResize: ImageItem) {
    if (isProcessing) return;
    setIsProcessing(true);
    setError("");
    setMessage("");

    const settings: ResizeSettings = itemToResize.settingsOverride ?? {
      mode: globalMode,
      width: globalWidth,
      height: globalHeight,
      percentage: globalPercentage,
      maintainRatio: globalMaintainRatio,
      format: globalFormat,
      quality: globalQuality,
    };

    setItems((curr) =>
      curr.map((it) =>
        it.id === itemToResize.id
          ? { ...it, status: "processing", processingError: null }
          : it,
      ),
    );

    try {
      const { blob, outputName, resultText } = await resizeSingleImage(
        itemToResize.file,
        itemToResize.originalWidth,
        itemToResize.originalHeight,
        settings,
        t,
      );

      setItems((curr) =>
        curr.map((it) =>
          it.id === itemToResize.id
            ? {
                ...it,
                status: "completed",
                resultBlob: blob,
                outputName,
                resizeResultText: resultText,
              }
            : it,
        ),
      );

      downloadBlob(blob, outputName);
      setMessage(
        t("resizeImage.imageResizedSuccessfully", {
          name: itemToResize.file.name,
        }),
      );
    } catch (caught) {
      const errText =
        caught instanceof Error
          ? caught.message
          : t("resizeImage.failedResizeImage");

      setItems((curr) =>
        curr.map((it) =>
          it.id === itemToResize.id
            ? { ...it, status: "failed", processingError: errText }
            : it,
        ),
      );
      setError(errText);
    } finally {
      setIsProcessing(false);
    }
  }

  async function handleResizeAll() {
    if (items.length === 0 || isProcessing || isLoadingFiles) return;

    setIsProcessing(true);
    setError("");
    setMessage("");

    let successCount = 0;
    let failureCount = 0;

    for (const item of items) {
      const settings: ResizeSettings = item.settingsOverride ?? {
        mode: globalMode,
        width: globalWidth,
        height: globalHeight,
        percentage: globalPercentage,
        maintainRatio: globalMaintainRatio,
        format: globalFormat,
        quality: globalQuality,
      };

      setItems((curr) =>
        curr.map((it) =>
          it.id === item.id
            ? { ...it, status: "processing", processingError: null }
            : it,
        ),
      );

      try {
        const { blob, outputName, resultText } = await resizeSingleImage(
          item.file,
          item.originalWidth,
          item.originalHeight,
          settings,
          t,
        );

        setItems((curr) =>
          curr.map((it) =>
            it.id === item.id
              ? {
                  ...it,
                  status: "completed",
                  resultBlob: blob,
                  outputName,
                  resizeResultText: resultText,
                }
              : it,
          ),
        );
        successCount += 1;
      } catch (caught) {
        const errText =
          caught instanceof Error
            ? caught.message
            : t("resizeImage.failedResize");

        setItems((curr) =>
          curr.map((it) =>
            it.id === item.id
              ? { ...it, status: "failed", processingError: errText }
              : it,
          ),
        );
        failureCount += 1;
      }
    }

    setIsProcessing(false);

    const summary = t("resizeImage.resizeAllSummary", {
      successCount,
      totalCount: items.length,
    });

    const failuresText =
      failureCount > 0
        ? ` ${t("resizeImage.resizeFailures", { count: failureCount })}`
        : "";

    setMessage(`${summary}${failuresText}`);
  }

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  async function handleDownloadAllZip() {
    const completed = items.filter(
      (it) => it.status === "completed" && it.resultBlob && it.outputName,
    );
    if (completed.length === 0 || isCreatingZip) return;

    setIsCreatingZip(true);
    setError("");
    setMessage("");

    try {
      const zip = new JSZip();
      const usedNames = new Set<string>();

      for (const item of completed) {
        let uniqueName = item.outputName!;
        let suffix = 2;
        const lastDot = uniqueName.lastIndexOf(".");
        const base = lastDot > 0 ? uniqueName.slice(0, lastDot) : uniqueName;
        const ext = lastDot > 0 ? uniqueName.slice(lastDot) : "";

        while (usedNames.has(uniqueName.toLowerCase())) {
          uniqueName = `${base} (${suffix})${ext}`;
          suffix++;
        }
        usedNames.add(uniqueName.toLowerCase());
        zip.file(uniqueName, item.resultBlob!);
      }

      const archive = await zip.generateAsync({ type: "blob" });
      downloadBlob(archive, "resized-images.zip");

      setMessage(
        t("resizeImage.zipCreated", { count: completed.length }),
      );
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("resizeImage.failedCreateZip"),
      );
    } finally {
      setIsCreatingZip(false);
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
        className="tool-workspace remove-background-workspace"
        aria-label={t("resizeImage.workspace")}
        style={{
          width: "100%",
          maxWidth: "100%",
          padding: "1.5rem 1rem",
          boxSizing: "border-box",
        }}
      >
        <div className="ri-empty-state">
          {items.length === 0 && (
            <div className="circle-crop-empty-state">
              <div className="tool-page-header">{header}</div>

              <GlobalToolUploadArea
                inputRef={initialInputRef}
                onChange={handleInputChange}
                onFilesDrop={(files) => void addFiles(Array.from(files))}
                disabled={isProcessing || isLoadingFiles}
                accept="image/*,.heic,.heif"
                multiple
                emptyState
                instructionText={t("upload.dropImages")}
                triggerLabel={t("upload.uploadImages")}
                helperText={t("upload.privacy")}
                showTrigger
                wrapperClassName="compress-image-upload-area clean-upload-area circle-crop-empty-upload ff-global-upload-frame"
              />
            </div>
          )}
        </div>

        {/* ׳׳–׳•׳¨ ׳”׳¢׳‘׳•׳“׳” ׳”׳׳׳ ׳׳•׳₪׳™׳¢ ׳׳™׳“ ׳׳×׳—׳× ׳׳”׳¢׳׳׳” ׳‘׳¨׳’׳¢ ׳©׳™׳© ׳§׳‘׳¦׳™׳ */}
        {items.length > 0 && (
          <div
            className="resize-image-workspace-grid resize-image-mobile-layout"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 420px) minmax(0, 1fr)",
              gridTemplateRows: "auto",
              width: "100%",
              gap: "24px",
              marginTop: "24px",
              alignItems: "start",
              minWidth: 0,
            }}
          >
            {/* ׳¦׳“ ׳©׳׳׳: ׳×׳¦׳•׳’׳” ׳׳§׳“׳™׳׳” ׳¨׳׳©׳™׳× ׳•׳¨׳©׳™׳׳× ׳”׳§׳‘׳¦׳™׳ */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                minWidth: 0,
                gridColumn: "2",
                gridRow: "1",
                alignSelf: "start",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <h3 style={{ fontSize: "18px", fontWeight: "600" }}>
                    {t("resizeImage.imagePreview")}
                  </h3>
                  <p style={{ fontSize: "13px", opacity: 0.7 }}>
                    {activeItem
                      ? `${activeItem.originalWidth} ֳ— ${activeItem.originalHeight} px`
                      : t("resizeImage.selectImageToPreview")}
                  </p>
                </div>
                {activeItem && (
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "0",
                      fontSize: "12px",
                      border: "1px solid #d1d5db",
                      opacity: 0.8,
                    }}
                  >
                    {activeItem.status === "pending" && t("resizeImage.ready")}
                    {activeItem.status === "processing" && t("resizeImage.resizing")}
                    {activeItem.status === "completed" && t("resizeImage.resized")}
                    {activeItem.status === "failed" && t("resizeImage.failed")}
                  </span>
                )}
              </div>

              {activeItem ? (
                <div
                  style={{
                    border: "1px solid var(--border-color, rgba(128,128,128,0.2))",
                    borderRadius: "0",
                    padding: "16px",
                    textAlign: "center",
                    background: "#ffffff",
                    minWidth: 0,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      maxHeight: "400px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={activeItem.previewUrl}
                      alt={activeItem.file.name}
                      style={{
                        maxWidth: "100%",
                        maxHeight: "380px",
                        objectFit: "contain",
                        borderRadius: "0",
                      }}
                      draggable={false}
                    />
                  </div>
                  <p
                    title={activeItem.file.name}
                    style={{
                      marginTop: "12px",
                      fontSize: "14px",
                      fontWeight: "500",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      maxWidth: "100%",
                    }}
                  >
                    <UploadedFileName value={activeItem.file.name} />
                  </p>
                </div>
              ) : (
                <div
                  style={{
                    border: "1px solid var(--border-color, rgba(128,128,128,0.2))",
                    borderRadius: "0",
                    padding: "40px",
                    textAlign: "center",
                    opacity: 0.6,
                  }}
                >
                  <p>{t("resizeImage.noImageSelected")}</p>
                </div>
              )}

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "10px",
                }}
              >
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: "600" }}>
                    {t("resizeImage.yourImages")}
                  </h3>
                  <p style={{ fontSize: "12px", opacity: 0.7 }}>
                    {t("resizeImage.imagesInWorkspace", { count: items.length })}
                  </p>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    type="button"
                    onClick={clearAll}
                    disabled={isProcessing || isLoadingFiles}
                    style={{
                      padding: "6px 12px",
                      borderRadius: "0",
                      border: "1px solid #d1d5db",
                      opacity: 0.8,
                      background: "#ffffff",
                      cursor: "pointer",
                    }}
                  >
                    {t("resizeImage.clearAll")}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadAllZip}
                    disabled={
                      isProcessing ||
                      isCreatingZip ||
                      !items.some((it) => it.status === "completed")
                    }
                    style={{
                      padding: "6px 12px",
                      borderRadius: "0",
                      background: "#2563eb",
                      border: "none",
                      color: "#fff",
                      cursor: "pointer",
                      fontWeight: "500",
                    }}
                  >
                    {isCreatingZip
                      ? t("resizeImage.creatingZip")
                      : t("resizeImage.downloadAllZip")}
                  </button>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  maxHeight: "300px",
                  overflowY: "auto",
                  paddingRight: "4px",
                }}
              >
                {items.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      border:
                        item.id === activeId
                          ? "2px solid #2563eb"
                          : "1px solid var(--border-color, rgba(128,128,128,0.2))",
                      borderRadius: "0",
                      padding: "8px 12px",
                      gap: "12px",
                      background: "#ffffff",
                      minWidth: 0,
                      overflow: "hidden",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveId(item.id);
                        setError("");
                        setMessage("");
                      }}
                      disabled={isProcessing}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        background: "none",
                        border: "none",
                        textAlign: "left",
                        cursor: "pointer",
                        flex: 1,
                        minWidth: 0,
                        overflow: "hidden",
                        color: "#111827",
                      }}
                    >
                      <img
                        src={item.previewUrl}
                        alt=""
                        width={40}
                        height={40}
                        style={{
                          borderRadius: "0",
                          objectFit: "cover",
                          flexShrink: 0,
                        }}
                        draggable={false}
                      />
                      <span
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          minWidth: 0,
                          overflow: "hidden",
                          flex: 1,
                        }}
                      >
                        <span
                          title={item.file.name}
                          style={{
                            fontSize: "13px",
                            fontWeight: "500",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            width: "100%",
                          }}
                        >
                          <UploadedFileName
                            value={item.file.name}
                            focusable={false}
                          />
                        </span>
                        <span style={{ fontSize: "11px", opacity: 0.7 }}>
                          {item.originalWidth} ֳ— {item.originalHeight} px ֲ·{" "}
                          {formatBytes(item.file.size)}
                        </span>
                        {item.resizeResultText && (
                          <span
                            style={{
                              fontSize: "11px",
                              color: "#2563eb",
                              fontWeight: "500",
                            }}
                          >
                            {item.resizeResultText}
                          </span>
                        )}
                      </span>
                    </button>

                    <div
                      style={{
                        display: "flex",
                        gap: "6px",
                        alignItems: "center",
                        flexShrink: 0,
                      }}
                    >
                      {item.status === "completed" &&
                        item.resultBlob &&
                        item.outputName && (
                          <button
                            type="button"
                            onClick={() =>
                              downloadBlob(item.resultBlob!, item.outputName!)
                            }
                            disabled={isCreatingZip}
                            style={{
                              padding: "4px 8px",
                              background: "#f3f4f6",
                              color: "#111827",
                              border: "1px solid #d1d5db",
                              borderRadius: "0",
                              fontSize: "11px",
                              cursor: "pointer",
                            }}
                          >
                            {t("resizeImage.download")}
                          </button>
                        )}
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        disabled={isProcessing || isLoadingFiles}
                        style={{
                          padding: "4px 8px",
                          background: "#f3f4f6",
                          color: "#374151",
                          border: "1px solid #d1d5db",
                          borderRadius: "0",
                          fontSize: "11px",
                          cursor: "pointer",
                        }}
                      >
                        {t("resizeImage.remove")}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ׳¦׳“ ׳™׳׳™׳: ׳׳–׳•׳¨ ׳×׳₪׳¢׳•׳ ׳•׳”׳’׳“׳¨׳•׳× ׳׳¢׳•׳¦׳‘ ׳•׳¨׳—׳‘ */}
            <div
              style={{
                border: "1px solid var(--border-color, rgba(128,128,128,0.2))",
                borderRadius: "0",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                background: "#ffffff",
                minWidth: 0,
                overflow: "hidden",
                gridColumn: "1",
                gridRow: "1",
                alignSelf: "start",
                color: "#111827",
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: "16px",
                    fontWeight: "600",
                    marginBottom: "6px",
                  }}
                >
                  {t("resizeImage.resizeMode")}
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    opacity: 0.7,
                    marginBottom: "12px",
                  }}
                >
                  {t("resizeImage.chooseResizeMode")}
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    background: "var(--border-color, rgba(128,128,128,0.1))",
                    padding: "4px",
                    borderRadius: "0",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (activeItem)
                        updateActiveSettings((s) => ({
                          ...s,
                          mode: "dimensions",
                        }));
                      else setGlobalMode("dimensions");
                    }}
                    disabled={isProcessing}
                    style={{
                      flex: 1,
                      padding: "8px",
                      borderRadius: "0",
                      border: "none",
                      background:
                        activeSettings.mode === "dimensions"
                          ? "#2563eb"
                          : "transparent",
                      color:
                        activeSettings.mode === "dimensions" ? "#fff" : "inherit",
                      fontWeight: "500",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    {t("resizeImage.byDimensions")}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (activeItem)
                        updateActiveSettings((s) => ({
                          ...s,
                          mode: "percentage",
                        }));
                      else setGlobalMode("percentage");
                    }}
                    disabled={isProcessing}
                    style={{
                      flex: 1,
                      padding: "8px",
                      borderRadius: "0",
                      border: "none",
                      background:
                        activeSettings.mode === "percentage"
                          ? "#2563eb"
                          : "transparent",
                      color:
                        activeSettings.mode === "percentage" ? "#fff" : "inherit",
                      fontWeight: "500",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    {t("resizeImage.byPercentage")}
                  </button>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  borderTop:
                    "1px solid var(--border-color, rgba(128,128,128,0.2))",
                  paddingTop: "16px",
                }}
              >
                <h4 style={{ fontSize: "14px", fontWeight: "600" }}>
                  {t("resizeImage.resizeOutputSettings")}
                </h4>

                {activeSettings.mode === "dimensions" ? (
                  <>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "10px",
                      }}
                    >
                      <label
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "4px",
                          fontSize: "12px",
                          opacity: 0.8,
                        }}
                      >
                        {t("resizeImage.width")}
                        <input
                          type="number"
                          min="1"
                          max="32767"
                          value={activeItem ? activeSettings.width : globalWidth}
                          disabled={isProcessing}
                          onChange={(e) => {
                            const val = e.target.value;
                            if (activeItem) {
                              updateActiveSettings((s) => {
                                const nextW = val;
                                let nextH = s.height;
                                if (
                                  s.maintainRatio &&
                                  activeItem.originalWidth > 0 &&
                                  Number(nextW) > 0
                                ) {
                                  nextH = String(
                                    Math.max(
                                      1,
                                      Math.round(
                                        (Number(nextW) *
                                          activeItem.originalHeight) /
                                          activeItem.originalWidth,
                                      ),
                                    ),
                                  );
                                }
                                return { ...s, width: nextW, height: nextH };
                              });
                            } else {
                              setGlobalWidth(val);
                              if (
                                globalMaintainRatio &&
                                items.length > 0 &&
                                Number(val) > 0
                              ) {
                                setGlobalHeight(
                                  String(
                                    Math.max(
                                      1,
                                      Math.round(
                                        (Number(val) *
                                          items[0].originalHeight) /
                                          items[0].originalWidth,
                                      ),
                                    ),
                                  ),
                                );
                              }
                            }
                          }}
                          style={{
                            border:
                              "1px solid var(--border-color, rgba(128,128,128,0.3))",
                            borderRadius: "0",
                            padding: "8px",
                            background: "#ffffff",
                            color: "#111827",
                            fontSize: "14px",
                          }}
                        />
                      </label>
                      <label
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "4px",
                          fontSize: "12px",
                          opacity: 0.8,
                        }}
                      >
                        {t("resizeImage.height")}
                        <input
                          type="number"
                          min="1"
                          max="32767"
                          value={activeItem ? activeSettings.height : globalHeight}
                          disabled={isProcessing}
                          onChange={(e) => {
                            const val = e.target.value;
                            if (activeItem) {
                              updateActiveSettings((s) => {
                                const nextH = val;
                                let nextW = s.width;
                                if (
                                  s.maintainRatio &&
                                  activeItem.originalHeight > 0 &&
                                  Number(nextH) > 0
                                ) {
                                  nextW = String(
                                    Math.max(
                                      1,
                                      Math.round(
                                        (Number(nextH) *
                                          activeItem.originalWidth) /
                                          activeItem.originalHeight,
                                      ),
                                    ),
                                  );
                                }
                                return { ...s, width: nextW, height: nextH };
                              });
                            } else {
                              setGlobalHeight(val);
                              if (
                                globalMaintainRatio &&
                                items.length > 0 &&
                                Number(val) > 0
                              ) {
                                setGlobalWidth(
                                  String(
                                    Math.max(
                                      1,
                                      Math.round(
                                        (Number(val) *
                                          items[0].originalWidth) /
                                          items[0].originalHeight,
                                      ),
                                    ),
                                  ),
                                );
                              }
                            }
                          }}
                          style={{
                            border:
                              "1px solid var(--border-color, rgba(128,128,128,0.3))",
                            borderRadius: "0",
                            padding: "8px",
                            background: "#ffffff",
                            color: "#111827",
                            fontSize: "14px",
                          }}
                        />
                      </label>
                    </div>

                    <label
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "13px",
                        cursor: "pointer",
                        opacity: 0.9,
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={activeSettings.maintainRatio}
                        disabled={isProcessing}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          if (activeItem)
                            updateActiveSettings((s) => ({
                              ...s,
                              maintainRatio: checked,
                            }));
                          else setGlobalMaintainRatio(checked);
                        }}
                        style={{
                          accentColor: "#2563eb",
                          width: "16px",
                          height: "16px",
                        }}
                      />
                      {t("resizeImage.maintainAspectRatio")}
                    </label>
                  </>
                ) : (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >
                    <label style={{ fontSize: "12px", opacity: 0.8 }}>
                      {t("resizeImage.scale", {
                        percentage: activeSettings.percentage,
                      })}
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="500"
                      step="1"
                      value={activeSettings.percentage}
                      disabled={isProcessing}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (activeItem)
                          updateActiveSettings((s) => ({
                            ...s,
                            percentage: val,
                          }));
                        else setGlobalPercentage(val);
                      }}
                      style={{ accentColor: "#2563eb", width: "100%" }}
                    />
                    {activeItem && (
                      <p style={{ fontSize: "12px", opacity: 0.7 }}>
                        {t("resizeImage.output")}{" "}
                        {Math.max(
                          1,
                          Math.round(
                            (activeItem.originalWidth *
                              activeSettings.percentage) /
                              100,
                          ),
                        )}{" "}
                        ֳ—{" "}
                        {Math.max(
                          1,
                          Math.round(
                            (activeItem.originalHeight *
                              activeSettings.percentage) /
                              100,
                          ),
                        )}{" "}
                        px
                      </p>
                    )}
                  </div>
                )}

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    marginTop: "4px",
                  }}
                >
                  <label style={{ fontSize: "12px", opacity: 0.8 }}>
                    {t("resizeImage.outputFormat")}
                  </label>
                  <select
                    value={activeSettings.format}
                    disabled={isProcessing}
                    onChange={(e) => {
                      const fmt = e.target.value as OutputFormat;
                      if (activeItem)
                        updateActiveSettings((s) => ({ ...s, format: fmt }));
                      else setGlobalFormat(fmt);
                    }}
                    style={{
                      border:
                        "1px solid var(--border-color, rgba(128,128,128,0.3))",
                      borderRadius: "0",
                      padding: "8px",
                      background: "#ffffff",
                      color: "#111827",
                      fontSize: "14px",
                    }}
                  >
                    <option
                      value="webp"
                      style={{
                        background: "var(--bg-color, #fff)",
                        color: "#000",
                      }}
                    >
                      WebP
                    </option>
                    <option
                      value="jpeg"
                      style={{
                        background: "var(--bg-color, #fff)",
                        color: "#000",
                      }}
                    >
                      JPEG
                    </option>
                    <option
                      value="png"
                      style={{
                        background: "var(--bg-color, #fff)",
                        color: "#000",
                      }}
                    >
                      PNG
                    </option>
                  </select>
                </div>

                {activeSettings.format !== "png" && (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                    }}
                  >
                    <label style={{ fontSize: "12px", opacity: 0.8 }}>
                      {t("resizeImage.imageQuality", {
                        quality: activeSettings.quality,
                      })}
                    </label>
                    <input
                      type="range"
                      min="30"
                      max="100"
                      step="5"
                      value={activeSettings.quality}
                      disabled={isProcessing}
                      onChange={(e) => {
                        const q = Number(e.target.value);
                        if (activeItem)
                          updateActiveSettings((s) => ({ ...s, quality: q }));
                        else setGlobalQuality(q);
                      }}
                      style={{ accentColor: "#2563eb", width: "100%" }}
                    />
                  </div>
                )}

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    marginTop: "8px",
                  }}
                >
                  <button
                    type="button"
                    disabled={items.length === 0 || isProcessing}
                    onClick={handleResizeAll}
                    style={{
                      width: "100%",
                      padding: "12px",
                      background: "#2563eb",
                      color: "#fff",
                      border: "none",
                      borderRadius: "0",
                      fontWeight: "600",
                      cursor: "pointer",
                      opacity: items.length === 0 || isProcessing ? 0.6 : 1,
                    }}
                  >
                    {isProcessing
                      ? t("resizeImage.resizingAllImages")
                      : t("resizeImage.resizeAllImages")}
                  </button>

                  {activeItem && (
                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={() => void handleResizeSingle(activeItem)}
                      style={{
                        width: "100%",
                        maxWidth: "100%",
                        padding: "10px 12px",
                        background: "rgba(37,99,235,0.08)",
                        color: "#2563eb",
                        border: "1px solid #2563eb",
                        borderRadius: "0",
                        fontWeight: "600",
                        cursor: "pointer",
                        textAlign: "center",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        boxSizing: "border-box",
                      }}
                      title={t("resizeImage.resizeThisImage", {
                        name: activeItem.file.name,
                      })}
                    >
                      {activeItem.status === "processing"
                        ? t("resizeImage.resizingImage")
                        : t("resizeImage.resizeThisImage", {
                            name: activeItem.file.name,
                          })}
                    </button>
                  )}
                </div>
              </div>

              {error && (
                <p
                  style={{
                    color: "#374151",
                    fontSize: "13px",
                    marginTop: "8px",
                  }}
                  role="alert"
                >
                  {error}
                </p>
              )}
              {message && (
                <p
                  style={{
                    color: "#2563eb",
                    fontSize: "13px",
                    marginTop: "8px",
                  }}
                  role="status"
                >
                  {message}
                </p>
              )}
            </div>
          </div>
        )}
      </section>

      <GlobalToolUploadArea
        inputRef={inputRef}
        onChange={handleInputChange}
        onFilesDrop={(files) => void addFiles(Array.from(files))}
        disabled={isProcessing || isLoadingFiles}
        accept="image/*,.heic,.heif"
        multiple
        showTrigger={false}
        showHelper={false}
      />

      {/* ׳׳–׳•׳¨ ׳›׳׳™׳ ׳ ׳•׳¡׳₪׳™׳ ׳׳•׳˜׳•׳׳˜׳™ ׳‘׳×׳—׳×׳™׳× ׳”׳¢׳׳•׳“ */}
      <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/resize-image-illustration.png"
            alt="Resize an image while preserving its proportions"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}
