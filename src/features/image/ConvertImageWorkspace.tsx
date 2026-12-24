"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";

import JSZip from "jszip";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import UploadedFileName from "@/components/UploadedFileName";
import { getImageSourceBlob } from "./imageFileDecoder";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";

type OutputFormat = "webp" | "jpeg" | "png";

const supportedInputs: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  jfif: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  heic: "image/heic",
  heif: "image/heif",
};

type ConvertSettings = {
  format: OutputFormat;
  quality: number;
};

type ImageItem = {
  id: string;
  file: File;
  previewUrl: string;
  originalWidth: number;
  originalHeight: number;
  settingsOverride: ConvertSettings | null;
  status: "pending" | "processing" | "completed" | "failed";
  resultBlob: Blob | null;
  outputName: string | null;
  processingError: string | null;
  convertResultText: string | null;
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
): Promise<Blob> {
  const mimeType = format === "jpeg" ? "image/jpeg" : `image/${format}`;

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob || blob.type !== mimeType) {
          reject(new Error("convertImage.exportFormatUnsupported"));
          return;
        }
        resolve(blob);
      },
      mimeType,
      format === "png" ? undefined : quality / 100,
    );
  });
}

function getBaseName(filename: string) {
  return filename.replace(/\.[^/.]+$/, "") || "image";
}

async function convertSingleImage(
  file: File,
  settings: ConvertSettings,
): Promise<{ blob: Blob; outputName: string; resultText: string }> {
  let bitmap: ImageBitmap | null = null;
  let canvas: HTMLCanvasElement | null = null;

  try {
    const sourceBlob = await getImageSourceBlob(file);
    bitmap = await createImageBitmap(sourceBlob);

    const pixels = bitmap.width * bitmap.height;
    if (bitmap.width > 32767 || bitmap.height > 32767 || pixels > 100_000_000) {
      throw new Error("convertImage.imageTooLarge");
    }

    canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;

    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("convertImage.browserCouldNotPrepareImage");
    }

    if (settings.format === "jpeg") {
      context.fillStyle = "#FFFFFF";
      context.fillRect(0, 0, canvas.width, canvas.height);
    }

    context.drawImage(bitmap, 0, 0);

    const blob = await canvasToBlob(canvas, settings.format, settings.quality);
    const extension = settings.format === "jpeg" ? "jpg" : settings.format;
    const outputName = `${getBaseName(file.name)}-converted.${extension}`;
    const resultText = `${settings.format.toUpperCase()} ֲ· ${formatBytes(blob.size)}`;

    return { blob, outputName, resultText };
  } finally {
    bitmap?.close();
    if (canvas) {
      canvas.width = 0;
      canvas.height = 0;
    }
  }
}

