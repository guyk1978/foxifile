"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import UploadedFileName from "@/components/UploadedFileName";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import JSZip from "jszip";
import { fetchChunkedAsset } from "@/lib/chunked-assets";
import styles from "./RemoveBackgroundWorkspace.module.css";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";

const SIZE = 512;
const PIXELS = SIZE * SIZE;
const MEAN = [0.485, 0.456, 0.406];
const STD = [0.229, 0.224, 0.225];
const MAX_PIXELS = 100_000_000;
const MAX_DIMENSION = 32767;

type OrtSession = Awaited<
  ReturnType<typeof import("onnxruntime-web/webgpu").InferenceSession.create>
>;

type ImageItem = {
  id: string;
  file: File;
  name: string;
  dimensions: string;
  originalUrl: string;
  resultUrl: string;
  status: "ready" | "processing" | "done" | "error";
  progressText: string;
  bitmap: ImageBitmap;
};

function createInputTensor(
  ort: typeof import("onnxruntime-web/webgpu"),
  bitmap: ImageBitmap
) {
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;

  const context = canvas.getContext("2d", { willReadFrequently: true });

  if (!context) {
    throw new Error("Could not prepare the image for processing.");
  }

  context.drawImage(bitmap, 0, 0, SIZE, SIZE);

  const imageData = context.getImageData(0, 0, SIZE, SIZE).data;
  const tensorData = new Float32Array(3 * PIXELS);

  for (let i = 0; i < PIXELS; i++) {
    const offset = i * 4;

    tensorData[i] = (imageData[offset] / 255 - MEAN[0]) / STD[0];
    tensorData[PIXELS + i] =
      (imageData[offset + 1] / 255 - MEAN[1]) / STD[1];
    tensorData[2 * PIXELS + i] =
      (imageData[offset + 2] / 255 - MEAN[2]) / STD[2];
  }

  return new ort.Tensor("float32", tensorData, [1, 3, SIZE, SIZE]);
}

function createTransparentResult(
  bitmap: ImageBitmap,
  logits: Float32Array
): HTMLCanvasElement {
  if (!(logits instanceof Float32Array) || logits.length !== PIXELS) {
    throw new Error(
      `Unexpected model output. Expected ${PIXELS} float32 values.`
    );
  }

  const maskPixels = new Uint8ClampedArray(PIXELS * 4);

  for (let i = 0; i < PIXELS; i++) {
    const value = logits[i];

    if (!Number.isFinite(value)) {
      throw new Error(`Model output contains an invalid value at index ${i}.`);
    }

    const sigmoid =
      value >= 0
        ? 1 / (1 + Math.exp(-value))
        : Math.exp(value) / (1 + Math.exp(value));

    const alpha = Math.round(sigmoid * 255);
    const offset = i * 4;

    maskPixels[offset] = alpha;
    maskPixels[offset + 1] = alpha;
    maskPixels[offset + 2] = alpha;
    maskPixels[offset + 3] = 255;
  }

  const maskCanvas = document.createElement("canvas");
  maskCanvas.width = SIZE;
  maskCanvas.height = SIZE;

  const maskContext = maskCanvas.getContext("2d");

  if (!maskContext) {
    throw new Error("Could not create the transparency mask.");
  }

  maskContext.putImageData(new ImageData(maskPixels, SIZE, SIZE), 0, 0);

  const originalCanvas = document.createElement("canvas");
  originalCanvas.width = bitmap.width;
  originalCanvas.height = bitmap.height;

  const originalContext = originalCanvas.getContext("2d", {
    willReadFrequently: true,
  });

  const resultCanvas = document.createElement("canvas");
  resultCanvas.width = bitmap.width;
  resultCanvas.height = bitmap.height;

  const resultContext = resultCanvas.getContext("2d", {
    willReadFrequently: true,
  });

  if (!originalContext || !resultContext) {
    throw new Error("Could not create the output image.");
  }

  originalContext.drawImage(bitmap, 0, 0);

  resultContext.clearRect(0, 0, bitmap.width, bitmap.height);
  resultContext.drawImage(maskCanvas, 0, 0, bitmap.width, bitmap.height);

  const original = originalContext.getImageData(
    0,
    0,
    bitmap.width,
    bitmap.height
  );

  const resizedMask = resultContext.getImageData(
    0,
    0,
    bitmap.width,
    bitmap.height
  );

  for (let i = 0; i < original.data.length; i += 4) {
    original.data[i + 3] = resizedMask.data[i];
  }

  resultContext.putImageData(original, 0, 0);

  return resultCanvas;
}

