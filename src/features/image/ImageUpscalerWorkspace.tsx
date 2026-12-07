"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import type { InferenceSession, TensorConstructor } from "onnxruntime-web";
import { getImageSourceBlob } from "@/features/image/imageFileDecoder";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import JSZip from "jszip";
import { fetchChunkedAsset } from "@/lib/chunked-assets";
import styles from "./ImageUpscalerWorkspace.module.css";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";

type OutputFormat = "png" | "webp" | "jpeg";

type RuntimeSession = {
  session: InferenceSession;
  Tensor: TensorConstructor;
  engine: "WebGPU" | "WASM";
};

type UpscaleItem = {
  id: string;
  file: File;
  previewUrl: string;
  outputUrl: string;
  outputName: string;
  imageWidth: number;
  imageHeight: number;
  format: OutputFormat;
  status: "pending" | "processing" | "done" | "error";
  progressText: string;
  error: string;
};

const MODEL_PATH = "/models/image-upscaler/model.onnx";
const RUNTIME_PATH = "/onnxruntime/image-upscaler";

const TILE_SIZE = 256;
const MAX_OUTPUT_PIXELS = 24_000_000;
const MAX_OUTPUT_DIMENSION = 32767;

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "An unexpected error occurred.";
}

function getTileStarts(length: number): number[] {
  if (length <= TILE_SIZE) return [0];

  const starts = [0];
  const step = TILE_SIZE - 32;

  while (true) {
    const last = starts[starts.length - 1];

    if (last + TILE_SIZE >= length) break;

    const next = Math.min(last + step, length - TILE_SIZE);

    if (next <= last) break;

    starts.push(next);
  }

  return starts;
}

function clampByte(value: number): number {
  return Math.max(0, Math.min(255, Math.round(value * 255)));
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  format: OutputFormat,
): Promise<Blob> {
  const mimeType = format === "jpeg" ? "image/jpeg" : `image/${format}`;

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob || blob.type !== mimeType) {
          reject(new Error(`${format.toUpperCase()} export is not supported by this browser.`));
          return;
        }

        resolve(blob);
      },
      mimeType,
      format === "png" ? undefined : 0.92,
    );
  });
}

async function createRuntimeSession(): Promise<RuntimeSession> {
  let webGpuError = "";

  const hasWebGpu = Boolean(
    (navigator as Navigator & { gpu?: unknown }).gpu,
  );

  let resetWebGpuWasmBinary: (() => void) | undefined;

  if (hasWebGpu) {
    try {
      const ort = await import("onnxruntime-web/webgpu");
      resetWebGpuWasmBinary = () => {
        ort.env.wasm.wasmBinary = undefined;
      };

      ort.env.wasm.wasmPaths = {
        mjs: `${RUNTIME_PATH}/ort-wasm-simd-threaded.jsep.mjs`,
      };
      ort.env.wasm.wasmBinary = await fetchChunkedAsset([
        "/onnxruntime/image-upscaler/ort-wasm-simd-threaded.jsep.wasm.part-0",
        "/onnxruntime/image-upscaler/ort-wasm-simd-threaded.jsep.wasm.part-1",
      ]);

      const session = await ort.InferenceSession.create(MODEL_PATH, {
        executionProviders: ["webgpu"],
        graphOptimizationLevel: "all",
      });

      return { session, Tensor: ort.Tensor, engine: "WebGPU" };
    } catch (error) {
      resetWebGpuWasmBinary?.();
      webGpuError = getErrorMessage(error);
    }
  } else {
    webGpuError = "WebGPU is not available in this browser.";
  }

  try {
    const ort = await import("onnxruntime-web/wasm");

    ort.env.wasm.wasmPaths = {
      mjs: `${RUNTIME_PATH}/ort-wasm-simd-threaded.mjs`,
      wasm: `${RUNTIME_PATH}/ort-wasm-simd-threaded.wasm`,
    };

    const session = await ort.InferenceSession.create(MODEL_PATH, {
      executionProviders: ["wasm"],
      graphOptimizationLevel: "all",
    });

    return { session, Tensor: ort.Tensor, engine: "WASM" };
  } catch (error) {
    const wasmError = getErrorMessage(error);

    throw new Error(
      `The AI model could not start. WebGPU: ${webGpuError}. WASM: ${wasmError}`,
    );
  }
}