export default function ConvertImageWorkspace() {
  const { t, language } = useLocalization();
  const [items, setItems] = useState<ImageItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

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
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const relatedTools = getRelatedTools("convert-image", "image", 12);
  const toolContent = getToolContent(language, "convert-image");
  const { setHasFiles, setOpenFilePicker, header } = useToolFileState();

  const activeItem = items.find((item) => item.id === activeId) ?? null;
  const activeSettings: ConvertSettings = activeItem?.settingsOverride ?? {
    format: globalFormat,
    quality: globalQuality,
  };

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    setHasFiles(items.length > 0);
  }, [items.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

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
        const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
        const expectedMime = supportedInputs[extension];
        const isHeicInput = extension === "heic" || extension === "heif";

        const isJfifInput = extension === "jfif";
        const isAllowedJfifMime = isJfifInput && file.type === "image/jfif";
        if (!expectedMime || (!isHeicInput && file.type && file.type !== expectedMime && !isAllowedJfifMime)) {
          failures.push(`${file.name}: ${t("convertImage.unsupportedFileType")}`);
          continue;
        }

        const fileKey = getFileKey(file);
        if (knownFilesRef.current.has(fileKey)) continue;
        knownFilesRef.current.add(fileKey);

        let bitmap: ImageBitmap | null = null;
        let previewUrl = "";

        try {
          const sourceBlob = await getImageSourceBlob(file);
          bitmap = await createImageBitmap(sourceBlob);

          if (!bitmap.width || !bitmap.height) {
            throw new Error("convertImage.invalidImageDimensions");
          }

          const width = bitmap.width;
          const height = bitmap.height;
          bitmap.close();
          bitmap = null;

          previewUrl = URL.createObjectURL(file);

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
            convertResultText: null,
          };

          setItems((current) => [...current, newItem]);
          setActiveId((current) => current ?? newItem.id);
          addedCount += 1;
        } catch (caught) {
          bitmap?.close();
          if (previewUrl) URL.revokeObjectURL(previewUrl);
          knownFilesRef.current.delete(fileKey);
          const errorKey = caught instanceof Error ? caught.message : "";

const errorText =
  errorKey === "convertImage.invalidImageDimensions"
    ? t("convertImage.invalidImageDimensions")
    : t("convertImage.failedToLoadImage");

failures.push(`${file.name}: ${errorText}`);
        }
      }
    } finally {
      setIsLoadingFiles(false);
    }

    if (failures.length) setError(failures.join(" "));
    else if (addedCount > 0) setMessage(t("convertImage.imagesAddedSuccessfully", { count: addedCount }));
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

  function updateActiveSettings(updater: (prev: ConvertSettings) => ConvertSettings) {
    if (!activeItem) return;
    const current: ConvertSettings = activeItem.settingsOverride ?? {
      format: globalFormat,
      quality: globalQuality,
    };
    const updated = updater(current);

    setItems((curr) =>
      curr.map((item) => (item.id === activeItem.id ? { ...item, settingsOverride: updated } : item)),
    );
  }

  async function handleConvertSingle(itemToConvert: ImageItem) {
    if (isProcessing) return;
    setIsProcessing(true);
    setError("");
    setMessage("");

    const settings: ConvertSettings = itemToConvert.settingsOverride ?? {
      format: globalFormat,
      quality: globalQuality,
    };

    setItems((curr) =>
      curr.map((it) => (it.id === itemToConvert.id ? { ...it, status: "processing", processingError: null } : it)),
    );

    try {
      const { blob, outputName, resultText } = await convertSingleImage(itemToConvert.file, settings);

      setItems((curr) =>
        curr.map((it) =>
          it.id === itemToConvert.id
            ? {
                ...it,
                status: "completed",
                resultBlob: blob,
                outputName,
                convertResultText: resultText,
              }
            : it,
        ),
      );

      downloadBlob(blob, outputName);
      setMessage(
  t("convertImage.imageConvertedSuccessfully", {
    name: itemToConvert.file.name,
  })
);
    } catch (caught) {
      const errorKey = caught instanceof Error ? caught.message : "";

const errText =
  errorKey === "convertImage.imageTooLarge"
    ? t("convertImage.imageTooLarge")
    : errorKey === "convertImage.browserCouldNotPrepareImage"
      ? t("convertImage.browserCouldNotPrepareImage")
      : errorKey === "convertImage.exportFormatUnsupported"
        ? t("convertImage.exportFormatUnsupported", {
            format: settings.format.toUpperCase(),
          })
        : t("convertImage.failedToConvertImage");
      setItems((curr) =>
        curr.map((it) => (it.id === itemToConvert.id ? { ...it, status: "failed", processingError: errText } : it)),
      );
      setError(errText);
    } finally {
      setIsProcessing(false);
    }
  }

  async function handleConvertAll() {
    if (items.length === 0 || isProcessing || isLoadingFiles) return;

    setIsProcessing(true);
    setError("");
    setMessage("");

    let successCount = 0;
    let failureCount = 0;

    for (const item of items) {
      const settings: ConvertSettings = item.settingsOverride ?? {
        format: globalFormat,
        quality: globalQuality,
      };

      setItems((curr) =>
        curr.map((it) => (it.id === item.id ? { ...it, status: "processing", processingError: null } : it)),
      );

      try {
        const { blob, outputName, resultText } = await convertSingleImage(item.file, settings);

        setItems((curr) =>
          curr.map((it) =>
            it.id === item.id
              ? {
                  ...it,
                  status: "completed",
                  resultBlob: blob,
                  outputName,
                  convertResultText: resultText,
                }
              : it,
          ),
        );
        successCount += 1;
      } catch (caught) {
        const errorKey = caught instanceof Error ? caught.message : "";

const errText =
  errorKey === "convertImage.imageTooLarge"
    ? t("convertImage.imageTooLarge")
    : errorKey === "convertImage.browserCouldNotPrepareImage"
      ? t("convertImage.browserCouldNotPrepareImage")
      : errorKey === "convertImage.exportFormatUnsupported"
        ? t("convertImage.exportFormatUnsupported", {
            format: settings.format.toUpperCase(),
          })
        : t("convertImage.failedToConvert");
        setItems((curr) =>
          curr.map((it) => (it.id === item.id ? { ...it, status: "failed", processingError: errText } : it)),
        );
        failureCount += 1;
      }
    }

    setIsProcessing(false);
    setMessage(
  `${t("convertImage.imagesConvertedSuccessfully", {
    success: successCount,
    total: items.length,
  })}${failureCount > 0 ? ` ${t("convertImage.imagesFailed", { count: failureCount })}` : ""}`
);
  }

  async function handleDownloadAllZip() {
    const completed = items.filter((it) => it.status === "completed" && it.resultBlob && it.outputName);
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
      downloadBlob(archive, "converted-images.zip");
      setMessage(
  t("convertImage.zipCreatedSuccessfully", { count: completed.length })
);
    } catch (caught) {
      setError(t("convertImage.failedToCreateZip"));
    } finally {
      setIsCreatingZip(false);
    }
  }

  


