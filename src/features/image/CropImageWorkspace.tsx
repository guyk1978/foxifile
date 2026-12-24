
"use client";

import { useEffect, useRef, useState } from "react";
import JSZip from "jszip";
import { getImageSourceBlob } from "./imageFileDecoder";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import { getRelatedTools } from "@/config/tools";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import useLocalization from "@/features/localization/useLocalization";
import ReactCrop, {
  centerCrop,
  makeAspectCrop,
  type PercentCrop,
} from "react-image-crop";

type AspectPreset =
  | "free"
  | "square"
  | "portrait"
  | "landscape"
  | "classic"
  | "story"
  | "custom";

type OutputFormat = "png" | "jpeg" | "webp";

type CropImageEntry = {
  id: number;
  file: File;
  sourceBlob: Blob;
  previewUrl: string;
  sourceCanvas: HTMLCanvasElement;
  sourceWidth: number;
  sourceHeight: number;
  crop: PercentCrop;
  preset: AspectPreset;
  customRatio: string;
  outputWidth: string;
  outputHeight: string;
  zoom: number;
  rotation: number;
  flipHorizontal: boolean;
  flipVertical: boolean;
};

type CropImageMessages = {
  imageTooLarge: string;
  browserProcessFailed: string;
  formatExportUnsupported: string;
};

const MAX_OUTPUT_PIXELS = 100_000_000;

function canvasToBlob(
  canvas: HTMLCanvasElement,
  format: OutputFormat,
  quality: number,
  errorMessage: string,
): Promise<Blob> {
  const mime = `image/${format}`;

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob || blob.type !== mime) {
          reject(new Error(errorMessage));
          return;
        }
        resolve(blob);
      },
      mime,
      format === "png" ? undefined : quality / 100,
    );
  });
}

function getAspectRatio(
  preset: AspectPreset,
  customRatio: string,
): number | undefined {
  switch (preset) {
    case "square":
      return 1;
    case "portrait":
      return 4 / 5;
    case "landscape":
      return 16 / 9;
    case "classic":
      return 4 / 3;
    case "story":
      return 9 / 16;
    case "custom": {
      const ratio = Number(customRatio);
      return Number.isFinite(ratio) && ratio > 0 && ratio <= 20
        ? ratio
        : undefined;
    }
    default:
      return undefined;
  }
}

function createCrop(
  width: number,
  height: number,
  aspect?: number,
): PercentCrop {
  if (!aspect) {
    return { unit: "%", x: 5, y: 5, width: 90, height: 90 };
  }

  return centerCrop(
    makeAspectCrop({ unit: "%", width: 90 }, aspect, width, height),
    width,
    height,
  );
}

function formatNumber(value: number): string {
  return Math.max(1, Math.round(value)).toLocaleString();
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

function safeBaseName(filename: string): string {
  const base = filename
    .replace(/\.[^.]+$/, "")
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "_")
    .trim();

  return base || "image";
}