function yieldToBrowser(): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, 0));
}

async function runUpscaling(
  bitmap: ImageBitmap,
  runtime: RuntimeSession,
  format: OutputFormat,
  onProgress: (message: string) => void,
): Promise<HTMLCanvasElement> {
  const outputWidth = bitmap.width * 4;
  const outputHeight = bitmap.height * 4;

  if (
    outputWidth > MAX_OUTPUT_DIMENSION ||
    outputHeight > MAX_OUTPUT_DIMENSION ||
    outputWidth * outputHeight > MAX_OUTPUT_PIXELS
  ) {
    throw new Error(
      "This image is too large for safe 4\u00D7 processing in your browser. Please use a smaller image.",
    );
  }

  const outputCanvas = document.createElement("canvas");
  outputCanvas.width = outputWidth;
  outputCanvas.height = outputHeight;

  const outputContext = outputCanvas.getContext("2d", {
    willReadFrequently: false,
  });

  if (!outputContext) {
    throw new Error("Your browser could not create the output canvas.");
  }

  const tileCanvas = document.createElement("canvas");
  const tileContext = tileCanvas.getContext("2d", {
    willReadFrequently: true,
  });

  if (!tileContext) {
    throw new Error("Your browser could not prepare the image tiles.");
  }

  const xStarts = getTileStarts(bitmap.width);
  const yStarts = getTileStarts(bitmap.height);
  const totalTiles = xStarts.length * yStarts.length;
  let completedTiles = 0;

  for (let row = 0; row < yStarts.length; row += 1) {
    for (let column = 0; column < xStarts.length; column += 1) {
      const x = xStarts[column];
      const y = yStarts[row];

      const tileWidth = Math.min(TILE_SIZE, bitmap.width - x);
      const tileHeight = Math.min(TILE_SIZE, bitmap.height - y);

      tileCanvas.width = tileWidth;
      tileCanvas.height = tileHeight;

      tileContext.drawImage(
        bitmap,
        x,
        y,
        tileWidth,
        tileHeight,
        0,
        0,
        tileWidth,
        tileHeight,
      );

      const sourcePixels = tileContext.getImageData(
        0,
        0,
        tileWidth,
        tileHeight,
      ).data;

      const planeSize = tileWidth * tileHeight;
      const inputData = new Float32Array(planeSize * 3);

      for (let ty = 0; ty < tileHeight; ty += 1) {
        const rowStart = ty * tileWidth;

        for (let tx = 0; tx < tileWidth; tx += 1) {
          const pixel = rowStart + tx;
          const sourceIndex = pixel * 4;

          inputData[pixel] = sourcePixels[sourceIndex] / 255;
          inputData[planeSize + pixel] = sourcePixels[sourceIndex + 1] / 255;
          inputData[planeSize * 2 + pixel] = sourcePixels[sourceIndex + 2] / 255;
        }

        if ((ty + 1) % 16 === 0 && ty + 1 < tileHeight) {
          await yieldToBrowser();
        }
      }
      const inputTensor = new runtime.Tensor(
        "float32",
        inputData,
        [1, 3, tileHeight, tileWidth],
      );

      const results = await runtime.session.run({
        input: inputTensor,
      });

      const output = results.output;

      if (!(output.data instanceof Float32Array)) {
        throw new Error("The AI model returned an unsupported output format.");
      }

      const outputTileWidth = tileWidth * 4;
      const outputTileHeight = tileHeight * 4;
      const outputPlaneSize = outputTileWidth * outputTileHeight;

      if (
        output.dims[0] !== 1 ||
        output.dims[1] !== 3 ||
        output.dims[2] !== outputTileHeight ||
        output.dims[3] !== outputTileWidth ||
        output.data.length !== outputPlaneSize * 3
      ) {
        throw new Error("The AI model returned unexpected image dimensions.");
      }

      const previousX = column > 0 ? xStarts[column - 1] : null;
      const nextX = column < xStarts.length - 1 ? xStarts[column + 1] : null;
      const previousY = row > 0 ? yStarts[row - 1] : null;
      const nextY = row < yStarts.length - 1 ? yStarts[row + 1] : null;

      const coreX0 = previousX === null
        ? 0
        : Math.floor((previousX + TILE_SIZE + x) / 2);

      const coreX1 = nextX === null
        ? bitmap.width
        : Math.floor((x + tileWidth + nextX) / 2);

      const coreY0 = previousY === null
        ? 0
        : Math.floor((previousY + TILE_SIZE + y) / 2);

      const coreY1 = nextY === null
        ? bitmap.height
        : Math.floor((y + tileHeight + nextY) / 2);

      const coreWidth = coreX1 - coreX0;
      const coreHeight = coreY1 - coreY0;

      if (coreWidth < 1 || coreHeight < 1) {
        throw new Error("The image could not be divided into valid processing tiles.");
      }

      const coreOutputWidth = coreWidth * 4;
      const coreOutputHeight = coreHeight * 4;

      const alphaCanvas = document.createElement("canvas");
      alphaCanvas.width = coreOutputWidth;
      alphaCanvas.height = coreOutputHeight;

      const alphaContext = alphaCanvas.getContext("2d", {
        willReadFrequently: true,
      });

      if (!alphaContext) {
        throw new Error("Your browser could not preserve image transparency.");
      }

      alphaContext.drawImage(
        bitmap,
        coreX0,
        coreY0,
        coreWidth,
        coreHeight,
        0,
        0,
        coreOutputWidth,
        coreOutputHeight,
      );

      const alphaPixels = alphaContext.getImageData(
        0,
        0,
        coreOutputWidth,
        coreOutputHeight,
      ).data;

      const imageData = outputContext.createImageData(
        coreOutputWidth,
        coreOutputHeight,
      );

      const tileLeft = (coreX0 - x) * 4;
      const tileTop = (coreY0 - y) * 4;

      for (let outputY = 0; outputY < coreOutputHeight; outputY += 1) {
        for (let outputX = 0; outputX < coreOutputWidth; outputX += 1) {
          const localX = tileLeft + outputX;
          const localY = tileTop + outputY;

          const modelIndex = localY * outputTileWidth + localX;
          const pixelIndex = outputY * coreOutputWidth + outputX;
          const imageIndex = pixelIndex * 4;
          const alphaIndex = imageIndex + 3;

          const alpha = alphaPixels[alphaIndex] / 255;

          let red = clampByte(output.data[modelIndex]);
          let green = clampByte(output.data[outputPlaneSize + modelIndex]);
          let blue = clampByte(output.data[outputPlaneSize * 2 + modelIndex]);

          if (format === "jpeg") {
            red = Math.round(red * alpha + 255 * (1 - alpha));
            green = Math.round(green * alpha + 255 * (1 - alpha));
            blue = Math.round(blue * alpha + 255 * (1 - alpha));
          }

          imageData.data[imageIndex] = red;
          imageData.data[imageIndex + 1] = green;
          imageData.data[imageIndex + 2] = blue;
          imageData.data[alphaIndex] = format === "jpeg" ? 255 : alphaPixels[alphaIndex];
        }

        if ((outputY + 1) % 8 === 0 && outputY + 1 < coreOutputHeight) {
          await yieldToBrowser();
        }
      }
      outputContext.putImageData(
        imageData,
        coreX0 * 4,
        coreY0 * 4,
      );

      completedTiles += 1;
      onProgress(`Processing tile ${completedTiles} of ${totalTiles}...`);
    }
  }

  return outputCanvas;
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

export default function ImageUpscalerWorkspace() {
  const [items, setItems] = useState<UpscaleItem[]>([]);
  const [globalError, setGlobalError] = useState("");
  
  const [isBatchBusy, setIsBatchBusy] = useState(false);
  const [isZipBusy, setIsZipBusy] = useState(false);
  const [previewTarget, setPreviewTarget] = useState<{
    itemId: string;
    source: "original" | "upscaled";
  } | null>(null);
  const relatedTools = getRelatedTools("image-upscaler", "image", 12) ?? [];

  const runtimeRef = useRef<RuntimeSession | null>(null);
  const runtimePromiseRef = useRef<Promise<RuntimeSession> | null>(null);
  const mountedRef = useRef(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const { setHasFiles, setOpenFilePicker, header } = useToolFileState();

  useEffect(() => {
    if (!previewTarget) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreviewTarget(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewTarget]);
  useEffect(() => {
    setHasFiles(items.length > 0);
  }, [items.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => {
      if (!isBatchBusy) inputRef.current?.click();
    });

    return () => setOpenFilePicker(null);
  }, [isBatchBusy, setOpenFilePicker]);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
      items.forEach((item) => {
        if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
        if (item.outputUrl) URL.revokeObjectURL(item.outputUrl);
      });

      if (runtimeRef.current) {
        void runtimeRef.current.session.release();
        runtimeRef.current = null;
      }
    };
  }, []);

  async function getRuntime(): Promise<RuntimeSession> {
    if (runtimeRef.current) return runtimeRef.current;
    if (runtimePromiseRef.current) return runtimePromiseRef.current;

    const promise = createRuntimeSession();
    runtimePromiseRef.current = promise;

    try {
      const runtime = await promise;
      runtimeRef.current = runtime;
      return runtime;
    } finally {
      runtimePromiseRef.current = null;
    }
  }

  async function processFiles(fileList: FileList | File[]) {
    setGlobalError("");
    const selectedFiles = Array.from(fileList);
    const validFiles = selectedFiles.filter(
      (file) => file.type.startsWith("image/") || /\.(heic|heif)$/i.test(file.name)
    );

    if (validFiles.length === 0) {
      setGlobalError("Please select valid image files.");
      return;
    }

    for (const file of validFiles) {
      try {
        const sourceBlob = await getImageSourceBlob(file);
        const bitmap = await createImageBitmap(sourceBlob);

        if (!bitmap.width || !bitmap.height) {
          bitmap.close();
          continue;
        }

        const width = bitmap.width;
        const height = bitmap.height;
        bitmap.close();

        const newItem: UpscaleItem = {
          id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
          file,
          previewUrl: URL.createObjectURL(sourceBlob),
          outputUrl: "",
          outputName: "",
          imageWidth: width,
          imageHeight: height,
          format: "png",
          status: "pending",
          progressText: "Ready",
          error: "",
        };

        setItems((current) => [...current, newItem]);
      } catch (err) {
        // התעלמות מקבצים שגויים
      }
    }
  }

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    if (event.target.files) {
      await processFiles(event.target.files);
    }
    event.target.value = "";
  }

  

  

  

  function updateItem(id: string, update: Partial<UpscaleItem>) {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, ...update } : item))
    );
  }

  async function upscaleSingle(id: string) {
    const target = items.find((item) => item.id === id);
    if (!target || target.status === "processing") return;

    updateItem(id, { status: "processing", progressText: "Loading AI model...", error: "" });

    try {
      const sourceBlob = await getImageSourceBlob(target.file);
      const bitmap = await createImageBitmap(sourceBlob);

      const outputWidth = bitmap.width * 4;
      const outputHeight = bitmap.height * 4;

      if (
        outputWidth > MAX_OUTPUT_DIMENSION ||
        outputHeight > MAX_OUTPUT_DIMENSION ||
        outputWidth * outputHeight > MAX_OUTPUT_PIXELS
      ) {
        bitmap.close();
        throw new Error("This image is too large for safe 4× processing.");
      }

      const runtime = await getRuntime();
      if (!mountedRef.current) {
        bitmap.close();
        return;
      }

      updateItem(id, { progressText: `Using ${runtime.engine}...` });

      const canvas = await runUpscaling(
        bitmap,
        runtime,
        target.format,
        (msg) => updateItem(id, { progressText: msg }),
      );

      bitmap.close();

      const outputBlob = await canvasToBlob(canvas, target.format);
      const baseName = target.file.name.replace(/\.[^.]+$/, "") || "image";
      const extension = target.format === "jpeg" ? "jpg" : target.format;
      const filename = `${baseName}-upscaled-4x.${extension}`;

      if (target.outputUrl) URL.revokeObjectURL(target.outputUrl);
      const url = URL.createObjectURL(outputBlob);

      updateItem(id, {
        status: "done",
        outputUrl: url,
        outputName: filename,
        progressText: `Done (${outputWidth} × ${outputHeight})`,
      });
    } catch (caught) {
      updateItem(id, {
        status: "error",
        error: getErrorMessage(caught),
        progressText: "Failed",
      });
    }
  }

  async function upscaleAll() {
    if (isBatchBusy) return;
    setIsBatchBusy(true);

    const pending = items.filter((item) => item.status !== "done");
    for (const item of pending) {
      await upscaleSingle(item.id);
    }

    setIsBatchBusy(false);
  }

  async function downloadAllZip() {
    const completed = items.filter((item) => item.status === "done" && item.outputUrl);
    if (completed.length === 0) return;

    setIsZipBusy(true);
    try {
      const zip = new JSZip();
      for (const item of completed) {
        const response = await fetch(item.outputUrl);
        const blob = await response.blob();
        zip.file(item.outputName, blob);
      }
      const archive = await zip.generateAsync({ type: "blob" });
      downloadBlob(archive, "foxifile-upscaled-images.zip");
    } finally {
      setIsZipBusy(false);
    }
  }

  function removeItem(id: string) {
    setItems((current) =>
      current.filter((item) => {
        if (item.id === id) {
          if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
          if (item.outputUrl) URL.revokeObjectURL(item.outputUrl);
        }
        return item.id !== id;
      })
    );
  }

  const completedCount = items.filter((item) => item.status === "done").length;
  const previewItem = previewTarget
    ? items.find((item) => item.id === previewTarget.itemId)
    : undefined;
  const previewUrl = previewItem
    ? previewTarget?.source === "upscaled"
      ? previewItem.outputUrl
      : previewItem.previewUrl
    : "";

  