return (
  <main style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", paddingBottom: "4rem" }}>
    <section
      className="tool-workspace remove-background-workspace"
      aria-label={t("convertImage.workspaceAriaLabel")}
      style={{ width: "100%", maxWidth: "100%", padding: "1.5rem 1rem", boxSizing: "border-box" }}
    >
      {items.length === 0 && (
        <div className="circle-crop-empty-state">
          <div className="tool-page-header">{header}</div>
          <GlobalToolUploadArea
            inputRef={initialInputRef}
            onChange={handleInputChange}
            onFilesDrop={(files) => void addFiles(Array.from(files))}
            disabled={isProcessing || isLoadingFiles}
            accept=".jpg,.jpeg,.jfif,.png,.webp,.heic,.heif,image/jpeg,image/jfif,image/png,image/webp,image/heic,image/heif"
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

      {items.length > 0 && (
        <div className="convert-image-workspace" style={{ display: "grid", gridTemplateColumns: "420px 1fr", gap: "24px", marginTop: "24px", alignItems: "start", minWidth: 0 }}>
          <div style={{ border: "1px solid var(--border-color, rgba(128,128,128,0.2))", borderRadius: "12px", padding: "20px", display: "flex", flexDirection: "column", gap: "20px", background: "var(--card-bg, inherit)", minWidth: 0, overflow: "hidden" }}>
            <div>
              <h3 style={{ fontSize: "16px", fontWeight: "600", marginBottom: "6px" }}>{t("convertImage.conversionSettings")}</h3>
              <p style={{ fontSize: "13px", opacity: 0.7 }}>{t("convertImage.chooseFormatQuality")}</p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "14px", borderTop: "1px solid var(--border-color, rgba(128,128,128,0.2))", paddingTop: "16px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "12px", opacity: 0.8 }}>{t("convertImage.outputFormat")}</label>
                <select
                  value={activeSettings.format}
                  disabled={isProcessing}
                  onChange={(e) => {
                    const fmt = e.target.value as OutputFormat;
                    if (activeItem) updateActiveSettings((s) => ({ ...s, format: fmt }));
                    else setGlobalFormat(fmt);
                  }}
                  style={{ border: "1px solid var(--border-color, rgba(128,128,128,0.3))", borderRadius: "6px", padding: "8px", background: "transparent", color: "inherit", fontSize: "14px" }}
                >
                  <option value="webp" style={{ background: "var(--bg-color, #fff)", color: "#000" }}>WebP</option>
                  <option value="jpeg" style={{ background: "var(--bg-color, #fff)", color: "#000" }}>JPEG</option>
                  <option value="png" style={{ background: "var(--bg-color, #fff)", color: "#000" }}>PNG</option>
                </select>
              </div>

              {activeSettings.format !== "png" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label style={{ fontSize: "12px", opacity: 0.8 }}>
                    {t("convertImage.imageQuality")}: {activeSettings.quality}%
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
                      if (activeItem) updateActiveSettings((s) => ({ ...s, quality: q }));
                      else setGlobalQuality(q);
                    }}
                    style={{ accentColor: "#ff5722", width: "100%" }}
                  />
                </div>
              )}

              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "8px" }}>
                <button
                  type="button"
                  disabled={items.length === 0 || isProcessing}
                  onClick={handleConvertAll}
                  style={{
                    width: "100%",
                    padding: "12px",
                    background: "#ff5722",
                    color: "#fff",
                    border: "none",
                    borderRadius: "8px",
                    fontWeight: "600",
                    cursor: "pointer",
                    opacity: items.length === 0 || isProcessing ? 0.6 : 1
                  }}
                >
                  {isProcessing ? t("convertImage.convertingAll") : t("convertImage.convertAllImages")}
                </button>

                {activeItem && (
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => void handleConvertSingle(activeItem)}
                    style={{
                      width: "100%",
                      maxWidth: "100%",
                      padding: "10px 12px",
                      background: "rgba(255,87,34,0.15)",
                      color: "#ff5722",
                      border: "1px solid #ff5722",
                      borderRadius: "8px",
                      fontWeight: "600",
                      cursor: "pointer",
                      textAlign: "center",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      boxSizing: "border-box"
                    }}
                    title={t("convertImage.convertThisImage", { name: activeItem.file.name })}
                  >
                    {activeItem.status === "processing"
                      ? t("convertImage.convertingImage")
                      : t("convertImage.convertThisImage", { name: activeItem.file.name })}
                  </button>
                )}
              </div>
            </div>

            {error && <p style={{ color: "#ef4444", fontSize: "13px", marginTop: "8px" }} role="alert">{error}</p>}
            {message && <p style={{ color: "#10b981", fontSize: "13px", marginTop: "8px" }} role="status">{message}</p>}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px", minWidth: "0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h3 style={{ fontSize: "18px", fontWeight: "600" }}>{t("convertImage.imagePreview")}</h3>
                <p style={{ fontSize: "13px", opacity: 0.7 }}>
                  {activeItem
                    ? `${activeItem.originalWidth} ֳ— ${activeItem.originalHeight} px`
                    : t("convertImage.selectImageToPreview")}
                </p>
              </div>
              {activeItem && (
                <span style={{ padding: "4px 10px", borderRadius: "6px", fontSize: "12px", border: "1px solid currentColor", opacity: 0.8 }}>
                  {activeItem.status === "pending" && t("convertImage.ready")}
                  {activeItem.status === "processing" && t("convertImage.converting")}
                  {activeItem.status === "completed" && t("convertImage.converted")}
                  {activeItem.status === "failed" && t("convertImage.failed")}
                </span>
              )}
            </div>

            {activeItem ? (
              <div style={{ border: "1px solid var(--border-color, rgba(128,128,128,0.2))", borderRadius: "12px", padding: "16px", textAlign: "center", background: "var(--card-bg, inherit)", minWidth: 0, overflow: "hidden" }}>
                <div style={{ maxHeight: "400px", display: "flex", justifyContent: "center", alignItems: "center", overflow: "hidden" }}>
                  <img
                    src={activeItem.previewUrl}
                    alt={activeItem.file.name}
                    style={{ maxWidth: "100%", maxHeight: "380px", objectFit: "contain", borderRadius: "8px" }}
                    draggable={false}
                  />
                </div>
                <p title={activeItem.file.name} style={{ marginTop: "12px", fontSize: "14px", fontWeight: "500", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" }}>
                  <UploadedFileName value={activeItem.file.name} />
                </p>
              </div>
            ) : (
              <div style={{ border: "1px solid var(--border-color, rgba(128,128,128,0.2))", borderRadius: "12px", padding: "40px", textAlign: "center", opacity: 0.6 }}>
                <p>{t("convertImage.noImageSelected")}</p>
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" }}>
              <div>
                <h3 style={{ fontSize: "16px", fontWeight: "600" }}>{t("convertImage.yourImages")}</h3>
                <p style={{ fontSize: "12px", opacity: 0.7 }}>
                  {items.length === 1
                    ? t("convertImage.imageInWorkspace")
                    : t("convertImage.imagesInWorkspace", { count: items.length })}
                </p>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  type="button"
                  onClick={clearAll}
                  disabled={isProcessing || isLoadingFiles}
                  style={{ padding: "6px 12px", borderRadius: "6px", border: "1px solid currentColor", opacity: 0.8, background: "transparent", cursor: "pointer" }}
                >
                  {t("convertImage.clearAll")}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadAllZip}
                  disabled={isProcessing || isCreatingZip || !items.some((it) => it.status === "completed")}
                  style={{ padding: "6px 12px", borderRadius: "6px", background: "#ff5722", border: "none", color: "#fff", cursor: "pointer", fontWeight: "500" }}
                >
                  {isCreatingZip ? t("convertImage.creatingZip") : t("convertImage.downloadAllZip")}
                </button>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxHeight: "300px", overflowY: "auto", paddingRight: "4px" }}>
              {items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    border: item.id === activeId ? "2px solid #ff5722" : "1px solid var(--border-color, rgba(128,128,128,0.2))",
                    borderRadius: "8px",
                    padding: "8px 12px",
                    gap: "12px",
                    background: "var(--card-bg, inherit)",
                    minWidth: 0,
                    overflow: "hidden"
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
                    style={{ display: "flex", alignItems: "center", gap: "10px", background: "none", border: "none", textAlign: "left", cursor: "pointer", flex: 1, minWidth: 0, overflow: "hidden", color: "inherit" }}
                  >
                    <img src={item.previewUrl} alt="" width={40} height={40} style={{ borderRadius: "6px", objectFit: "cover", flexShrink: 0 }} draggable={false} />
                    <span style={{ display: "flex", flexDirection: "column", minWidth: 0, overflow: "hidden", flex: 1 }}>
                      <span title={item.file.name} style={{ fontSize: "13px", fontWeight: "500", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", width: "100%" }}>
                        <UploadedFileName value={item.file.name} focusable={false} />
                      </span>
                      <span style={{ fontSize: "11px", opacity: 0.7 }}>
                        {formatBytes(item.file.size)} ֲ· {item.file.name.split(".").pop()?.toUpperCase()}
                      </span>
                      {item.convertResultText && (
                        <span style={{ fontSize: "11px", color: "#10b981", fontWeight: "500" }}>{item.convertResultText}</span>
                      )}
                    </span>
                  </button>

                  <div style={{ display: "flex", gap: "6px", alignItems: "center", flexShrink: 0 }}>
                    {item.status === "completed" && item.resultBlob && item.outputName && (
                      <button
                        type="button"
                        onClick={() => downloadBlob(item.resultBlob!, item.outputName!)}
                        disabled={isCreatingZip}
                        style={{ padding: "4px 8px", background: "#10b981", color: "#fff", border: "none", borderRadius: "4px", fontSize: "11px", cursor: "pointer" }}
                      >
                        {t("convertImage.download")}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      disabled={isProcessing || isLoadingFiles}
                      style={{ padding: "4px 8px", background: "rgba(239, 68, 68, 0.2)", color: "#ef4444", border: "none", borderRadius: "4px", fontSize: "11px", cursor: "pointer" }}
                    >
                      {t("convertImage.remove")}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>

    <GlobalToolUploadArea
      inputRef={inputRef}
      onChange={handleInputChange}
      onFilesDrop={(files) => void addFiles(Array.from(files))}
      disabled={isProcessing || isLoadingFiles}
      showTrigger={false}
      showHelper={false}
      accept=".jpg,.jpeg,.jfif,.png,.webp,.heic,.heif,image/jpeg,image/jfif,image/png,image/webp,image/heic,image/heif"
      multiple
    />

    <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/convert-image-illustration.png"
            alt="Convert an image between file formats such as JPG and PNG"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
    <RelatedToolsSection
      items={relatedTools}
      beforeGrid={
        <UploadSourceMenu
          inputRef={inputRef}
          onChange={handleInputChange}
          disabled={isProcessing || isLoadingFiles}
          accept="image/*,.heic,.heif"
          multiple
          showTrigger={false}
          showHelper={false}
        />
      }
    />
  </main>
);



}