function canvasToPng(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error("Could not create the PNG file."));
      }
    }, "image/png");
  });
}

function getBaseName(fileName: string): string {
  return fileName.replace(/\.[^.]+$/, "") || "image";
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

export default function RemoveBackgroundWorkspace() {
  const [items, setItems] = useState<ImageItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [globalError, setGlobalError] = useState("");
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [isZipBusy, setIsZipBusy] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const initialInputRef = useRef<HTMLInputElement>(null);
  const { setHasFiles, setOpenFilePicker, header } = useToolFileState();
  const sessionRef = useRef<OrtSession | null>(null);
  const sessionPromiseRef = useRef<Promise<OrtSession> | null>(null);
  const mountedRef = useRef(true);

  // ׳©׳׳™׳₪׳× ׳›׳׳™׳ ׳§׳©׳•׳¨׳™׳ ׳׳•׳˜׳•׳׳˜׳™׳× ׳‘׳×׳—׳×׳™׳× ׳”׳¢׳׳•׳“
  const relatedTools = getRelatedTools("remove-background", "image", 12);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      const session = sessionRef.current;
      sessionRef.current = null;
      if (session) {
        void session.release().catch(() => undefined);
      }
    };
  }, []);
  useEffect(() => {
    setHasFiles(items.length > 0);
  }, [items.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);


  async function processFiles(fileList: FileList | File[]) {
    setGlobalError("");
    const files = Array.from(fileList);

    for (const file of files) {
      if (!file.type.startsWith("image/")) continue;

      try {
        const bitmap = await createImageBitmap(file);

        if (
          bitmap.width > MAX_DIMENSION ||
          bitmap.height > MAX_DIMENSION ||
          bitmap.width * bitmap.height > MAX_PIXELS
        ) {
          bitmap.close();
          continue;
        }

        const originalUrl = URL.createObjectURL(file);
        const newItem: ImageItem = {
          id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
          file,
          name: file.name,
          dimensions: `${bitmap.width} ֳ— ${bitmap.height}`,
          originalUrl,
          resultUrl: "",
          status: "ready",
          progressText: "Ready",
          bitmap,
        };

        setItems((current) => {
          const updated = [...current, newItem];
          if (!selectedId) setSelectedId(newItem.id);
          return updated;
        });
      } catch {
        // ״×״¬״§‡׳ ׳©׳’׳™׳׳•׳× ׳§׳‘׳¦׳™׳ ׳₪׳’׳•׳׳™׳
      }
    }
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    if (event.target.files) {
      void processFiles(event.target.files);
    }
    event.target.value = "";
  }

  async function getSession(): Promise<OrtSession> {
    if (sessionRef.current) return sessionRef.current;

    if (!sessionPromiseRef.current) {
      sessionPromiseRef.current = (async () => {
        const ort = await import("onnxruntime-web/webgpu");
        ort.env.wasm.wasmPaths = {
          wasm: "/onnxruntime/ort-wasm-simd-threaded.asyncify.wasm",
          mjs: "/onnxruntime/ort-wasm-simd-threaded.asyncify.mjs",
        };

        const modelBytes = await fetchChunkedAsset([
          "/models/remove-background/model.onnx.part-0",
          "/models/remove-background/model.onnx.part-1",
          "/models/remove-background/model.onnx.part-2",
        ]);

        const session = await ort.InferenceSession.create(modelBytes, {
          executionProviders: ["webgpu"],
          graphOptimizationLevel: "all",
        });
        sessionRef.current = session;
        return session;
      })();
    }

    return sessionPromiseRef.current;
  }

  async function handleRemoveBackground(id: string) {
    const target = items.find((item) => item.id === id);
    if (!target || target.status === "processing") return;

    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status: "processing", progressText: "Loading model..." } : item
      )
    );

    try {
      if (!(navigator as Navigator & { gpu?: unknown }).gpu) {
        throw new Error("WebGPU is not available in this browser.");
      }

      const session = await getSession();
      if (!mountedRef.current) return;

      setItems((current) =>
        current.map((item) =>
          item.id === id ? { ...item, progressText: "Processing image..." } : item
        )
      );

      const ort = await import("onnxruntime-web/webgpu");
      const inputTensor = createInputTensor(ort, target.bitmap);

      const outputs = await session.run({ input_image: inputTensor });
      if (!mountedRef.current) return;

      const output = outputs.output_image;
      if (!output || !(output.data instanceof Float32Array)) {
        throw new Error("Model output is invalid.");
      }

      setItems((current) =>
        current.map((item) =>
          item.id === id ? { ...item, progressText: "Generating PNG..." } : item
        )
      );

      const resultCanvas = createTransparentResult(target.bitmap, output.data);
      const blob = await canvasToPng(resultCanvas);
      if (!mountedRef.current) return;

      const resultUrl = URL.createObjectURL(blob);

      setItems((current) =>
        current.map((item) =>
          item.id === id
            ? { ...item, status: "done", resultUrl, progressText: "Completed" }
            : item
        )
      );
    } catch (err) {
      setItems((current) =>
        current.map((item) =>
          item.id === id
            ? {
                ...item,
                status: "error",
                progressText: err instanceof Error ? err.message : "Failed",
              }
            : item
        )
      );
    }
  }

  async function handleDownloadAllZip() {
    const completed = items.filter((item) => item.status === "done" && item.resultUrl);
    if (completed.length === 0) return;

    setIsZipBusy(true);
    try {
      const zip = new JSZip();
      for (const item of completed) {
        const response = await fetch(item.resultUrl);
        const blob = await response.blob();
        const base = getBaseName(item.name);
        zip.file(`${base}-background-removed.png`, blob);
      }
      const archive = await zip.generateAsync({ type: "blob" });
      downloadBlob(archive, "foxifile-removed-backgrounds.zip");
    } finally {
      setIsZipBusy(false);
    }
  }

  function removeItem(id: string) {
    setItems((current) => {
      const filtered = current.filter((item) => {
        if (item.id === id) {
          URL.revokeObjectURL(item.originalUrl);
          if (item.resultUrl) URL.revokeObjectURL(item.resultUrl);
          item.bitmap.close();
        }
        return item.id !== id;
      });
      if (selectedId === id) {
        setSelectedId(filtered[0]?.id || null);
      }
      return filtered;
    });
  }

  const selectedItem = items.find((item) => item.id === selectedId);
  const completedCount = items.filter((item) => item.status === "done").length;

  