return (
  <main style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", paddingBottom: "4rem" }}>
    <section
      className="tool-workspace"
      aria-label="Image upscaler workspace"
      style={{ width: "100%", maxWidth: "100%", padding: "1.5rem 1rem", boxSizing: "border-box" }}
    >
      <div
        className="circle-crop-empty-state"
        style={{ display: items.length === 0 ? undefined : "none" }}
      >
          <div className="tool-page-header">{header}</div>
          <GlobalToolUploadArea
            inputRef={inputRef}
            onChange={handleFileChange}
            onFilesDrop={(files) => void processFiles(files)}
            disabled={isBatchBusy}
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

      {globalError && <p className="pdf-error" role="alert">{globalError}</p>}

      {items.length > 0 && (
        <div className={styles.operationArea}>
          <div className={styles.batchToolbar}>
            <div className={styles.selectionSummary}>
              <span className={styles.selectedCount}>
                {items.length} image{items.length === 1 ? "" : "s"} selected
              </span>
              <span className={styles.completedCount}>({completedCount} upscaled)</span>
            </div>
            <div className={styles.batchActions}>
              <button type="button" className={styles.secondaryButton} onClick={upscaleAll} disabled={isBatchBusy}>
                {isBatchBusy ? "Processing..." : "Upscale All"}
              </button>
              <button type="button" className={styles.primaryButton} onClick={downloadAllZip} disabled={isZipBusy || completedCount === 0}>
                {isZipBusy ? "Creating ZIP..." : "Download All (ZIP)"}
              </button>
            </div>
          </div>

          <div className={styles.itemList}>
            {items.map((item) => (
              <article key={item.id} className={styles.itemCard}>
                <div className={styles.itemHeader}>
                  <div className={styles.itemIdentity}>
                    {item.outputUrl ? (
                      <button
                        type="button"
                        className={styles.thumbnailButton}
                        onClick={() => setPreviewTarget({ itemId: item.id, source: "upscaled" })}
                        aria-label={`Enlarge ${item.file.name}`}
                      >
                        <div className={styles.thumbnail}><img src={item.outputUrl} alt="" /></div>
                      </button>
                    ) : item.previewUrl ? (
                      <button
                        type="button"
                        className={styles.thumbnailButton}
                        onClick={() => setPreviewTarget({ itemId: item.id, source: "original" })}
                        aria-label={`Enlarge ${item.file.name}`}
                      >
                        <div className={styles.thumbnail}><img src={item.previewUrl} alt="" /></div>
                      </button>
                    ) : null}
                    <div className={styles.fileInfo}>
                      <h4 className={styles.fileName}>
                        <UploadedFileName value={item.file.name} focusable={false} />
                      </h4>
                      <span className={styles.dimensions}>
                        {item.imageWidth} × {item.imageHeight} px (→ {item.imageWidth * 4} × {item.imageHeight * 4} px)
                      </span>
                    </div>
                  </div>
                  <button type="button" className={styles.removeButton} onClick={() => removeItem(item.id)}>
                    Remove
                  </button>
                </div>

                <div className={styles.itemControls}>
                  <div className={styles.formatControl}>
                    <label htmlFor={`format-${item.id}`} className={styles.formatLabel}>Format:</label>
                    <select
                      id={`format-${item.id}`}
                      className={styles.formatSelect}
                      value={item.format}
                      disabled={item.status === "processing"}
                      onChange={(e) => updateItem(item.id, { format: e.target.value as OutputFormat })}
                    >
                      <option value="png">PNG</option>
                      <option value="webp">WebP</option>
                      <option value="jpeg">JPEG</option>
                    </select>
                  </div>
                  <div className={styles.itemAction}>
                    {item.status !== "done" ? (
                      <button
                        type="button"
                        className={styles.primaryButton}
                        onClick={() => upscaleSingle(item.id)}
                        disabled={item.status === "processing"}
                      >
                        {item.status === "processing" ? item.progressText : "Upscale 4×"}
                      </button>
                    ) : (
                      <a className={styles.downloadButton} href={item.outputUrl} download={item.outputName}>
                        Download 4× Image
                      </a>
                    )}
                  </div>
                </div>

                {item.status === "processing" && (
                  <p className={styles.progress} role="status">{item.progressText}</p>
                )}
                {item.error && <p className={styles.error} role="alert">{item.error}</p>}
              </article>
            ))}
          </div>
        </div>
      )}

      {previewUrl && previewItem && (
        <div
          className={styles.previewOverlay}
          role="presentation"
          onClick={() => setPreviewTarget(null)}
        >
          <div
            className={styles.previewDialog}
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.previewClose}
              onClick={() => setPreviewTarget(null)}
              aria-label="Close image preview"
            >
              ×
            </button>
            <img
              className={styles.previewImage}
              src={previewUrl}
              alt={previewItem.file.name}
            />
          </div>
        </div>
      )}
    </section>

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