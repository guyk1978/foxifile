"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import JSZip from "jszip";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import styles from "./FaviconGeneratorWorkspace.module.css";

type FitMode = "contain" | "cover";

type ImageEntry = {
  id: string;
  file: File;
  image: HTMLImageElement;
};

type GeneratedFile = {
  name: string;
  blob: Blob;
};

type GeneratedPackage = {
  folder: string;
  sourceName: string;
  files: GeneratedFile[];
};

const ACCEPT =
  "image/png,image/jpeg,image/webp,image/svg+xml,.png,.jpg,.jpeg,.webp,.svg";

const OUTPUTS = [
  { name: "favicon-16x16.png", size: 16 },
  { name: "favicon-32x32.png", size: 32 },
  { name: "favicon-48x48.png", size: 48 },
  { name: "apple-touch-icon.png", size: 180 },
  { name: "android-chrome-192x192.png", size: 192 },
  { name: "android-chrome-512x512.png", size: 512 },
] as const;

const ICO_SIZES = [16, 32, 48] as const;
const MAX_PIXELS = 100_000_000;
const PREVIEW_SIZES = [16, 32, 48, 180, 192, 512];

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };

    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("IMAGE_LOAD_FAILED"));
    };

    image.src = url;
  });
}

function renderImage(
  image: HTMLImageElement,
  size: number,
  fit: FitMode,
  paddingPercent: number,
  transparent: boolean,
  backgroundColor: string,
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const context = canvas.getContext("2d");
  if (!context) throw new Error("CANVAS_UNAVAILABLE");

  context.clearRect(0, 0, size, size);

  if (!transparent) {
    context.fillStyle = backgroundColor;
    context.fillRect(0, 0, size, size);
  }

  const padding = (size * paddingPercent) / 100;
  const available = Math.max(1, size - padding * 2);

  const scale =
    fit === "contain"
      ? Math.min(available / image.naturalWidth, available / image.naturalHeight)
      : Math.max(available / image.naturalWidth, available / image.naturalHeight);

  const width = image.naturalWidth * scale;
  const height = image.naturalHeight * scale;
  const x = (size - width) / 2;
  const y = (size - height) / 2;

  context.save();

  if (fit === "cover") {
    context.beginPath();
    context.rect(padding, padding, available, available);
    context.clip();
  }

  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";
  context.drawImage(image, x, y, width, height);
  context.restore();

  return canvas;
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("IMAGE_EXPORT_FAILED"));
    }, "image/png");
  });
}

async function createIco(pngFiles: Map<number, Blob>): Promise<Blob> {
  const entries = await Promise.all(
    ICO_SIZES.map(async (size) => {
      const blob = pngFiles.get(size);
      if (!blob) throw new Error("ICO_SOURCE_MISSING");

      return {
        size,
        bytes: new Uint8Array(await blob.arrayBuffer()),
      };
    }),
  );

  const headerSize = 6;
  const entrySize = 16;
  const dataOffset = headerSize + entrySize * entries.length;
  const totalSize =
    dataOffset + entries.reduce((total, entry) => total + entry.bytes.length, 0);

  const output = new Uint8Array(totalSize);
  const view = new DataView(output.buffer);

  view.setUint16(0, 0, true);
  view.setUint16(2, 1, true);
  view.setUint16(4, entries.length, true);

  let currentOffset = dataOffset;

  entries.forEach((entry, index) => {
    const offset = headerSize + index * entrySize;

    output[offset] = entry.size;
    output[offset + 1] = entry.size;
    output[offset + 2] = 0;
    output[offset + 3] = 0;

    view.setUint16(offset + 4, 1, true);
    view.setUint16(offset + 6, 32, true);
    view.setUint32(offset + 8, entry.bytes.length, true);
    view.setUint32(offset + 12, currentOffset, true);

    output.set(entry.bytes, currentOffset);
    currentOffset += entry.bytes.length;
  });

  return new Blob([output], { type: "image/x-icon" });
}