return (
  <main style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", paddingBottom: "4rem" }}>
    <section className="tool-workspace remove-background-workspace" aria-label="Remove background workspace" style={{ width: "100%", maxWidth: "100%", padding: "1.5rem 1rem", boxSizing: "border-box" }}>
      {items.length === 0 && (
        <div className="circle-crop-empty-state">
          <div className="tool-page-header">{header}</div>
          <GlobalToolUploadArea
            inputRef={initialInputRef}
            onChange={handleInputChange}
            onFilesDrop={(files) => void processFiles(files)}
            accept="image/*,.heic,.heif"
            multiple
            emptyState
            instructionText="Drag and drop your images here"
            triggerLabel="Upload images"
            helperText="Your files are processed locally in your browser and are not uploaded."
            showTrigger
            wrapperClassName="compress-image-upload-area clean-upload-area circle-crop-empty-upload"
          />
        </div>
      )}

      <GlobalToolUploadArea
        inputRef={inputRef}
        onChange={handleInputChange}
        onFilesDrop={(files) => void processFiles(files)}
        accept="image/*,.heic,.heif"
        multiple
        showTrigger={false}
        showHelper={false}
      />

      {globalError && <p className={styles.error} role="alert">{globalError}</p>}

      {selectedItem && (
        <div className={styles.workspaceCard}>
          <div className={styles.workspaceHeader}>
            <div className={styles.fileInfo}>
              <h3 className={styles.fileName}>
                <UploadedFileName value={selectedItem.name} />
              </h3>
              <span className={styles.dimensions}>{selectedItem.dimensions}</span>
              <span className={styles.status} data-status={selectedItem.status}>
                {selectedItem.status === "done"
                  ? "Ready"
                  : selectedItem.status === "processing"
                    ? "Processing"
                    : selectedItem.status === "error"
                      ? "Error"
                      : "Pending"}
              </span>
            </div>

            <div className={styles.actions}>
              {selectedItem.status === "done" ? (
                <a
                  className={styles.secondaryButton}
                  href={selectedItem.resultUrl}
                  download={`${getBaseName(selectedItem.name)}-background-removed.png`}
                >
                  Download PNG
                </a>
              ) : (
                <button
                  type="button"
                  className={styles.primaryButton}
                  onClick={() => handleRemoveBackground(selectedItem.id)}
                  disabled={selectedItem.status === "processing"}
                >
                  {selectedItem.status === "processing"
                    ? selectedItem.progressText
                    : selectedItem.status === "error"
                      ? "Try Again"
                      : "Remove Background"}
                </button>
              )}
            </div>
          </div>

          <div className={styles.comparison}>
            <div className={styles.previewPanel}>
              <h4 className={styles.panelTitle}>Original</h4>
              <div className={styles.preview}>
                <img src={selectedItem.originalUrl} alt="Original image" />
              </div>
            </div>

            <div className={styles.previewPanel}>
              <h4 className={styles.panelTitle}>Background removed</h4>
              <div className={`${styles.preview} ${styles.transparencyPreview}`}>
                {selectedItem.resultUrl ? (
                  <img src={selectedItem.resultUrl} alt="Image with background removed" />
                ) : (
                  <div className={styles.previewPlaceholder}>
                    {selectedItem.status === "processing"
                      ? selectedItem.progressText
                      : selectedItem.status === "error"
                        ? "Processing failed. You can try again."
                        : "Select Remove Background to process this image"}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {completedCount > 0 && (
        <div className={styles.bulkActions}>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={handleDownloadAllZip}
            disabled={isZipBusy}
          >
            {isZipBusy ? "Creating ZIP..." : `Download All (${completedCount}) as ZIP`}
          </button>
        </div>
      )}

      {items.length > 0 && (
        <div className={styles.gallery}>
          <div className={styles.galleryHeader}>
            <h4 className={styles.galleryTitle}>Uploaded Images</h4>
            <span className={styles.galleryCount}>{items.length}</span>
          </div>

          <div className={styles.galleryGrid}>
            {items.map((item) => {
              const isSelected = item.id === selectedId;

              return (
                <div
                  key={item.id}
                  className={styles.galleryItem}
                  data-selected={isSelected}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${item.name}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(item.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedId(item.id);
                    }
                  }}
                >
                  <div className={styles.thumbnail}>
                    <img src={item.resultUrl || item.originalUrl} alt={item.name} />
                  </div>

                  <div className={styles.galleryFileName}>
                    <UploadedFileName value={item.name} maxWidth="100%" />
                  </div>

                  <div className={styles.galleryFooter}>
                    <span className={styles.itemStatus} data-status={item.status}>
                      {item.status === "done"
                        ? "Ready"
                        : item.status === "processing"
                          ? "Processing"
                          : item.status === "error"
                            ? "Error"
                            : "Pending"}
                    </span>

                    <button
                      type="button"
                      className={styles.removeButton}
                      onClick={(event) => {
                        event.stopPropagation();
                        removeItem(item.id);
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>

    {/* אזור כלים נוספים אוטומטי בתחתית העמוד */}
    <section style={{ padding: "3rem 1rem 1.5rem 1rem", maxWidth: "1600px", margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
  <RelatedToolsSection
    items={relatedTools}
    headingStyle={{
      marginBottom: "1.25rem",
      textAlign: "center",
    }}
    titleStyle={{
      fontSize: "1.75rem",
      fontWeight: 700,
      color: "inherit",
      letterSpacing: "-0.01em",
    }}
  />
</section>
  </main>
);

}