async function createTransformedSource(
  sourceBlob: Blob,
  nextRotation: number,
  flipX: boolean,
  flipY: boolean,
  messages: CropImageMessages,
): Promise<{
  canvas: HTMLCanvasElement;
  previewUrl: string;
  width: number;
  height: number;
}> {
  const bitmap = await createImageBitmap(sourceBlob);

  try {
    const sideways = nextRotation % 180 !== 0;
    const width = sideways ? bitmap.height : bitmap.width;
    const height = sideways ? bitmap.width : bitmap.height;

    if (!width || !height || width * height > MAX_OUTPUT_PIXELS) {
      throw new Error(messages.imageTooLarge);
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d");

    if (!context) {
      canvas.width = 0;
      canvas.height = 0;
      throw new Error(messages.browserProcessFailed);
    }

    context.translate(width / 2, height / 2);
    context.rotate((nextRotation * Math.PI) / 180);
    context.scale(flipX ? -1 : 1, flipY ? -1 : 1);
    context.drawImage(bitmap, -bitmap.width / 2, -bitmap.height / 2);

    const blob = await canvasToBlob(
      canvas,
      "png",
      100,
      messages.formatExportUnsupported.replace("{format}", "PNG"),
    );

    return {
      canvas,
      previewUrl: URL.createObjectURL(blob),
      width,
      height,
    };
  } finally {
    bitmap.close();
  }
}

export default function CropImageWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "crop-image");

  const cropImageMessages: CropImageMessages = {
    imageTooLarge: t("cropImage.imageTooLarge"),
    browserProcessFailed: t("cropImage.browserProcessFailed"),
    formatExportUnsupported: t("cropImage.formatExportUnsupported"),
  };

  const { setHasFiles, setOpenFilePicker, header } = useToolFileState();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const initialInputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(1);
  const previewUrlsRef = useRef<Set<string>>(new Set());

  const relatedTools = getRelatedTools("crop-image", "image", 12) ?? [];

  const [images, setImages] = useState<CropImageEntry[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const [format, setFormat] = useState<OutputFormat>("png");
  const [quality, setQuality] = useState(90);
  const [background, setBackground] = useState("#ffffff");

  const [isLoading, setIsLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const selectedImage =
    images.find((entry) => entry.id === selectedId) ?? null;

  const aspect = selectedImage
    ? getAspectRatio(selectedImage.preset, selectedImage.customRatio)
    : undefined;

  const hasImage = Boolean(selectedImage);

  const cropPixelWidth = selectedImage
    ? Math.round(
        (selectedImage.sourceWidth * selectedImage.crop.width) / 100,
      )
    : 0;

  const cropPixelHeight = selectedImage
    ? Math.round(
        (selectedImage.sourceHeight * selectedImage.crop.height) / 100,
      )
    : 0;

  const isBusy = isLoading || isExporting;

  useEffect(() => {
    setHasFiles(images.length > 0);
  }, [images.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => {
      if (!isBusy) fileInputRef.current?.click();
    });

    return () => setOpenFilePicker(null);
  }, [isBusy, setOpenFilePicker]);

  useEffect(() => {
    return () => {
      previewUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      previewUrlsRef.current.clear();

      images.forEach((entry) => {
        entry.sourceCanvas.width = 0;
        entry.sourceCanvas.height = 0;
      });
    };
  }, []);

  function registerPreviewUrl(url: string) {
    previewUrlsRef.current.add(url);
    return url;
  }

  function revokePreviewUrl(url: string) {
    if (!url) return;

    if (previewUrlsRef.current.has(url)) {
      URL.revokeObjectURL(url);
      previewUrlsRef.current.delete(url);
    }
  }

  function updateSelectedImage(
    updater: (entry: CropImageEntry) => CropImageEntry,
  ) {
    if (selectedId === null) return;

    setImages((current) =>
      current.map((entry) =>
        entry.id === selectedId ? updater(entry) : entry,
      ),
    );

    setError("");
    setMessage("");
  }

  async function addFiles(selectedFiles: File[]) {
    if (isBusy || selectedFiles.length === 0) return;

    setIsLoading(true);
    setError("");
    setMessage("");

    const added: CropImageEntry[] = [];
    const failures: string[] = [];

    try {
      for (const selected of selectedFiles) {
        let transformed:
          | Awaited<ReturnType<typeof createTransformedSource>>
          | null = null;

        try {
          if (
            !selected.type.startsWith("image/") &&
            !/\.(heic|heif)$/i.test(selected.name)
          ) {
            throw new Error(t("cropImage.unsupportedFormat"));
          }

          const sourceBlob = await getImageSourceBlob(selected);
          const bitmap = await createImageBitmap(sourceBlob);

          try {
            if (!bitmap.width || !bitmap.height) {
              throw new Error(t("cropImage.imageInvalidDimensions"));
            }

            if (bitmap.width * bitmap.height > MAX_OUTPUT_PIXELS) {
              throw new Error(t("cropImage.imageExceedsLimit"));
            }
          } finally {
            bitmap.close();
          }

          transformed = await createTransformedSource(
            sourceBlob,
            0,
            false,
            false,
            cropImageMessages,
          );

          registerPreviewUrl(transformed.previewUrl);

          const crop = createCrop(
            transformed.width,
            transformed.height,
          );

          added.push({
            id: nextIdRef.current++,
            file: selected,
            sourceBlob,
            previewUrl: transformed.previewUrl,
            sourceCanvas: transformed.canvas,
            sourceWidth: transformed.width,
            sourceHeight: transformed.height,
            crop,
            preset: "free",
            customRatio: "1",
            outputWidth: String(
              Math.round((transformed.width * crop.width) / 100),
            ),
            outputHeight: String(
              Math.round((transformed.height * crop.height) / 100),
            ),
            zoom: 100,
            rotation: 0,
            flipHorizontal: false,
            flipVertical: false,
          });

          transformed = null;
        } catch (caught) {
          if (transformed) {
            transformed.canvas.width = 0;
            transformed.canvas.height = 0;
            URL.revokeObjectURL(transformed.previewUrl);
          }

          failures.push(
            `${selected.name}: ${
              caught instanceof Error
                ? caught.message
                : t("cropImage.browserOpenFailed")
            }`,
          );
        }
      }

      if (added.length > 0) {
        setImages((current) => [...current, ...added]);
        setSelectedId((current) => current ?? added[0].id);
      }

      if (failures.length > 0) {
        const summary = failures.slice(0, 3).join(" ");

        setError(
          added.length > 0
            ? t("cropImage.addedWithFailures")
                .replace("{count}", String(added.length))
                .replace("{details}", summary)
            : t("cropImage.noneAdded").replace("{details}", summary),
        );
      } else if (added.length > 0) {
        setMessage(
          t("cropImage.addedSuccessfully").replace(
            "{count}",
            String(added.length),
          ),
        );
      }
    } finally {
      setIsLoading(false);
    }
  }

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const selectedFiles = Array.from(event.target.files ?? []);
    event.target.value = "";
    void addFiles(selectedFiles);
  }

  function selectPreset(nextPreset: AspectPreset) {
    if (!selectedImage) return;

    const nextCrop = createCrop(
      selectedImage.sourceWidth,
      selectedImage.sourceHeight,
      getAspectRatio(nextPreset, selectedImage.customRatio),
    );

    updateSelectedImage((entry) => ({
      ...entry,
      preset: nextPreset,
      crop: nextCrop,
      outputWidth: String(
        Math.round((entry.sourceWidth * nextCrop.width) / 100),
      ),
      outputHeight: String(
        Math.round((entry.sourceHeight * nextCrop.height) / 100),
      ),
    }));
  }

  function applyCustomRatio() {
    if (!selectedImage) return;

    const ratio = Number(selectedImage.customRatio);

    if (!Number.isFinite(ratio) || ratio <= 0 || ratio > 20) {
      setError(t("cropImage.invalidCustomRatio"));
      return;
    }

    const nextCrop = createCrop(
      selectedImage.sourceWidth,
      selectedImage.sourceHeight,
      ratio,
    );

    updateSelectedImage((entry) => ({
      ...entry,
      preset: "custom",
      crop: nextCrop,
      outputWidth: String(
        Math.round((entry.sourceWidth * nextCrop.width) / 100),
      ),
      outputHeight: String(
        Math.round((entry.sourceHeight * nextCrop.height) / 100),
      ),
    }));
  }

  function updateCrop(nextCrop: PercentCrop) {
    updateSelectedImage((entry) => ({
      ...entry,
      crop: nextCrop,
      outputWidth: String(
        Math.max(
          1,
          Math.round((entry.sourceWidth * nextCrop.width) / 100),
        ),
      ),
      outputHeight: String(
        Math.max(
          1,
          Math.round((entry.sourceHeight * nextCrop.height) / 100),
        ),
      ),
    }));
  }

  async function applyTransform(
    nextRotation: number,
    nextFlipHorizontal: boolean,
    nextFlipVertical: boolean,
  ) {
    if (!selectedImage || isBusy) return;

    const target = selectedImage;
    const normalizedRotation = (nextRotation + 360) % 360;

    setIsLoading(true);
    setError("");
    setMessage("");

    try {
      const transformed = await createTransformedSource(
        target.sourceBlob,
        normalizedRotation,
        nextFlipHorizontal,
        nextFlipVertical,
        cropImageMessages,
      );

      registerPreviewUrl(transformed.previewUrl);

      const nextCrop = createCrop(
        transformed.width,
        transformed.height,
        getAspectRatio(target.preset, target.customRatio),
      );

      setImages((current) =>
        current.map((entry) => {
          if (entry.id !== target.id) return entry;

          revokePreviewUrl(entry.previewUrl);
          entry.sourceCanvas.width = 0;
          entry.sourceCanvas.height = 0;

          return {
            ...entry,
            previewUrl: transformed.previewUrl,
            sourceCanvas: transformed.canvas,
            sourceWidth: transformed.width,
            sourceHeight: transformed.height,
            crop: nextCrop,
            outputWidth: String(
              Math.round((transformed.width * nextCrop.width) / 100),
            ),
            outputHeight: String(
              Math.round((transformed.height * nextCrop.height) / 100),
            ),
            rotation: normalizedRotation,
            flipHorizontal: nextFlipHorizontal,
            flipVertical: nextFlipVertical,
          };
        }),
      );
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("cropImage.transformFailed"),
      );
    } finally {
      setIsLoading(false);
    }
  }

  function rotateLeft() {
    if (!selectedImage) return;

    void applyTransform(
      selectedImage.rotation - 90,
      selectedImage.flipHorizontal,
      selectedImage.flipVertical,
    );
  }

  function rotateRight() {
    if (!selectedImage) return;

    void applyTransform(
      selectedImage.rotation + 90,
      selectedImage.flipHorizontal,
      selectedImage.flipVertical,
    );
  }

  function toggleHorizontalFlip() {
    if (!selectedImage) return;

    void applyTransform(
      selectedImage.rotation,
      !selectedImage.flipHorizontal,
      selectedImage.flipVertical,
    );
  }

  function toggleVerticalFlip() {
    if (!selectedImage) return;

    void applyTransform(
      selectedImage.rotation,
      selectedImage.flipHorizontal,
      !selectedImage.flipVertical,
    );
  }

  function resetCrop() {
    if (!selectedImage) return;

    const nextCrop = createCrop(
      selectedImage.sourceWidth,
      selectedImage.sourceHeight,
      getAspectRatio(selectedImage.preset, selectedImage.customRatio),
    );

    updateSelectedImage((entry) => ({
      ...entry,
      crop: nextCrop,
      outputWidth: String(
        Math.round((entry.sourceWidth * nextCrop.width) / 100),
      ),
      outputHeight: String(
        Math.round((entry.sourceHeight * nextCrop.height) / 100),
      ),
      zoom: 100,
    }));
  }

  async function resetAll() {
    if (!selectedImage || isBusy) return;

    const target = selectedImage;

    setIsLoading(true);
    setError("");
    setMessage("");

    try {
      const transformed = await createTransformedSource(
        target.sourceBlob,
        0,
        false,
        false,
        cropImageMessages,
      );

      registerPreviewUrl(transformed.previewUrl);

      const nextCrop = createCrop(
        transformed.width,
        transformed.height,
      );

      setImages((current) =>
        current.map((entry) => {
          if (entry.id !== target.id) return entry;

          revokePreviewUrl(entry.previewUrl);
          entry.sourceCanvas.width = 0;
          entry.sourceCanvas.height = 0;

          return {
            ...entry,
            previewUrl: transformed.previewUrl,
            sourceCanvas: transformed.canvas,
            sourceWidth: transformed.width,
            sourceHeight: transformed.height,
            crop: nextCrop,
            preset: "free",
            customRatio: "1",
            outputWidth: String(
              Math.round((transformed.width * nextCrop.width) / 100),
            ),
            outputHeight: String(
              Math.round((transformed.height * nextCrop.height) / 100),
            ),
            zoom: 100,
            rotation: 0,
            flipHorizontal: false,
            flipVertical: false,
          };
        }),
      );
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("cropImage.resetFailed"),
      );
    } finally {
      setIsLoading(false);
    }
  }

  function removeImage(id: number) {
    if (isBusy) return;

    const removed = images.find((entry) => entry.id === id);
    if (!removed) return;

    revokePreviewUrl(removed.previewUrl);
    removed.sourceCanvas.width = 0;
    removed.sourceCanvas.height = 0;

    const remaining = images.filter((entry) => entry.id !== id);
    setImages(remaining);

    if (selectedId === id) {
      setSelectedId(remaining[0]?.id ?? null);
    }

    setError("");
    setMessage(
      remaining.length === 0 ? t("cropImage.allRemoved") : "",
    );
  }

  async function handleExport(selectedOnly = false) {
    if (images.length === 0 || isBusy) return;

    const targets = selectedOnly
      ? selectedImage
        ? [selectedImage]
        : []
      : [...images];

    const extension = format === "jpeg" ? "jpg" : format;
    const usedNames = new Set<string>();
    const outputFiles: { name: string; blob: Blob }[] = [];

    setIsExporting(true);
    setError("");
    setMessage("");

    try {
      for (const entry of targets) {
        const targetWidth = Number(entry.outputWidth);
        const targetHeight = Number(entry.outputHeight);

        if (
          !Number.isInteger(targetWidth) ||
          !Number.isInteger(targetHeight) ||
          targetWidth < 1 ||
          targetHeight < 1 ||
          targetWidth > 32767 ||
          targetHeight > 32767 ||
          targetWidth * targetHeight > MAX_OUTPUT_PIXELS
        ) {
          throw new Error(
            t("cropImage.invalidOutputDimensions").replace(
              "{filename}",
              entry.file.name,
            ),
          );
        }

        const source = entry.sourceCanvas;

        const sx = Math.max(
          0,
          Math.floor((source.width * entry.crop.x) / 100),
        );

        const sy = Math.max(
          0,
          Math.floor((source.height * entry.crop.y) / 100),
        );

        const sw = Math.min(
          source.width - sx,
          Math.max(
            1,
            Math.round((source.width * entry.crop.width) / 100),
          ),
        );

        const sh = Math.min(
          source.height - sy,
          Math.max(
            1,
            Math.round((source.height * entry.crop.height) / 100),
          ),
        );

        if (!sw || !sh) {
          throw new Error(
            t("cropImage.invalidCropArea").replace(
              "{filename}",
              entry.file.name,
            ),
          );
        }

        const output = document.createElement("canvas");
        output.width = targetWidth;
        output.height = targetHeight;

        try {
          const context = output.getContext("2d");

          if (!context) {
            throw new Error(
              t("cropImage.outputCreateFailed").replace(
                "{filename}",
                entry.file.name,
              ),
            );
          }

          if (format === "jpeg") {
            context.fillStyle = background;
            context.fillRect(
              0,
              0,
              targetWidth,
              targetHeight,
            );
          }

          context.drawImage(
            source,
            sx,
            sy,
            sw,
            sh,
            0,
            0,
            targetWidth,
            targetHeight,
          );

          const blob = await canvasToBlob(
            output,
            format,
            quality,
            t("cropImage.formatExportUnsupported").replace(
              "{format}",
              format.toUpperCase(),
            ),
          );

          const baseName = `${safeBaseName(entry.file.name)}-cropped`;
          let filename = `${baseName}.${extension}`;
          let suffix = 2;

          while (usedNames.has(filename.toLowerCase())) {
            filename = `${baseName}-${suffix}.${extension}`;
            suffix += 1;
          }

          usedNames.add(filename.toLowerCase());
          outputFiles.push({ name: filename, blob });
        } finally {
          output.width = 0;
          output.height = 0;
        }
      }

      if (outputFiles.length === 1) {
        downloadBlob(outputFiles[0].blob, outputFiles[0].name);

        setMessage(
          `${formatNumber(Number(targets[0].outputWidth))} ֳ— ${formatNumber(Number(targets[0].outputHeight))} px ֲ· ${extension.toUpperCase()} ֲ· ${(outputFiles[0].blob.size / 1024).toFixed(1)} KB`,
        );
      } else {
        const zip = new JSZip();

        outputFiles.forEach((item) =>
          zip.file(item.name, item.blob),
        );

        const zipBlob = await zip.generateAsync({
          type: "blob",
          compression: "DEFLATE",
          compressionOptions: { level: 5 },
        });

        downloadBlob(zipBlob, "cropped-images.zip");

        setMessage(
          t("cropImage.zipExported").replace(
            "{count}",
            String(outputFiles.length),
          ),
        );
      }
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("cropImage.exportFailed"),
      );
    } finally {
      setIsExporting(false);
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
        className="tool-workspace crop-image-workspace"
        aria-label={t("cropImage.workspaceLabel")}
        style={{
          width: "100%",
          maxWidth: "100%",
          margin: "0 auto",
          padding: "1.5rem 1rem",
          boxSizing: "border-box",
        }}
      >
        {images.length === 0 && (
          <div className="circle-crop-empty-state">
            <div className="tool-page-header">{header}</div>

            <GlobalToolUploadArea
              inputRef={initialInputRef}
              onChange={handleFileChange}
              onFilesDrop={(files) =>
                void addFiles(Array.from(files))
              }
              disabled={isBusy}
              accept="image/*,.heic,.heif"
              multiple
              emptyState
              instructionText={t("cropImage.uploadInstruction")}
              triggerLabel={t("cropImage.uploadTrigger")}
              helperText={t("upload.privacy")}
              showTrigger
              wrapperClassName="compress-image-upload-area clean-upload-area circle-crop-empty-upload ff-global-upload-frame"
            />
          </div>
        )}

        {images.length > 0 && (
          <div
            style={{
              marginTop: "20px",
              color: "var(--text-primary, inherit)",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            {t("cropImage.uploadedCount").replace(
              "{count}",
              String(images.length),
            )}
          </div>
        )}

        {images.length > 0 && (
          <div
            aria-label={t("cropImage.selectedImages")}
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              marginTop: "14px",
              padding: "12px",
              border:
                "1px solid var(--border-color, rgba(128,128,128,0.2))",
              borderRadius: "10px",
            }}
          >
            {images.map((entry, index) => (
              <div
                key={entry.id}
                style={{
                  width: "104px",
                  border:
                    selectedId === entry.id
                      ? "2px solid #2563eb"
                      : "1px solid var(--border-color, rgba(128,128,128,0.25))",
                  borderRadius: "8px",
                  padding: "5px",
                  background: "var(--card-bg, transparent)",
                  boxSizing: "border-box",
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(entry.id);
                    setError("");
                    setMessage("");
                  }}
                  disabled={isBusy}
                  aria-pressed={selectedId === entry.id}
                  title={t("cropImage.editImage").replace(
                    "{filename}",
                    entry.file.name,
                  )}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                    width: "100%",
                    padding: 0,
                    border: 0,
                    background: "transparent",
                    color: "var(--text-primary, inherit)",
                    cursor: "pointer",
                  }}
                >
                  <img
                    src={entry.previewUrl}
                    alt=""
                    style={{
                      width: "100%",
                      height: "68px",
                      objectFit: "contain",
                      borderRadius: "4px",
                    }}
                  />

                  <span
                    style={{
                      fontSize: "11px",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                      textOverflow: "ellipsis",
                      width: "100%",
                      textAlign: "center",
                    }}
                  >
                    {index + 1}. {entry.file.name}
                  </span>

                  {selectedId === entry.id && (
                    <span
                      style={{
                        fontSize: "10px",
                        color: "#2563eb",
                        fontWeight: 700,
                      }}
                    >
                      {t("cropImage.editing")}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => removeImage(entry.id)}
                  disabled={isBusy}
                  aria-label={t("cropImage.removeImage").replace(
                    "{filename}",
                    entry.file.name,
                  )}
                  style={{
                    width: "100%",
                    marginTop: "5px",
                    padding: "4px",
                    borderRadius: "5px",
                    border:
                      "1px solid var(--border-color, rgba(128,128,128,0.25))",
                    background: "transparent",
                    color: "var(--text-primary, inherit)",
                    cursor: "pointer",
                    fontSize: "11px",
                  }}
                >
                  {t("cropImage.remove")}
                </button>
              </div>
            ))}
          </div>
        )}

        {isLoading && (
          <p
            className="crop-image-status"
            role="status"
            style={{
              color: "var(--text-primary, inherit)",
              textAlign: "center",
              margin: "16px 0",
            }}
          >
            {t("cropImage.preparing")}
          </p>
        )}

        {selectedImage && (
          <div
            className="crop-image-layout"
            style={{
              display: "grid",
              gap: "24px",
              marginTop: "24px",
              alignItems: "stretch",
              width: "100%",
              maxWidth: "100%",
              boxSizing: "border-box",
              minWidth: 0,
            }}
          >
            <div
              className="crop-image-controls"
              style={{
                border:
                  "1px solid var(--border-color, rgba(128,128,128,0.2))",
                borderRadius: "12px",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "20px",
                background: "var(--card-bg, inherit)",
                minWidth: 0,
                height: "100%",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: "16px",
                      fontWeight: 600,
                      marginBottom: "8px",
                      color: "var(--text-primary, inherit)",
                    }}
                  >
                    {t("cropImage.transformations")}
                  </h3>

                  <div
                    className="crop-image-toolbar-group"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "8px",
                    }}
                  >
                    <button
                      type="button"
                      onClick={rotateLeft}
                      disabled={isBusy}
                      aria-label={t("cropImage.rotateLeft")}
                      style={{
                        padding: "8px",
                        borderRadius: "6px",
                        background:
                          "var(--button-bg, rgba(125,125,125,0.1))",
                        border:
                          "1px solid var(--border-color, rgba(125,125,125,0.2))",
                        color: "var(--text-primary, inherit)",
                        cursor: "pointer",
                        fontSize: "13px",
                      }}
                    >
                      ג†¶ {t("cropImage.rotateLeft")}
                    </button>

                    <button
                      type="button"
                      onClick={rotateRight}
                      disabled={isBusy}
                      aria-label={t("cropImage.rotateRight")}
                      style={{
                        padding: "8px",
                        borderRadius: "6px",
                        background:
                          "var(--button-bg, rgba(125,125,125,0.1))",
                        border:
                          "1px solid var(--border-color, rgba(125,125,125,0.2))",
                        color: "var(--text-primary, inherit)",
                        cursor: "pointer",
                        fontSize: "13px",
                      }}
                    >
                      ג†· {t("cropImage.rotateRight")}
                    </button>

                    <button
                      type="button"
                      onClick={toggleHorizontalFlip}
                      disabled={isBusy}
                      aria-pressed={selectedImage.flipHorizontal}
                      style={{
                        padding: "8px",
                        borderRadius: "6px",
                        background:
                          "var(--button-bg, rgba(125,125,125,0.1))",
                        border:
                          "1px solid var(--border-color, rgba(125,125,125,0.2))",
                        color: "var(--text-primary, inherit)",
                        cursor: "pointer",
                        fontSize: "13px",
                      }}
                    >
                      {t("cropImage.flipHorizontal")}
                    </button>

                    <button
                      type="button"
                      onClick={toggleVerticalFlip}
                      disabled={isBusy}
                      aria-pressed={selectedImage.flipVertical}
                      style={{
                        padding: "8px",
                        borderRadius: "6px",
                        background:
                          "var(--button-bg, rgba(125,125,125,0.1))",
                        border:
                          "1px solid var(--border-color, rgba(125,125,125,0.2))",
                        color: "var(--text-primary, inherit)",
                        cursor: "pointer",
                        fontSize: "13px",
                      }}
                    >
                      {t("cropImage.flipVertical")}
                    </button>
                  </div>
                </div>

                <div
                  className="crop-image-zoom"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "12px",
                      opacity: 0.8,
                      color: "var(--text-primary, inherit)",
                    }}
                  >
                    <label htmlFor="crop-image-zoom">
                      {t("cropImage.zoom")}
                    </label>
                    <output>{selectedImage.zoom}%</output>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      alignItems: "center",
                    }}
                  >
                    <input
                      id="crop-image-zoom"
                      type="range"
                      min="50"
                      max="200"
                      step="5"
                      value={selectedImage.zoom}
                      onChange={(event) =>
                        updateSelectedImage((entry) => ({
                          ...entry,
                          zoom: Number(event.target.value),
                        }))
                      }
                      disabled={isBusy}
                      style={{ flex: 1, accentColor: "#2563eb" }}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        updateSelectedImage((entry) => ({
                          ...entry,
                          zoom: 100,
                        }))
                      }
                      disabled={isBusy}
                      style={{
                        padding: "6px 12px",
                        borderRadius: "6px",
                        background: "transparent",
                        border:
                          "1px solid var(--border-color, rgba(125,125,125,0.3))",
                        color: "var(--text-primary, inherit)",
                        cursor: "pointer",
                        fontSize: "12px",
                      }}
                    >
                      {t("cropImage.fit")}
                    </button>
                  </div>
                </div>

                <div
                  className="crop-image-presets"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    borderTop:
                      "1px solid var(--border-color, rgba(128,128,128,0.2))",
                    paddingTop: "14px",
                  }}
                >
                  <span
                    className="crop-image-control-title"
                    style={{
                      fontSize: "12px",
                      opacity: 0.8,
                      color: "var(--text-primary, inherit)",
                      fontWeight: 600,
                    }}
                  >
                    {t("cropImage.aspectRatio")}
                  </span>

                  <div
                    className="crop-image-preset-buttons"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, 1fr)",
                      gap: "6px",
                    }}
                  >
                    {(
                      [
                        ["free", t("cropImage.free")],
                        ["square", "1:1"],
                        ["portrait", "4:5"],
                        ["landscape", "16:9"],
                        ["classic", "4:3"],
                        ["story", "9:16"],
                      ] as const
                    ).map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        className={
                          selectedImage.preset === value
                            ? "is-active"
                            : ""
                        }
                        onClick={() => selectPreset(value)}
                        disabled={isBusy}
                        aria-pressed={selectedImage.preset === value}
                        style={{
                          padding: "6px",
                          borderRadius: "6px",
                          border:
                            selectedImage.preset === value
                              ? "1px solid #2563eb"
                              : "1px solid transparent",
                          background:
                            selectedImage.preset === value
                              ? "rgba(37, 99, 235, 0.14)"
                              : "var(--button-bg, rgba(125,125,125,0.1))",
                          color: "var(--text-primary, inherit)",
                          fontSize: "12px",
                          fontWeight: 500,
                          cursor: "pointer",
                        }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  <div
                    className="crop-image-custom-ratio"
                    style={{
                      display: "flex",
                      gap: "6px",
                      marginTop: "4px",
                    }}
                  >
                    <input
                      type="number"
                      placeholder={t("cropImage.customRatioPlaceholder")}
                      min="0.01"
                      max="20"
                      step="0.01"
                      value={selectedImage.customRatio}
                      onChange={(event) =>
                        updateSelectedImage((entry) => ({
                          ...entry,
                          customRatio: event.target.value,
                        }))
                      }
                      disabled={isBusy}
                      style={{
                        flex: 1,
                        minWidth: 0,
                        padding: "6px 8px",
                        borderRadius: "6px",
                        border:
                          "1px solid var(--border-color, rgba(125,125,125,0.3))",
                        background: "transparent",
                        color: "inherit",
                        fontSize: "13px",
                        boxSizing: "border-box",
                      }}
                    />

                    <button
                      type="button"
                      onClick={applyCustomRatio}
                      disabled={isBusy}
                      style={{
                        padding: "6px 12px",
                        borderRadius: "6px",
                        background:
                          "var(--button-bg, rgba(125,125,125,0.15))",
                        border:
                          "1px solid var(--border-color, rgba(125,125,125,0.3))",
                        color: "var(--text-primary, inherit)",
                        cursor: "pointer",
                        fontSize: "12px",
                        fontWeight: 500,
                      }}
                    >
                      {t("cropImage.apply")}
                    </button>
                  </div>
                </div>

                <div
                  className="crop-image-output"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    borderTop:
                      "1px solid var(--border-color, rgba(128,128,128,0.2))",
                    paddingTop: "14px",
                    color: "var(--text-primary, inherit)",
                  }}
                >
                  <div className="crop-image-section-heading">
                    <strong
                      style={{ fontSize: "14px", fontWeight: 600 }}
                    >
                      {t("cropImage.outputSettings")}
                    </strong>
                  </div>

                  <div
                    className="crop-image-output-grid"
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
                      {t("cropImage.widthPx")}
                      <input
                        type="number"
                        min="1"
                        max="32767"
                        value={selectedImage.outputWidth}
                        onChange={(event) =>
                          updateSelectedImage((entry) => ({
                            ...entry,
                            outputWidth: event.target.value,
                          }))
                        }
                        disabled={isBusy}
                        style={{
                          border:
                            "1px solid var(--border-color, rgba(128,128,128,0.3))",
                          borderRadius: "6px",
                          padding: "8px",
                          background: "transparent",
                          color: "inherit",
                          fontSize: "14px",
                          minWidth: 0,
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
                      {t("cropImage.heightPx")}
                      <input
                        type="number"
                        min="1"
                        max="32767"
                        value={selectedImage.outputHeight}
                        onChange={(event) =>
                          updateSelectedImage((entry) => ({
                            ...entry,
                            outputHeight: event.target.value,
                          }))
                        }
                        disabled={isBusy}
                        style={{
                          border:
                            "1px solid var(--border-color, rgba(128,128,128,0.3))",
                          borderRadius: "6px",
                          padding: "8px",
                          background: "transparent",
                          color: "inherit",
                          fontSize: "14px",
                          minWidth: 0,
                        }}
                      />
                    </label>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                      fontSize: "12px",
                      opacity: 0.8,
                    }}
                  >
                    <label>{t("cropImage.format")}</label>

                    <select
                      value={format}
                      onChange={(event) =>
                        setFormat(event.target.value as OutputFormat)
                      }
                      disabled={isBusy}
                      style={{
                        border: "1px solid var(--border)",
                        borderRadius: "6px",
                        padding: "8px",
                        background: "var(--surface)",
                        color: "var(--text)",
                        fontSize: "14px",
                        width: "100%",
                        boxSizing: "border-box",
                      }}
                    >
                      <option value="png">PNG</option>
                      <option value="jpeg">JPG</option>
                      <option value="webp">WebP</option>
                    </select>
                  </div>

                  {format !== "png" && (
                    <div
                      className="crop-image-export-options"
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "8px",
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
                        <span>
                          {t("cropImage.quality").replace(
                            "{quality}",
                            String(quality),
                          )}
                        </span>

                        <input
                          type="range"
                          min="10"
                          max="100"
                          step="5"
                          value={quality}
                          onChange={(event) =>
                            setQuality(Number(event.target.value))
                          }
                          disabled={isBusy}
                          style={{
                            accentColor: "#2563eb",
                            width: "100%",
                          }}
                        />
                      </label>

                      {format === "jpeg" && (
                        <label
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            fontSize: "12px",
                            opacity: 0.8,
                          }}
                        >
                          {t("cropImage.backgroundColor")}

                          <input
                            type="color"
                            value={background}
                            onChange={(event) =>
                              setBackground(event.target.value)
                            }
                            disabled={isBusy}
                            style={{
                              border: "none",
                              background: "transparent",
                              cursor: "pointer",
                              width: "32px",
                              height: "24px",
                            }}
                          />
                        </label>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div
                className="crop-image-actions"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  marginTop: "16px",
                  borderTop:
                    "1px solid var(--border-color, rgba(128,128,128,0.2))",
                  paddingTop: "14px",
                }}
              >
                <button
                  type="button"
                  className="crop-image-export"
                  onClick={() => void handleExport(true)}
                  disabled={isBusy || !selectedImage}
                  style={{
                    width: "100%",
                    padding: "12px",
                    borderRadius: "8px",
                    background: "#2563eb",
                    border: "none",
                    color: "#fff",
                    fontWeight: 600,
                    cursor: "pointer",
                    fontSize: "15px",
                  }}
                >
                  {isExporting
                    ? t("cropImage.exporting")
                    : t("cropImage.cropDownloadSelected")}
                </button>

                {images.length > 1 && (
                  <button
                    type="button"
                    className="crop-image-export"
                    onClick={() => void handleExport(false)}
                    disabled={isBusy}
                    style={{
                      width: "100%",
                      padding: "12px",
                      borderRadius: "8px",
                      background: "#2563eb",
                      border: "none",
                      color: "#fff",
                      fontWeight: 600,
                      cursor: "pointer",
                      fontSize: "15px",
                    }}
                  >
                    {isExporting
                      ? t("cropImage.exporting")
                      : t("cropImage.cropDownloadAll").replace(
                          "{count}",
                          String(images.length),
                        )}
                  </button>
                )}

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "8px",
                  }}
                >
                  <button
                    type="button"
                    className="crop-image-reset"
                    onClick={resetCrop}
                    disabled={isBusy}
                    style={{
                      padding: "8px",
                      borderRadius: "6px",
                      background:
                        "var(--button-bg, rgba(125,125,125,0.1))",
                      border:
                        "1px solid var(--border-color, rgba(125,125,125,0.2))",
                      color: "var(--text-primary, inherit)",
                      fontWeight: 500,
                      cursor: "pointer",
                      fontSize: "12px",
                    }}
                  >
                    {t("cropImage.resetCrop")}
                  </button>

                  <button
                    type="button"
                    className="crop-image-reset"
                    onClick={() => void resetAll()}
                    disabled={isBusy}
                    style={{
                      padding: "8px",
                      borderRadius: "6px",
                      background:
                        "var(--button-bg, rgba(125,125,125,0.1))",
                      border:
                        "1px solid var(--border-color, rgba(125,125,125,0.2))",
                      color: "var(--text-primary, inherit)",
                      fontWeight: 500,
                      cursor: "pointer",
                      fontSize: "12px",
                    }}
                  >
                    {t("cropImage.resetAll")}
                  </button>
                </div>

                {error && (
                  <p
                    className="crop-image-message crop-image-error"
                    role="alert"
                    style={{
                      color: "#ef4444",
                      fontSize: "13px",
                      marginTop: "4px",
                    }}
                  >
                    {error}
                  </p>
                )}

                {message && (
                  <p
                    className="crop-image-message crop-image-success"
                    role="status"
                    style={{
                      color: "#10b981",
                      fontSize: "13px",
                      marginTop: "4px",
                    }}
                  >
                    {message}
                  </p>
                )}
              </div>
            </div>

            <div
              className="crop-image-preview"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                minWidth: 0,
                height: "100%",
              }}
            >
              <div
                className="crop-image-editor"
                style={{
                  background: "var(--card-bg, rgba(255,255,255,0.02))",
                  border:
                    "1px solid var(--border-color, rgba(125,125,125,0.2))",
                  borderRadius: "12px",
                  padding: "16px",
                  minWidth: 0,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  boxSizing: "border-box",
                  overflow: "hidden",
                }}
              >
                <div
                  className="crop-image-editor-heading"
                  style={{
                    color: "var(--text-primary, inherit)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "12px",
                  }}
                >
                  <strong
                    style={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {selectedImage.file.name}
                  </strong>

                  <span
                    style={{
                      whiteSpace: "nowrap",
                      fontSize: "13px",
                    }}
                  >
                    {formatNumber(cropPixelWidth)} ֳ—{" "}
                    {formatNumber(cropPixelHeight)} px
                  </span>
                </div>

                <div
                  className="crop-image-stage"
                  style={{
                    width: "100%",
                    flex: 1,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  <div
                    className="crop-image-stage-inner"
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      overflow: "hidden",
                    }}
                  >
                    <ReactCrop
                      crop={selectedImage.crop}
                      aspect={aspect}
                      onChange={(_, percentCrop) =>
                        updateCrop(percentCrop)
                      }
                      keepSelection
                      ruleOfThirds
                      disabled={isBusy}
                    >
                      <img
                        src={selectedImage.previewUrl}
                        alt={t("cropImage.previewAlt").replace(
                          "{filename}",
                          selectedImage.file.name,
                        )}
                        draggable={false}
                        style={{
                          display: "block",
                          maxWidth: "100%",
                          maxHeight: "500px",
                          width: "auto",
                          height: "auto",
                          objectFit: "contain",
                          transform: `scale(${selectedImage.zoom / 100})`,
                          transformOrigin: "center",
                          borderRadius: "8px",
                        }}
                      />
                    </ReactCrop>
                  </div>
                </div>

                <p
                  className="crop-image-hint"
                  style={{
                    color: "var(--text-secondary, inherit)",
                    marginTop: "12px",
                    fontSize: "13px",
                  }}
                >
                  {t("cropImage.dragHint")}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      <GlobalToolUploadArea
        inputRef={fileInputRef}
        onChange={handleFileChange}
        onFilesDrop={(files) =>
          void addFiles(Array.from(files))
        }
        disabled={isBusy}
        accept="image/*,.heic,.heif"
        multiple
        showTrigger={false}
        showHelper={false}
      />

      <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/crop-image-illustration.png"
            alt="Crop an image by selecting the area to keep with a rectangular crop boundary"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}
