
"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";

import JSZip from "jszip";
import { getImageSourceBlob } from "./imageFileDecoder";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import { getRelatedTools } from "@/config/tools";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import useLocalization from "@/features/localization/useLocalization";

type Translate = ReturnType<typeof useLocalization>["t"];

type OutputFormat = "auto" | "webp" | "jpeg" | "png" | "original";

type EncodedFormat = "webp" | "jpeg" | "png";

type ResizeSettings = {
  enabled: boolean;
  width: number | null;
  height: number | null;
};

type TargetSizeSettings = {
  enabled: boolean;
  targetBytes: number;
  allowAdditionalResize: boolean;
};

type TargetSizeResult = {
  targetBytes: number;
  reached: boolean;
  quality: number;
  additionalResizeApplied: boolean;
  width: number;
  height: number;
};

type ImageItem = {
  id: string;
  file: File;
  previewUrl: string;
  width: number;
  height: number;
  qualityOverride: number | null;
  formatOverride: OutputFormat | null;
  resizeOverride: ResizeSettings | null;
  targetSizeOverride: TargetSizeSettings | null;
  targetSizePresetOverride: string | null;
  targetSizeResult: TargetSizeResult | null;
  status: "pending" | "processing" | "completed" | "failed";
  resultBlob: Blob | null;
  outputName: string | null;
  processingError: string | null;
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

function canvasToFormat(
  canvas: HTMLCanvasElement,
  format: EncodedFormat,
  quality: number,
  t: Translate,
): Promise<Blob> {
  const mimeType =
    format === "jpeg"
      ? "image/jpeg"
      : `image/${format}`;

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob || blob.type !== mimeType) {
          reject(
            new Error(
              t("compressImage.formatExportUnsupported", {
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

function getOriginalFormat(file: File, t: Translate): EncodedFormat {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  const mime = file.type.toLowerCase();

  if (extension === "jpg" || extension === "jpeg" || mime === "image/jpeg") {
    return "jpeg";
  }
  if (extension === "png" || mime === "image/png") {
    return "png";
  }
  if (extension === "webp" || mime === "image/webp") {
    return "webp";
  }

  throw new Error(t("compressImage.originalFormatUnsupportedError"));
}

async function compressImageFile(
  file: File,
  t: Translate,
  quality: number,
  requestedFormat: OutputFormat,
  requestedResize: ResizeSettings,
  requestedTargetSize: TargetSizeSettings | null,
): Promise<{
  blob: Blob;
  format: EncodedFormat;
  width: number;
  height: number;
  targetResult: TargetSizeResult | null;
}> {
  let bitmap: ImageBitmap | null = null;
  let canvas: HTMLCanvasElement | null = null;

  try {
    if (!file.type.startsWith("image/") && !/\.(heic|heif)$/i.test(file.name)) {
      throw new Error(t("compressImage.validImageFile"));
    }

    const sourceBlob = await getImageSourceBlob(file);
    bitmap = await createImageBitmap(sourceBlob);

    if (!bitmap.width || !bitmap.height) {
      throw new Error(t("compressImage.invalidImageDimensions"));
    }

    const maxWidth =
      requestedResize.width && requestedResize.width > 0
        ? requestedResize.width
        : Infinity;
    const maxHeight =
      requestedResize.height && requestedResize.height > 0
        ? requestedResize.height
        : Infinity;

    const scale = requestedResize.enabled
      ? Math.min(1, maxWidth / bitmap.width, maxHeight / bitmap.height)
      : 1;

    const baseWidth = Math.max(1, Math.round(bitmap.width * scale));
    const baseHeight = Math.max(1, Math.round(bitmap.height * scale));

    const format =
      requestedFormat === "original"
        ? getOriginalFormat(file, t)
        : requestedFormat === "auto"
          ? "webp"
          : requestedFormat;

    canvas = document.createElement("canvas");

    const renderAndEncode = async (
      width: number,
      height: number,
      outputFormat: EncodedFormat,
      outputQuality: number,
    ): Promise<Blob> => {
      if (!canvas) {
        throw new Error(t("compressImage.browserCouldNotProcess"));
      }

      canvas.width = width;
      canvas.height = height;

      const context = canvas.getContext("2d");
      if (!context) {
        throw new Error(t("compressImage.browserCouldNotProcess"));
      }

      if (outputFormat === "jpeg") {
        context.fillStyle = "#FFFFFF";
        context.fillRect(0, 0, width, height);
      }

      context.drawImage(bitmap!, 0, 0, width, height);
      return canvasToFormat(canvas, outputFormat, outputQuality, t);
    };

    const encodeForFormat = async (
      outputFormat: EncodedFormat,
    ): Promise<{
      blob: Blob;
      width: number;
      height: number;
      quality: number;
      targetResult: TargetSizeResult | null;
    }> => {
      if (!requestedTargetSize?.enabled) {
        return {
          blob: await renderAndEncode(baseWidth, baseHeight, outputFormat, quality),
          width: baseWidth,
          height: baseHeight,
          quality,
          targetResult: null,
        };
      }

      const targetBytes = Math.max(1, requestedTargetSize.targetBytes);
      const qualitySteps: number[] = [];

      if (outputFormat === "png") {
        qualitySteps.push(quality);
      } else {
        for (let current = quality; current >= 10; current -= 5) {
          qualitySteps.push(current);
        }
        if (!qualitySteps.includes(10)) {
          qualitySteps.push(10);
        }
      }

      const tryAtDimensions = async (
        width: number,
        height: number,
      ): Promise<{
        blob: Blob;
        quality: number;
        reached: boolean;
      }> => {
        let smallestBlob: Blob | null = null;
        let smallestQuality = quality;

        for (const currentQuality of qualitySteps) {
          const blob = await renderAndEncode(
            width,
            height,
            outputFormat,
            currentQuality,
          );

          smallestBlob = blob;
          smallestQuality = currentQuality;

          if (blob.size <= targetBytes) {
            return {
              blob,
              quality: currentQuality,
              reached: true,
            };
          }
        }

        if (!smallestBlob) {
          throw new Error(t("compressImage.imageCouldNotEncode"));
        }

        return {
          blob: smallestBlob,
          quality: smallestQuality,
          reached: false,
        };
      };

      let finalAttempt = await tryAtDimensions(baseWidth, baseHeight);
      let finalWidth = baseWidth;
      let finalHeight = baseHeight;
      let additionalResizeApplied = false;

      if (!finalAttempt.reached && requestedTargetSize.allowAdditionalResize) {
        for (let attempt = 0; attempt < 12; attempt += 1) {
          const nextWidth = Math.max(1, Math.floor(finalWidth * 0.9));
          const nextHeight = Math.max(1, Math.floor(finalHeight * 0.9));

          if (nextWidth === finalWidth && nextHeight === finalHeight) {
            break;
          }

          finalWidth = nextWidth;
          finalHeight = nextHeight;
          additionalResizeApplied = true;

          finalAttempt = await tryAtDimensions(finalWidth, finalHeight);

          if (finalAttempt.reached || (finalWidth === 1 && finalHeight === 1)) {
            break;
          }
        }
      }

      return {
        blob: finalAttempt.blob,
        width: finalWidth,
        height: finalHeight,
        quality: finalAttempt.quality,
        targetResult: {
          targetBytes,
          reached: finalAttempt.reached,
          quality: finalAttempt.quality,
          additionalResizeApplied,
          width: finalWidth,
          height: finalHeight,
        },
      };
    };

    if (requestedFormat === "auto") {
      try {
        const result = await encodeForFormat("webp");
        return { ...result, format: "webp" };
      } catch {
        const result = await encodeForFormat("png");
        return { ...result, format: "png" };
      }
    }

    const result = await encodeForFormat(format);
    return { ...result, format };
  } finally {
    bitmap?.close();

    if (canvas) {
      canvas.width = 0;
      canvas.height = 0;
    }
  }
}

export default function CompressImageWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "compress-image");

  const [items, setItems] = useState<ImageItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [globalQuality, setGlobalQuality] = useState(75);
  const [globalFormat, setGlobalFormat] = useState<OutputFormat>("auto");
  const relatedTools = getRelatedTools("compress-image", "image", 12);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [globalResize, setGlobalResize] = useState<ResizeSettings>({
    enabled: false,
    width: 1920,
    height: 1080,
  });
  const [globalTargetSize, setGlobalTargetSize] = useState<TargetSizeSettings>({
    enabled: false,
    targetBytes: 100 * 1024,
    allowAdditionalResize: false,
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [isCreatingZip, setIsCreatingZip] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const initialInputRef = useRef<HTMLInputElement>(null);
  const knownFilesRef = useRef<Set<string>>(new Set());
  const itemsRef = useRef<ImageItem[]>([]);

  const activeItem = items.find((item) => item.id === activeId) ?? null;

  const { setHasFiles, setOpenFilePicker, header } = useToolFileState();

  useEffect(() => {
    setHasFiles(items.length > 0);
  }, [items.length, setHasFiles]);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    return () => {
      itemsRef.current.forEach((item) => {
        URL.revokeObjectURL(item.previewUrl);
      });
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
        const isImage =
          file.type.startsWith("image/") ||
          /\.(heic|heif)$/i.test(file.name);

        if (!isImage) {
          failures.push(
            t("compressImage.unsupportedFileType", {
              filename: file.name,
            }),
          );
          continue;
        }

        const fileKey = getFileKey(file);

        if (knownFilesRef.current.has(fileKey)) {
          continue;
        }

        knownFilesRef.current.add(fileKey);

        let bitmap: ImageBitmap | null = null;
        let previewUrl = "";

        try {
          const sourceBlob = await getImageSourceBlob(file);
          bitmap = await createImageBitmap(sourceBlob);

          if (!bitmap.width || !bitmap.height) {
            throw new Error(t("compressImage.invalidImageDimensions"));
          }

          const width = bitmap.width;
          const height = bitmap.height;
          bitmap.close();
          bitmap = null;

          previewUrl = URL.createObjectURL(sourceBlob);

          const item: ImageItem = {
            id: crypto.randomUUID(),
            file,
            previewUrl,
            width,
            height,
            qualityOverride: null,
            formatOverride: null,
            resizeOverride: null,
            targetSizeOverride: null,
            targetSizePresetOverride: null,
            targetSizeResult: null,
            status: "pending",
            resultBlob: null,
            outputName: null,
            processingError: null,
          };

          setItems((current) => [...current, item]);
          setActiveId((current) => current ?? item.id);
          addedCount += 1;
        } catch (caught) {
          bitmap?.close();

          if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
          }

          knownFilesRef.current.delete(fileKey);

          failures.push(
            `${file.name}: ${
              caught instanceof Error
                ? caught.message
                : t("compressImage.imageCouldNotLoad")
            }`,
          );
        }
      }
    } finally {
      setIsLoadingFiles(false);
    }

    if (failures.length) {
      setError(failures.join(" "));
    } else if (addedCount > 0) {
      setMessage(
        addedCount === 1
          ? t("compressImage.oneImageAdded")
          : t("compressImage.manyImagesAdded", { count: addedCount }),
      );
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

    if (activeId === id) {
      setActiveId(remaining[0]?.id ?? null);
    }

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

  async function handleDownloadAll() {
    const completedItems = items.filter(
      (item) => item.status === "completed" && item.resultBlob && item.outputName,
    );

    if (completedItems.length === 0 || isCreatingZip) return;

    setIsCreatingZip(true);
    setError("");
    setMessage("");

    try {
      const zip = new JSZip();
      const usedNames = new Set<string>();

      for (const item of completedItems) {
        const originalName = item.outputName!;
        const lastDot = originalName.lastIndexOf(".");
        const baseName = lastDot > 0 ? originalName.slice(0, lastDot) : originalName;
        const extension = lastDot > 0 ? originalName.slice(lastDot) : "";

        let uniqueName = originalName;
        let suffix = 2;

        while (usedNames.has(uniqueName.toLowerCase())) {
          uniqueName = `${baseName} (${suffix})${extension}`;
          suffix += 1;
        }

        usedNames.add(uniqueName.toLowerCase());
        zip.file(uniqueName, item.resultBlob!);
      }

      const archive = await zip.generateAsync({ type: "blob" });
      downloadBlob(archive, "foxifile-compressed-images.zip");

      setMessage(
        t("compressImage.zipCreated", {
          count: completedItems.length,
        }),
      );
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("compressImage.zipCouldNotCreate"),
      );
    } finally {
      setIsCreatingZip(false);
    }
  }

  async function handleCompressSingle(itemToCompress: ImageItem) {
    if (isProcessing) return;

    setIsProcessing(true);
    setError("");
    setMessage("");

    const quality = itemToCompress.qualityOverride ?? globalQuality;
    const requestedFormat = itemToCompress.formatOverride ?? globalFormat;
    const requestedResize = itemToCompress.resizeOverride ?? globalResize;
    const requestedTargetSize = itemToCompress.targetSizeOverride ?? globalTargetSize;

    setItems((current) =>
      current.map((currentItem) =>
        currentItem.id === itemToCompress.id
          ? { ...currentItem, status: "processing", processingError: null }
          : currentItem,
      ),
    );

    try {
      const result = await compressImageFile(
        itemToCompress.file,
        t,
        quality,
        requestedFormat,
        requestedResize,
        requestedTargetSize,
      );

      const compressedBlob = result.blob;
      const baseName = itemToCompress.file.name.replace(/\.[^.]+$/, "") || "image";
      const extension = result.format === "jpeg" ? "jpg" : result.format;
      const outputName = `${baseName}-compressed.${extension}`;

      setItems((current) =>
        current.map((currentItem) =>
          currentItem.id === itemToCompress.id
            ? {
                ...currentItem,
                status: "completed",
                resultBlob: compressedBlob,
                outputName,
                targetSizeResult: result.targetResult,
                processingError: null,
              }
            : currentItem,
        ),
      );

      setMessage(
        t("compressImage.imageCompressedSuccessfully", {
          filename: itemToCompress.file.name,
        }),
      );
    } catch (caught) {
      const errorMessage =
        caught instanceof Error
          ? caught.message
          : t("compressImage.imageCouldNotCompress");

      setItems((current) =>
        current.map((currentItem) =>
          currentItem.id === itemToCompress.id
            ? {
                ...currentItem,
                status: "failed",
                resultBlob: null,
                outputName: null,
                processingError: errorMessage,
              }
            : currentItem,
        ),
      );

      setError(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  }

  async function handleCompressAll() {
    if (items.length === 0 || isProcessing || isLoadingFiles) return;

    const queue = items.map((item) => ({ ...item }));

    setIsProcessing(true);
    setError("");
    setMessage("");

    setItems((current) =>
      current.map((item) => ({
        ...item,
        status: "pending",
        resultBlob: null,
        outputName: null,
        targetSizeResult: null,
        processingError: null,
      })),
    );

    let successCount = 0;
    let failureCount = 0;

    try {
      for (const item of queue) {
        const quality = item.qualityOverride ?? globalQuality;
        const requestedFormat = item.formatOverride ?? globalFormat;
        const requestedResize = item.resizeOverride ?? globalResize;
        const requestedTargetSize = item.targetSizeOverride ?? globalTargetSize;

        setItems((current) =>
          current.map((currentItem) =>
            currentItem.id === item.id
              ? { ...currentItem, status: "processing", processingError: null }
              : currentItem,
          ),
        );

        try {
          const result = await compressImageFile(
            item.file,
            t,
            quality,
            requestedFormat,
            requestedResize,
            requestedTargetSize,
          );

          const compressedBlob = result.blob;
          const baseName = item.file.name.replace(/\.[^.]+$/, "") || "image";
          const extension = result.format === "jpeg" ? "jpg" : result.format;
          const outputName = `${baseName}-compressed.${extension}`;

          setItems((current) =>
            current.map((currentItem) =>
              currentItem.id === item.id
                ? {
                    ...currentItem,
                    status: "completed",
                    resultBlob: compressedBlob,
                    outputName,
                    targetSizeResult: result.targetResult,
                    processingError: null,
                  }
                : currentItem,
            ),
          );

          successCount += 1;
        } catch (caught) {
          const errorMessage =
            caught instanceof Error
              ? caught.message
              : t("compressImage.imageCouldNotCompress");

          setItems((current) =>
            current.map((currentItem) =>
              currentItem.id === item.id
                ? {
                    ...currentItem,
                    status: "failed",
                    resultBlob: null,
                    outputName: null,
                    processingError: errorMessage,
                  }
                : currentItem,
            ),
          );

          failureCount += 1;
        }
      }

      setMessage(
        t("compressImage.completedFailedSummary", {
          completed: successCount,
          failed: failureCount,
        }),
      );
    } finally {
      setIsProcessing(false);
    }
  }

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);


return (
  <main style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", paddingBottom: "4rem" }}>
    <section
      className="tool-workspace compress-image-workspace"
      aria-label={t("compressImage.imageFiles")}
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
      style={{ width: "100%", maxWidth: "100%", padding: "1.5rem 1rem", boxSizing: "border-box" }}
    >
      <div
        style={{ display: items.length > 0 ? "none" : undefined }}
      >
        <div className="circle-crop-empty-state">
          <div className="tool-page-header">{header}</div>

          <GlobalToolUploadArea
            inputRef={initialInputRef}
            onChange={handleInputChange}
            onFilesDrop={(files) => addFiles(Array.from(files))}
            disabled={isProcessing || isLoadingFiles}
            accept="image/*,.heic,.heif"
            multiple
            emptyState
            instructionText={t("compressImage.uploadInstruction")}
            triggerLabel={t("compressImage.uploadImages")}
            helperText={t("compressImage.privacyNotice")}
            showTrigger
            wrapperClassName="compress-image-upload-area clean-upload-area circle-crop-empty-upload ff-global-upload-frame"
            icon={
              <svg
                width="48"
                height="48"
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="11" y="10" width="42" height="42" rx="6" stroke="#FF713D" strokeWidth="2.2" />
                <circle cx="23" cy="22" r="4" fill="#8CC4FF" />
                <path d="M14 46L26 33L34 40L42 29L50 39V46H14Z" fill="#1768C4" stroke="#8CC4FF" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M4 25H15M11 21L15 25L11 29M60 25H49M53 21L49 25L53 29" stroke="#FF713D" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M32 56V47M28 51L32 47L36 51" stroke="#FF713D" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
          />
        </div>
      </div>

      {items.length > 0 && (
        <div className="ci-workspace-grid">
          <section className="ci-main-panel" aria-label={t("compressImage.imageFiles")}>
            <div className="ci-preview-heading">
              <div>
                <h3>{t("compressImage.imagePreview")}</h3>
                <p>
                  {activeItem
                    ? `${activeItem.width} × ${activeItem.height} px`
                    : t("compressImage.selectImageToPreview")}
                </p>
              </div>
              {activeItem && (
                <span className={`ci-status ci-status-${activeItem.status}`}>
                  {activeItem.status === "pending" && t("compressImage.ready")}
                  {activeItem.status === "processing" && t("compressImage.compressing")}
                  {activeItem.status === "completed" && t("compressImage.compressed")}
                  {activeItem.status === "failed" && t("compressImage.failed")}
                </span>
              )}
            </div>

            {activeItem ? (
              <div className="ci-preview-frame">
                <div className="ci-preview-image-wrap">
                  <img src={activeItem.previewUrl} alt={activeItem.file.name} className="ci-preview-image" draggable={false} />
                </div>
                <div className="ci-preview-caption">
                  <strong title={activeItem.file.name}><UploadedFileName value={activeItem.file.name} /></strong>
                  <span>{formatBytes(activeItem.file.size)} · {activeItem.width} × {activeItem.height} px</span>
                  {activeItem.resultBlob && (
                    <span className="ci-result-summary">
                      {t("compressImage.compressed")}: {formatBytes(activeItem.resultBlob.size)}
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <div className="ci-empty-preview">
                {t("compressImage.selectImageFromList")}
              </div>
            )}

            <div className="ci-list-heading">
              <div>
                <h3>{t("compressImage.yourImages")}</h3>
                <p>
                  {items.length === 1
                    ? t("compressImage.oneImageInWorkspace")
                    : t("compressImage.manyImagesInWorkspace", { count: items.length })}
                </p>
              </div>
              <div className="ci-list-toolbar">
                <button type="button" className="ci-secondary-button" onClick={() => inputRef.current?.click()} disabled={isProcessing || isLoadingFiles}>
                  {t("compressImage.addMoreImages")}
                </button>
                <button type="button" className="ci-secondary-button" onClick={clearAll} disabled={isProcessing || isLoadingFiles}>
                  {t("compressImage.clearAll")}
                </button>
                <button
                  type="button"
                  className="ci-secondary-button"
                  onClick={handleDownloadAll}
                  disabled={isProcessing || isCreatingZip || !items.some((item) => item.status === "completed" && item.resultBlob)}
                >
                  {isCreatingZip ? t("compressImage.creatingZip") : t("compressImage.downloadAllZip")}
                </button>
              </div>
            </div>

            <div className="ci-image-list" aria-label={t("compressImage.uploadedImages")}>
              {items.map((item) => {
                const savedBytes = item.resultBlob ? item.file.size - item.resultBlob.size : 0;
                const savedPercent = item.resultBlob && item.file.size > 0 ? Math.round((savedBytes / item.file.size) * 100) : 0;
                const itemResize = item.resizeOverride ?? globalResize;
                const itemTarget = item.targetSizeOverride ?? globalTargetSize;
                const customSettings = item.qualityOverride !== null || item.formatOverride !== null || item.resizeOverride !== null || item.targetSizeOverride !== null;

                return (
                  <article key={item.id} className={`ci-image-card ${item.id === activeId ? "is-active" : ""}`}>
                    <div className="ci-image-row">
                      <button
                        type="button"
                        className="ci-image-select"
                        onClick={() => { setActiveId(item.id); setError(""); setMessage(""); }}
                        disabled={isProcessing}
                        aria-pressed={item.id === activeId}
                      >
                        <img src={item.previewUrl} alt="" className="ci-thumbnail" width={64} height={64} draggable={false} />
                        <span className="ci-image-details">
                          <strong title={item.file.name}><UploadedFileName value={item.file.name} focusable={false} /></strong>
                          <span>
                            {t("compressImage.original")}: {formatBytes(item.file.size)} · {item.width} × {item.height} px
                          </span>
                          {item.resultBlob ? (
                            <span className="ci-result-summary">
                              {formatBytes(item.resultBlob.size)}
                              {savedBytes > 0
                                ? ` · ${savedPercent}% ${t("compressImage.smaller")}`
                                : savedBytes < 0
                                  ? ` · ${Math.abs(savedPercent)}% ${t("compressImage.larger")}`
                                  : ` · ${t("compressImage.sameSize")}`}
                            </span>
                          ) : (
                            <span>{t("compressImage.quality")}: {item.qualityOverride ?? globalQuality}%</span>
                          )}
                          {item.processingError && <span className="ci-item-error" role="alert">{item.processingError}</span>}
                        </span>
                      </button>

                      <span className={`ci-status ci-status-${item.status}`}>
                        {item.status === "pending" && t("compressImage.waiting")}
                        {item.status === "processing" && t("compressImage.processing")}
                        {item.status === "completed" && t("compressImage.complete")}
                        {item.status === "failed" && t("compressImage.failed")}
                      </span>

                      <div className="ci-item-actions">
                        {item.status === "completed" && item.resultBlob && item.outputName && (
                          <button type="button" className="ci-secondary-button" onClick={() => downloadBlob(item.resultBlob!, item.outputName!)} disabled={isCreatingZip}>
                            {t("compressImage.download")}
                          </button>
                        )}
                        <button type="button" className="ci-secondary-button" onClick={() => void handleCompressSingle(item)} disabled={isProcessing}>
                          {t("compressImage.compress")}
                        </button>
                        <button type="button" className="ci-remove-button" onClick={() => removeItem(item.id)} disabled={isProcessing || isLoadingFiles || isCreatingZip}>
                          {t("compressImage.remove")}
                        </button>
                      </div>
                    </div>

                    <details className="ci-item-settings">
                      <summary>
                        {t("compressImage.imageSpecificSettings")}
                        {customSettings && <span className="ci-override-indicator">{t("compressImage.customSettings")}</span>}
                      </summary>

                      <div className="ci-settings-grid">
                        <label className="ci-field ci-field-wide">
                          <span>{t("compressImage.quality")}: {item.qualityOverride ?? globalQuality}%</span>
                          <input type="range" min="10" max="100" value={item.qualityOverride ?? globalQuality} disabled={isProcessing}
                            onChange={(event) => {
                              const value = Number(event.target.value);
                              setItems((current) => current.map((entry) => entry.id === item.id
                                ? { ...entry, qualityOverride: value, resultBlob: null, outputName: null, targetSizeResult: null, status: "pending", processingError: null }
                                : entry));
                            }}
                          />
                        </label>

                        <label className="ci-field">
                          <span>{t("compressImage.outputFormat")}</span>
                          <select value={item.formatOverride ?? globalFormat} disabled={isProcessing}
                            onChange={(event) => {
                              const value = event.target.value as OutputFormat;
                              setItems((current) => current.map((entry) => entry.id === item.id
                                ? { ...entry, formatOverride: value, resultBlob: null, outputName: null, targetSizeResult: null, status: "pending", processingError: null }
                                : entry));
                            }}
                          >
                            <option value="auto">{t("compressImage.autoWebp")}</option>
                            <option value="original">{t("compressImage.originalFormat")}</option>
                            <option value="webp">WebP</option>
                            <option value="jpeg">JPEG</option>
                            <option value="png">PNG</option>
                          </select>
                          {(item.formatOverride ?? globalFormat) === "original" && !/\.(jpe?g|png|webp)$/i.test(item.file.name) &&
                            <small>{t("compressImage.unsupportedOriginalFormat")}</small>}
                        </label>

                        <div className="ci-field ci-field-wide">
                          <label className="ci-check-row">
                            <input type="checkbox" checked={itemResize.enabled} disabled={isProcessing}
                              onChange={(event) => {
                                const next = { ...itemResize, enabled: event.target.checked };
                                setItems((current) => current.map((entry) => entry.id === item.id
                                  ? { ...entry, resizeOverride: next, resultBlob: null, outputName: null, targetSizeResult: null, status: "pending", processingError: null }
                                  : entry));
                              }}
                            />
                            <span>{t("compressImage.resizeThisImage")}</span>
                          </label>
                          <div className="ci-inline-fields">
                            <label className="ci-field">
                              <span>{t("compressImage.maxWidth")}</span>
                              <input type="number" min="1" max="20000" value={itemResize.width ?? ""} disabled={isProcessing || !itemResize.enabled}
                                onChange={(event) => {
                                  const next = { ...itemResize, width: event.target.value ? Math.max(1, Number(event.target.value)) : null };
                                  setItems((current) => current.map((entry) => entry.id === item.id
                                    ? { ...entry, resizeOverride: next, resultBlob: null, outputName: null, targetSizeResult: null, status: "pending", processingError: null }
                                    : entry));
                                }}
                              />
                            </label>
                            <label className="ci-field">
                              <span>{t("compressImage.maxHeight")}</span>
                              <input type="number" min="1" max="20000" value={itemResize.height ?? ""} disabled={isProcessing || !itemResize.enabled}
                                onChange={(event) => {
                                  const next = { ...itemResize, height: event.target.value ? Math.max(1, Number(event.target.value)) : null };
                                  setItems((current) => current.map((entry) => entry.id === item.id
                                    ? { ...entry, resizeOverride: next, resultBlob: null, outputName: null, targetSizeResult: null, status: "pending", processingError: null }
                                    : entry));
                                }}
                              />
                            </label>
                          </div>
                        </div>

                        <div className="ci-field ci-field-wide">
                          <label className="ci-check-row">
                            <input type="checkbox" checked={itemTarget.enabled} disabled={isProcessing}
                              onChange={(event) => {
                                const next = { ...itemTarget, enabled: event.target.checked };
                                setItems((current) => current.map((entry) => entry.id === item.id
                                  ? { ...entry, targetSizeOverride: next, resultBlob: null, outputName: null, targetSizeResult: null, status: "pending", processingError: null }
                                  : entry));
                              }}
                            />
                            <span>{t("compressImage.targetFileSize")}</span>
                          </label>
                          <label className="ci-field">
                            <span>{t("compressImage.maximumSizeKb")}</span>
                            <input type="number" min="1" max="1000000" value={Math.max(1, Math.round(itemTarget.targetBytes / 1024))} disabled={isProcessing || !itemTarget.enabled}
                              onChange={(event) => {
                                const next = { ...itemTarget, targetBytes: Math.max(1, Number(event.target.value) || 1) * 1024 };
                                setItems((current) => current.map((entry) => entry.id === item.id
                                  ? { ...entry, targetSizeOverride: next, resultBlob: null, outputName: null, targetSizeResult: null, status: "pending", processingError: null }
                                  : entry));
                              }}
                            />
                          </label>
                          <label className="ci-check-row">
                            <input type="checkbox" checked={itemTarget.allowAdditionalResize} disabled={isProcessing || !itemTarget.enabled}
                              onChange={(event) => {
                                const next = { ...itemTarget, allowAdditionalResize: event.target.checked };
                                setItems((current) => current.map((entry) => entry.id === item.id
                                  ? { ...entry, targetSizeOverride: next, resultBlob: null, outputName: null, targetSizeResult: null, status: "pending", processingError: null }
                                  : entry));
                              }}
                            />
                            <span>{t("compressImage.allowAdditionalResize")}</span>
                          </label>
                        </div>

                        <button type="button" className="ci-secondary-button ci-reset-button" disabled={isProcessing}
                          onClick={() => setItems((current) => current.map((entry) => entry.id === item.id
                            ? { ...entry, qualityOverride: null, formatOverride: null, resizeOverride: null, targetSizeOverride: null, targetSizePresetOverride: null, resultBlob: null, outputName: null, targetSizeResult: null, status: "pending", processingError: null }
                            : entry))}
                        >
                          {t("compressImage.resetGlobalSettings")}
                        </button>
                      </div>
                    </details>
                  </article>
                );
              })}
            </div>

            <div className="ci-batch-progress" role="status" aria-live="polite">
              <div>
                <strong>
                  {t("compressImage.imagesProcessedSummary", {
                    processed: items.filter((item) => item.status === "completed" || item.status === "failed").length,
                    total: items.length,
                  })}
                </strong>
                <span>
                  {t("compressImage.completedFailedSummary", {
                    completed: items.filter((item) => item.status === "completed").length,
                    failed: items.filter((item) => item.status === "failed").length,
                  })}
                </span>
              </div>
              <progress value={items.filter((item) => item.status === "completed" || item.status === "failed").length} max={items.length} />
            </div>
          </section>

          <aside className="ci-settings-panel" aria-label={t("compressImage.compressionSettings")}>
            <div className="ci-settings-header">
              <h3>{t("compressImage.compressionSettings")}</h3>
              <p>{t("compressImage.settingsApplyToAll")}</p>
            </div>

            <section className="ci-settings-section">
              <h4>{t("compressImage.compressionQuality")}</h4>
              <div className="ci-preset-options">
                {[
                  { value: 55, title: t("compressImage.smallerFile"), subtitle: "55% quality" },
                  { value: 75, title: t("compressImage.balanced"), subtitle: `75% · ${t("compressImage.recommended")}` },
                  { value: 90, title: t("compressImage.bestQuality"), subtitle: "90% quality" },
                ].map((preset) => (
                  <button key={preset.value} type="button" className={`ci-preset-button ${globalQuality === preset.value ? "is-active" : ""}`} aria-pressed={globalQuality === preset.value} disabled={isProcessing}
                    onClick={() => {
                      setGlobalQuality(preset.value);
                      setItems((current) => current.map((item) => ({ ...item, qualityOverride: null, resultBlob: null, outputName: null, targetSizeResult: null, status: "pending", processingError: null })));
                      setMessage(""); setError("");
                    }}
                  >
                    <strong>{preset.title}</strong><span>{preset.subtitle}</span>
                  </button>
                ))}
              </div>
              <label className="ci-field">
                <span>{t("compressImage.quality")}: {globalQuality}%</span>
                <input type="range" min="10" max="100" value={globalQuality} disabled={isProcessing}
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    setGlobalQuality(value);
                    setItems((current) => current.map((item) => ({ ...item, qualityOverride: null, resultBlob: null, outputName: null, targetSizeResult: null, status: "pending", processingError: null })));
                  }}
                />
              </label>
            </section>

            <section className="ci-settings-section">
              <h4>{t("compressImage.outputFormat")}</h4>
              <label className="ci-field">
                <span>{t("compressImage.convertImagesTo")}</span>
                <select value={globalFormat} disabled={isProcessing}
                  onChange={(event) => {
                    setGlobalFormat(event.target.value as OutputFormat);
                    setItems((current) => current.map((item) => ({ ...item, formatOverride: null, resultBlob: null, outputName: null, targetSizeResult: null, status: "pending", processingError: null })));
                  }}
                >
                  <option value="auto">{t("compressImage.autoWebp")}</option>
                  <option value="original">{t("compressImage.originalFormat")}</option>
                  <option value="webp">WebP</option>
                  <option value="jpeg">JPEG</option>
                  <option value="png">PNG</option>
                </select>
                <small>{t("compressImage.autoFormatHelp")}</small>
              </label>
            </section>

            <section className="ci-settings-section">
              <h4>{t("compressImage.resizeDimensions")}</h4>
              <label className="ci-check-row">
                <input type="checkbox" checked={globalResize.enabled} disabled={isProcessing}
                  onChange={(event) => {
                    setGlobalResize((current) => ({ ...current, enabled: event.target.checked }));
                    setItems((current) => current.map((item) => ({ ...item, resizeOverride: null, resultBlob: null, outputName: null, targetSizeResult: null, status: "pending", processingError: null })));
                  }}
                />
                <span>{t("compressImage.enableResizing")}</span>
              </label>
              <div className="ci-inline-fields">
                <label className="ci-field">
                  <span>{t("compressImage.maxWidth")}</span>
                  <input type="number" min="1" max="20000" value={globalResize.width ?? ""} disabled={isProcessing || !globalResize.enabled}
                    onChange={(event) => {
                      const value = event.target.value ? Math.max(1, Number(event.target.value)) : null;
                      setGlobalResize((current) => ({ ...current, width: value }));
                      setItems((current) => current.map((item) => ({ ...item, resizeOverride: null, resultBlob: null, outputName: null, targetSizeResult: null, status: "pending", processingError: null })));
                    }}
                  />
                </label>
                <label className="ci-field">
                  <span>{t("compressImage.maxHeight")}</span>
                  <input type="number" min="1" max="20000" value={globalResize.height ?? ""} disabled={isProcessing || !globalResize.enabled}
                    onChange={(event) => {
                      const value = event.target.value ? Math.max(1, Number(event.target.value)) : null;
                      setGlobalResize((current) => ({ ...current, height: value }));
                      setItems((current) => current.map((item) => ({ ...item, resizeOverride: null, resultBlob: null, outputName: null, targetSizeResult: null, status: "pending", processingError: null })));
                    }}
                  />
                </label>
              </div>
              <small>{t("compressImage.aspectRatioNotice")}</small>
            </section>

            <section className="ci-settings-section">
              <h4>{t("compressImage.targetFileSize")}</h4>
              <label className="ci-check-row">
                <input type="checkbox" checked={globalTargetSize.enabled} disabled={isProcessing}
                  onChange={(event) => {
                    setGlobalTargetSize((current) => ({ ...current, enabled: event.target.checked }));
                    setItems((current) => current.map((item) => ({ ...item, targetSizeOverride: null, resultBlob: null, outputName: null, targetSizeResult: null, status: "pending", processingError: null })));
                  }}
                />
                <span>{t("compressImage.enableTargetSize")}</span>
              </label>
              <label className="ci-field">
                <span>{t("compressImage.maximumSizeKb")}</span>
                <input type="number" min="1" max="1000000" value={Math.max(1, Math.round(globalTargetSize.targetBytes / 1024))} disabled={isProcessing || !globalTargetSize.enabled}
                  onChange={(event) => {
                    const value = Math.max(1, Number(event.target.value) || 1) * 1024;
                    setGlobalTargetSize((current) => ({ ...current, targetBytes: value }));
                    setItems((current) => current.map((item) => ({ ...item, targetSizeOverride: null, resultBlob: null, outputName: null, targetSizeResult: null, status: "pending", processingError: null })));
                  }}
                />
              </label>
              <label className="ci-check-row">
                <input type="checkbox" checked={globalTargetSize.allowAdditionalResize} disabled={isProcessing || !globalTargetSize.enabled}
                  onChange={(event) => {
                    setGlobalTargetSize((current) => ({ ...current, allowAdditionalResize: event.target.checked }));
                    setItems((current) => current.map((item) => ({ ...item, targetSizeOverride: null, resultBlob: null, outputName: null, targetSizeResult: null, status: "pending", processingError: null })));
                  }}
                />
                <span>{t("compressImage.allowAdditionalResize")}</span>
              </label>
              <small>{t("compressImage.compressorAdjustsQuality")}</small>
            </section>

            <button type="button" className="ci-primary-button" disabled={items.length === 0 || isProcessing} onClick={handleCompressAll}>
              {isProcessing ? t("compressImage.compressingAll") : t("compressImage.compressAllImages")}
            </button>
            {error && <p className="ci-message ci-error" role="alert">{error}</p>}
            {message && <p className="ci-message ci-success" role="status">{message}</p>}
          </aside>
        </div>
      )}
    </section>

    {/* אזור כלים נוספים אוטומטי בתחתית העמוד */}
    {toolContent && (
  <div className="tool-explanatory-illustration">
    <img
      src="/images/explanatory-illustration/compress-image-illustration.png"
      alt="Illustration showing an image being compressed to a smaller file size"
      loading="lazy"
    />
  </div>
)}
<ToolExplanation content={toolContent} />
    <RelatedToolsSection items={relatedTools} />
  </main>
);
}