function safeFolderName(name: string, index: number): string {
  const base = name
    .replace(/\.[^.]+$/, "")
    .normalize("NFKD")
    .replace(/[^\w-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);

  return `${String(index + 1).padStart(2, "0")}-${base || "image"}`;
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

export default function FaviconGeneratorWorkspace() {
  const { t, language } = useLocalization();
  const { setHasFiles, setOpenFilePicker, header, setOpenUploadMenu, uploadMenuAnchorRef } = useToolFileState();
  const relatedTools = getRelatedTools("favicon-generator", "image", 12);
  const toolContent = getToolContent(language, "favicon-generator");

  const inputRef = useRef<HTMLInputElement>(null);
  const menuInputRef = useRef<HTMLInputElement>(null);
  const openMenuRef = useRef<(() => void) | null>(null);

  const [images, setImages] = useState<ImageEntry[]>([]);
  const [activeId, setActiveId] = useState("");
  const [fit, setFit] = useState<FitMode>("contain");
  const [transparent, setTransparent] = useState(true);
  const [backgroundColor, setBackgroundColor] = useState("#FFFFFF");
  const [padding, setPadding] = useState(8);
  const [generatedPackages, setGeneratedPackages] = useState<GeneratedPackage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [zoomPreview, setZoomPreview] = useState<{
    canvas: HTMLCanvasElement;
    title: string;
  } | null>(null);
  const [zoomLevel, setZoomLevel] = useState(100);

  const activeImage = images.find((item) => item.id === activeId) ?? images[0];

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    setOpenUploadMenu(() => () => openMenuRef.current?.());

    return () => {
      setOpenFilePicker(null);
      setOpenUploadMenu(null);
    };
  }, [setOpenFilePicker, setOpenUploadMenu]);

  useEffect(() => {
    setHasFiles(images.length > 0);

    return () => setHasFiles(false);
  }, [images.length, setHasFiles]);

  useEffect(() => {
    if (!zoomPreview) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoomPreview(null);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [zoomPreview]);

  const clearGenerated = () => setGeneratedPackages([]);

  const addFiles = async (selectedFiles: FileList | File[]) => {
    const incoming = Array.from(selectedFiles);
    if (!incoming.length) return;

    setError("");
    setStatus("");

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/webp",
      "image/svg+xml",
    ];

    const accepted: ImageEntry[] = [];
    let rejected = "";

    for (const file of incoming) {
      const extensionAllowed = /\.(png|jpe?g|webp|svg)$/i.test(file.name);

      if (!allowedTypes.includes(file.type) && !extensionAllowed) {
        rejected = t("favicon.errorFormat");
        continue;
      }

      if (!file.size) {
        rejected = t("favicon.errorEmpty");
        continue;
      }

      try {
        const image = await loadImage(file);

        if (
          !image.naturalWidth ||
          !image.naturalHeight ||
          image.naturalWidth * image.naturalHeight > MAX_PIXELS
        ) {
          rejected = t("favicon.errorDimensions");
          continue;
        }

        accepted.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
          file,
          image,
        });
      } catch {
        rejected = t("favicon.errorLoad");
      }
    }

    if (accepted.length) {
      setImages((current) => {
        const next = [...current, ...accepted];
        setActiveId((currentId) => currentId || accepted[0].id);
        return next;
      });
      clearGenerated();
    }

    if (rejected) setError(rejected);
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files;
    if (selected) void addFiles(selected);
    event.target.value = "";
  };

  const removeImage = (id: string) => {
    setImages((current) => {
      const next = current.filter((item) => item.id !== id);

      if (id === activeId) {
        setActiveId(next[0]?.id ?? "");
      }

      return next;
    });

    clearGenerated();
    setError("");
    setStatus("");
  };

  const generateFiles = async () => {
    if (!images.length || isGenerating) return;

    setIsGenerating(true);
    setError("");
    setStatus("");
    clearGenerated();

    try {
      const packages: GeneratedPackage[] = [];

      for (let index = 0; index < images.length; index += 1) {
        const entry = images[index];
        const pngBlobs = new Map<number, Blob>();
        const files: GeneratedFile[] = [];

        for (const output of OUTPUTS) {
          const canvas = renderImage(
            entry.image,
            output.size,
            fit,
            padding,
            transparent,
            backgroundColor,
          );

          const blob = await canvasToBlob(canvas);
          pngBlobs.set(output.size, blob);
          files.push({ name: output.name, blob });
        }

        const icoBlob = await createIco(pngBlobs);
        files.unshift({ name: "favicon.ico", blob: icoBlob });

        const folder = safeFolderName(entry.file.name, index);
        packages.push({
          folder,
          sourceName: entry.file.name,
          files,
        });
      }

      setGeneratedPackages(packages);
      setStatus(`${t("favicon.generated")} (${packages.length})`);
    } catch {
      setError(t("favicon.errorGenerate"));
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadPackage = async () => {
    if (!generatedPackages.length || isGenerating) return;

    setIsGenerating(true);
    setError("");

    try {
      const zip = new JSZip();

      for (const item of generatedPackages) {
        const folder = zip.folder(item.folder);
        if (!folder) throw new Error("ZIP_FOLDER_FAILED");

        item.files.forEach((file) => folder.file(file.name, file.blob));

        folder.file(
          "site.webmanifest",
          JSON.stringify(
            {
              name: "Website",
              short_name: "Website",
              start_url: "/",
              display: "standalone",
              icons: [
                {
                  src: "/android-chrome-192x192.png",
                  sizes: "192x192",
                  type: "image/png",
                  purpose: "any maskable",
                },
                {
                  src: "/android-chrome-512x512.png",
                  sizes: "512x512",
                  type: "image/png",
                  purpose: "any maskable",
                },
              ],
            },
            null,
            2,
          ),
        );

        folder.file(
          "favicon-html.txt",
          [
            '<link rel="icon" href="/favicon.ico" sizes="any">',
            '<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">',
            '<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">',
            '<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png">',
            '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
            '<link rel="manifest" href="/site.webmanifest">',
          ].join("\n"),
        );
      }

      const blob = await zip.generateAsync({ type: "blob" });
      downloadBlob(blob, "favicon-packages.zip");
    } catch {
      setError(t("favicon.errorZip"));
    } finally {
      setIsGenerating(false);
    }
  };

  const updateSettings = (callback: () => void) => {
    callback();
    clearGenerated();
    setStatus("");
  };

  const makePreview = (size: number) => {
    if (!activeImage) return null;

    return renderImage(
      activeImage.image,
      size,
      fit,
      padding,
      transparent,
      backgroundColor,
    );
  };

  return (
    <div className={styles.workspace}>
      <UploadSourceMenu
        inputRef={menuInputRef}
        openMenuRef={openMenuRef}
        menuAnchorRef={uploadMenuAnchorRef}
        showTrigger={false}
        showHelper={false}
        onChange={handleInputChange}
        accept={ACCEPT}
        multiple
        disabled={isGenerating}
      />
      <input
        ref={inputRef}
        className={styles.hiddenInput}
        type="file"
        accept={ACCEPT}
        multiple
        onChange={handleInputChange}
      />

      {!images.length && <div className="tool-page-header">{header}</div>}

      {!images.length ? (
        <GlobalToolUploadArea
          inputRef={inputRef}
          onChange={handleInputChange}
          onFilesDrop={(files) => void addFiles(Array.from(files))}
          disabled={isGenerating}
          accept={ACCEPT}
          multiple
          emptyState
          instructionText="Drag and drop your images here"
          triggerLabel="Upload images"
          helperText="Your files are processed locally in your browser and are not uploaded."
          showTrigger
          wrapperClassName={["ff-global-upload-frame", (styles.uploadArea)].filter(Boolean).join(" ")}
        />
      ) : (
        <>
          <section className={styles.imageManager}>
            <div className={styles.imageManagerHeader}>
              <strong>
                {t("favicon.imagesSelected")}: {images.length}
              </strong>
              <button
                type="button"
                className={styles.secondaryButton}
                onClick={() => openMenuRef.current?.()}
                disabled={isGenerating}
              >
                {t("favicon.addImages")}
              </button>
            </div>

            <div className={styles.imageList}>
              {images.map((entry) => (
                <div
                  className={`${styles.imageCard} ${
                    entry.id === activeImage?.id ? styles.activeImageCard : ""
                  }`}
                  key={entry.id}
                >
                  <button
                    type="button"
                    className={styles.imageSelect}
                    onClick={() => setActiveId(entry.id)}
                    aria-pressed={entry.id === activeImage?.id}
                  >
                    <PreviewCanvas
                      canvas={renderImage(
                        entry.image,
                        64,
                        "contain",
                        0,
                        true,
                        backgroundColor,
                      )}
                      className={styles.thumbnailCanvas}
                    />
                    <span className={styles.imageName}>{entry.file.name}</span>
                    <span className={styles.imageDimensions}>
                      {entry.image.naturalWidth} ֳ— {entry.image.naturalHeight}
                    </span>
                  </button>
                  <button
                    type="button"
                    className={styles.removeImageButton}
                    onClick={() => removeImage(entry.id)}
                    aria-label={`${t("favicon.removeImage")}: ${entry.file.name}`}
                    title={t("favicon.removeImage")}
                    disabled={isGenerating}
                  >
                    ֳ—
                  </button>
                </div>
              ))}
            </div>
          </section>

          {activeImage && (
            <>
              <div className={styles.fileBar}>
                <button
                  type="button"
                  className={styles.sourcePreviewButton}
                  aria-label="Enlarge original image"
                  title="Enlarge original image"
                  onClick={() => {
                    setZoomPreview({
                      canvas: renderImage(
                        activeImage.image,
                        1024,
                        "contain",
                        0,
                        true,
                        backgroundColor,
                      ),
                      title: activeImage.file.name,
                    });
                    setZoomLevel(100);
                  }}
                >
                  <PreviewCanvas
                    canvas={renderImage(
                      activeImage.image,
                      96,
                      "contain",
                      0,
                      true,
                      backgroundColor,
                    )}
                  />
                </button>
                <div className={styles.fileDetails}>
                  <span className={styles.fileName}>{activeImage.file.name}</span>
                  <span className={styles.fileMeta}>
                    {activeImage.image.naturalWidth} ֳ— {activeImage.image.naturalHeight}
                  </span>
                </div>
              </div>

              <section className={styles.settings}>
                <div className={styles.settingGroup}>
                  <span className={styles.settingLabel}>{t("favicon.fit")}</span>
                  <div className={styles.segmented}>
                    <button
                      type="button"
                      className={fit === "contain" ? styles.selected : ""}
                      onClick={() => updateSettings(() => setFit("contain"))}
                    >
                      {t("favicon.contain")}
                    </button>
                    <button
                      type="button"
                      className={fit === "cover" ? styles.selected : ""}
                      onClick={() => updateSettings(() => setFit("cover"))}
                    >
                      {t("favicon.cover")}
                    </button>
                  </div>
                </div>

                <div className={styles.settingGroup}>
                  <span className={styles.settingLabel}>{t("favicon.background")}</span>
                  <label className={styles.checkLabel}>
                    <input
                      type="checkbox"
                      checked={transparent}
                      onChange={(event) =>
                        updateSettings(() => setTransparent(event.target.checked))
                      }
                    />
                    {t("favicon.transparent")}
                  </label>
                  {!transparent && (
                    <input
                      className={styles.colorInput}
                      type="color"
                      value={backgroundColor}
                      aria-label={t("favicon.backgroundColor")}
                      onChange={(event) =>
                        updateSettings(() => setBackgroundColor(event.target.value))
                      }
                    />
                  )}
                </div>

                <div className={styles.settingGroup}>
                  <label className={styles.settingLabel} htmlFor="favicon-padding">
                    {t("favicon.padding")} ג€” {padding}%
                  </label>
                  <input
                    id="favicon-padding"
                    className={styles.rangeInput}
                    type="range"
                    min="0"
                    max="30"
                    step="1"
                    value={padding}
                    onChange={(event) =>
                      updateSettings(() => setPadding(Number(event.target.value)))
                    }
                  />
                </div>
              </section>

              <section className={styles.previewSection}>
                <h3 className={styles.sectionTitle}>{t("favicon.preview")}</h3>
                <div className={styles.previewGrid}>
                  {PREVIEW_SIZES.map((size) => {
                    const canvas = makePreview(size);
                    if (!canvas) return null;

                    const displaySize = Math.max(
                      9,
                      Math.round(8 + (size / 512) * 42),
                    );

                    return (
                      <div className={styles.previewItem} key={size}>
                        <button
                          type="button"
                          className={styles.previewZoomButton}
                          aria-label={`Enlarge ${size} by ${size} favicon preview`}
                          title={`Enlarge ${size} by ${size} preview`}
                          onClick={() => {
                            setZoomPreview({
                              canvas,
                              title: `${size} ֳ— ${size}`,
                            });
                            setZoomLevel(100);
                          }}
                        >
                          <div className={styles.previewPair}>
                            <div className={styles.lightPreview}>
                              <PreviewCanvas
                                canvas={canvas}
                                style={{
                                  width: `${displaySize}px`,
                                  height: `${displaySize}px`,
                                }}
                              />
                            </div>
                            <div className={styles.darkPreview}>
                              <PreviewCanvas
                                canvas={canvas}
                                style={{
                                  width: `${displaySize}px`,
                                  height: `${displaySize}px`,
                                }}
                              />
                            </div>
                          </div>
                        </button>
                        <span>{size} ֳ— {size}</span>
                      </div>
                    );
                  })}
                </div>
                <p className={styles.previewHint}>{t("favicon.previewHint")}</p>
              </section>
            </>
          )}

          <button
            type="button"
            className={styles.primaryButton}
            onClick={generateFiles}
            disabled={isGenerating || !images.length}
          >
            {isGenerating ? t("favicon.generating") : t("favicon.generate")}
          </button>

          {generatedPackages.length > 0 && (
            <section className={styles.results}>
              <h3 className={styles.sectionTitle}>{t("favicon.downloads")}</h3>
              <button
                type="button"
                className={styles.primaryButton}
                onClick={downloadPackage}
                disabled={isGenerating}
              >
                {t("favicon.downloadZip")}
              </button>
              <div className={styles.fileList}>
                {generatedPackages.map((item) => (
                  <div className={styles.outputRow} key={item.folder}>
                    <span>
                      <strong>{item.folder}</strong>
                      <br />
                      {item.sourceName} ֲ· {item.files.length} files
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {error && <p className={styles.errorMessage} role="alert">{error}</p>}
      {status && <p className={styles.successMessage} role="status">{status}</p>}

      {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/favicon-generator-illustration.png"
            alt="Generate multiple favicon sizes from a single image or logo"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />

      {zoomPreview && (
        <div
          className={styles.zoomOverlay}
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setZoomPreview(null);
          }}
        >
          <section
            className={styles.zoomDialog}
            role="dialog"
            aria-modal="true"
            aria-label={zoomPreview.title}
          >
            <div className={styles.zoomHeader}>
              <strong className={styles.zoomTitle}>{zoomPreview.title}</strong>
              <button
                type="button"
                className={styles.zoomClose}
                aria-label="Close preview"
                title="Close preview"
                onClick={() => setZoomPreview(null)}
              >
                ֳ—
              </button>
            </div>

            <div className={styles.zoomControls}>
              <button
                type="button"
                className={styles.zoomControl}
                aria-label="Zoom out"
                title="Zoom out"
                disabled={zoomLevel <= 25}
                onClick={() => setZoomLevel((value) => Math.max(25, value - 25))}
              >
                גˆ’
              </button>
              <span className={styles.zoomValue}>{zoomLevel}%</span>
              <button
                type="button"
                className={styles.zoomControl}
                aria-label="Zoom in"
                title="Zoom in"
                disabled={zoomLevel >= 300}
                onClick={() => setZoomLevel((value) => Math.min(300, value + 25))}
              >
                +
              </button>
              <button
                type="button"
                className={styles.zoomFit}
                onClick={() => setZoomLevel(100)}
              >
                Fit
              </button>
            </div>

            <div className={styles.zoomViewport}>
              <PreviewCanvas
                canvas={zoomPreview.canvas}
                className={styles.zoomCanvas}
                style={{
                  width: `${zoomLevel}%`,
                  height: "auto",
                }}
              />
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

function PreviewCanvas({
  canvas,
  className = styles.previewCanvas,
  style,
}: {
  canvas: HTMLCanvasElement;
  className?: string;
  style?: React.CSSProperties;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const target = canvasRef.current;
    const context = target?.getContext("2d");

    if (!target || !context) return;

    target.width = canvas.width;
    target.height = canvas.height;
    context.clearRect(0, 0, target.width, target.height);
    context.drawImage(canvas, 0, 0);
  }, [canvas]);

  return <canvas ref={canvasRef} className={className} style={style} />;
}
