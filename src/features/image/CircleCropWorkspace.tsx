"use client";

import { useEffect, useRef, useState } from "react";
import { getImageSourceBlob } from "./imageFileDecoder";
import UploadedFileName from "@/components/UploadedFileName";
import JSZip from "jszip";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import useLocalization from "@/features/localization/useLocalization";


const PREVIEW_SIZE = 640;
const MAX_OUTPUT_PIXELS = 100_000_000;
const MIN_ZOOM = 1;
const MAX_ZOOM = 4;

type Offset = {
  x: number;
  y: number;
};

type DragState = {
  pointerId: number;
  startX: number;
  startY: number;
  originX: number;
  originY: number;
};

type CircleCropItem = {
  id: string;
  file: File;
  name: string;
  bitmap: ImageBitmap;
  zoom: number;
  offset: Offset;
  status: "ready" | "done" | "error";
  outputUrl: string;
  message: string;
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function clampOffset(
  bitmap: ImageBitmap,
  zoom: number,
  offset: Offset,
): Offset {
  const scale =
    Math.max(
      PREVIEW_SIZE / bitmap.width,
      PREVIEW_SIZE / bitmap.height,
    ) * zoom;

  const renderedWidth = bitmap.width * scale;
  const renderedHeight = bitmap.height * scale;

  const maxX = Math.max(0, (renderedWidth - PREVIEW_SIZE) / (2 * PREVIEW_SIZE));
  const maxY = Math.max(0, (renderedHeight - PREVIEW_SIZE) / (2 * PREVIEW_SIZE));

  return {
    x: clamp(offset.x, -maxX, maxX),
    y: clamp(offset.y, -maxY, maxY),
  };
}

function drawCircleCrop(
  context: CanvasRenderingContext2D,
  side: number,
  bitmap: ImageBitmap,
  zoom: number,
  offset: Offset,
): void {
  const scale =
    Math.max(side / bitmap.width, side / bitmap.height) * zoom;

  const renderedWidth = bitmap.width * scale;
  const renderedHeight = bitmap.height * scale;

  const x = (side - renderedWidth) / 2 + offset.x * side;
  const y = (side - renderedHeight) / 2 + offset.y * side;

  context.clearRect(0, 0, side, side);
  context.save();
  context.beginPath();
  context.arc(side / 2, side / 2, side / 2, 0, Math.PI * 2);
  context.clip();
  context.drawImage(bitmap, x, y, renderedWidth, renderedHeight);
  context.restore();
}

function canvasToPng(
  canvas: HTMLCanvasElement,
  errorMessage: string,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob || blob.type !== "image/png") {
        reject(new Error(errorMessage));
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

function getBaseName(filename: string): string {
  const lastDot = filename.lastIndexOf(".");
  return lastDot > 0 ? filename.slice(0, lastDot) : filename;
}

function isSupportedImageFile(file: File): boolean {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";

  return (
    file.type.startsWith("image/") ||
    extension === "heic" ||
    extension === "heif"
  );
}

export default function CircleCropWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "circle-crop");
  const initialInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState | null>(null);
  const relatedTools = getRelatedTools("circle-crop", "image", 12) ?? [];

  const [items, setItems] = useState<CircleCropItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [globalError, setGlobalError] = useState("");
  
  const [isZipBusy, setIsZipBusy] = useState(false);

  const selectedItem = items.find((item) => item.id === selectedId) || items[0];

  const { setHasFiles, setOpenFilePicker, header } = useToolFileState();

  useEffect(() => {
    setHasFiles(items.length > 0);
  }, [items.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => {
      if (!isZipBusy) fileInputRef.current?.click();
    });

    return () => setOpenFilePicker(null);
  }, [isZipBusy, setOpenFilePicker]);

  useEffect(() => {
    return () => {
      items.forEach((item) => {
        item.bitmap.close();
        if (item.outputUrl) URL.revokeObjectURL(item.outputUrl);
      });
    };
  }, []);

  // ׳¦׳™׳•׳¨ ׳”׳§׳ ׳‘׳¡ ׳©׳ ׳”׳×׳׳•׳ ׳” ׳”׳ ׳‘׳—׳¨׳×
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !selectedItem) return;

    canvas.width = PREVIEW_SIZE;
    canvas.height = PREVIEW_SIZE;

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    drawCircleCrop(context, PREVIEW_SIZE, selectedItem.bitmap, selectedItem.zoom, selectedItem.offset);
  }, [selectedItem]);

  async function processFiles(fileList: FileList | File[]) {
    setGlobalError("");
    const files = Array.from(fileList);
    const validFiles = files.filter(isSupportedImageFile);

    if (validFiles.length === 0) {
      setGlobalError(t("circleCrop.chooseValidFiles"));
      return;
    }

    for (const file of validFiles) {
      try {
        const sourceBlob = await getImageSourceBlob(file);
        const bitmap = await createImageBitmap(sourceBlob);

        if (
          bitmap.width < 1 ||
          bitmap.height < 1 ||
          bitmap.width * bitmap.height > MAX_OUTPUT_PIXELS
        ) {
          bitmap.close();
          continue;
        }

        const newItem: CircleCropItem = {
          id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
          file,
          name: file.name,
          bitmap,
          zoom: 1,
          offset: { x: 0, y: 0 },
          status: "ready",
          outputUrl: "",
          message: "",
        };

        setItems((current) => {
          const updated = [...current, newItem];
          if (!selectedId) setSelectedId(newItem.id);
          return updated;
        });
      } catch (err) {
        // ׳”׳×׳¢׳׳׳•׳× ׳׳§׳‘׳¦׳™׳ ׳₪׳’׳•׳׳™׳
      }
    }
  }

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>): void {
    if (event.target.files) {
      void processFiles(event.target.files);
    }
    event.target.value = "";
  }

  

  

  

  function updateSelectedItem(update: Partial<CircleCropItem>) {
    if (!selectedItem) return;
    setItems((current) =>
      current.map((item) => (item.id === selectedItem.id ? { ...item, ...update } : item))
    );
  }

  function handleZoomChange(value: number): void {
    if (!selectedItem) return;
    const nextZoom = clamp(value, MIN_ZOOM, MAX_ZOOM);
    const nextOffset = clampOffset(selectedItem.bitmap, nextZoom, selectedItem.offset);
    updateSelectedItem({ zoom: nextZoom, offset: nextOffset });
  }

  function handleReset(): void {
    if (!selectedItem) return;
    const nextOffset = clampOffset(selectedItem.bitmap, 1, { x: 0, y: 0 });
    updateSelectedItem({ zoom: 1, offset: nextOffset, message: "" });
  }
  function handleCenter(): void {
    if (!selectedItem) return;
    const nextOffset = clampOffset(selectedItem.bitmap, selectedItem.zoom, { x: 0, y: 0 });
    updateSelectedItem({ offset: nextOffset });
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>): void {
    if (!selectedItem || !stageRef.current) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: selectedItem.offset.x,
      originY: selectedItem.offset.y,
    };
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>): void {
    const drag = dragRef.current;
    const stage = stageRef.current;
    if (!drag || !stage || !selectedItem || drag.pointerId !== event.pointerId) return;

    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const nextOffset = {
      x: drag.originX + (event.clientX - drag.startX) / rect.width,
      y: drag.originY + (event.clientY - drag.startY) / rect.height,
    };

    updateSelectedItem({ offset: clampOffset(selectedItem.bitmap, selectedItem.zoom, nextOffset) });
  }

  function handlePointerEnd(event: React.PointerEvent<HTMLDivElement>): void {
    if (dragRef.current?.pointerId === event.pointerId) {
      dragRef.current = null;
    }
  }

  async function handleExportSingle(): Promise<void> {
    if (!selectedItem) return;

    try {
      const outputSide = Math.max(
        1,
        Math.floor(Math.min(selectedItem.bitmap.width, selectedItem.bitmap.height) / selectedItem.zoom),
      );

      const canvas = document.createElement("canvas");
      canvas.width = outputSide;
      canvas.height = outputSide;

      const context = canvas.getContext("2d", { alpha: true });
      if (!context) throw new Error("Could not prepare PNG.");

      drawCircleCrop(context, outputSide, selectedItem.bitmap, selectedItem.zoom, selectedItem.offset);
      const blob = await canvasToPng(canvas, t("circleCrop.pngCreateFailed"));
      const filename = `${getBaseName(selectedItem.name)}-circle.png`;

      downloadBlob(blob, filename);
      updateSelectedItem({ status: "done", message: "Circular PNG downloaded." });
    } catch (err) {
      updateSelectedItem({ message: "Export failed." });
    }
  }

  async function downloadAllZip() {
    if (items.length === 0) return;
    setIsZipBusy(true);

    try {
      const zip = new JSZip();
      for (const item of items) {
        const outputSide = Math.max(
          1,
          Math.floor(Math.min(item.bitmap.width, item.bitmap.height) / item.zoom),
        );
        const canvas = document.createElement("canvas");
        canvas.width = outputSide;
        canvas.height = outputSide;
        const context = canvas.getContext("2d", { alpha: true });
        if (context) {
          drawCircleCrop(context, outputSide, item.bitmap, item.zoom, item.offset);
          const blob = await canvasToPng(canvas, t("circleCrop.pngCreateFailed"));
          zip.file(`${getBaseName(item.name)}-circle.png`, blob);
        }
      }
      const archive = await zip.generateAsync({ type: "blob" });
      downloadBlob(archive, "foxifile-circle-crops.zip");
    } finally {
      setIsZipBusy(false);
    }
  }

  function removeItem(id: string) {
    setItems((current) => {
      const filtered = current.filter((item) => {
        if (item.id === id) {
          item.bitmap.close();
          if (item.outputUrl) URL.revokeObjectURL(item.outputUrl);
        }
        return item.id !== id;
      });
      if (selectedId === id) {
        setSelectedId(filtered[0]?.id || null);
      }
      return filtered;
    });
  }

  return (
  <main style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", paddingBottom: "4rem" }}>
    <section
      className="tool-workspace circle-crop-workspace"
      aria-label={t("circleCrop.workspaceLabel")}
      style={{
        width: "100%",
        maxWidth: "100%",
        padding: "1.5rem 1rem",
        boxSizing: "border-box",
      }}
    >
      {items.length === 0 && (
        <div className="circle-crop-empty-state">
          <div className="tool-page-header">{header}</div>

          <GlobalToolUploadArea
            inputRef={initialInputRef}
            onChange={handleInputChange}
            onFilesDrop={(files) => void processFiles(files)}
            multiple
            accept="image/*,.heic,.heif"
            emptyState
            instructionText={t("circleCrop.uploadInstruction")}
            triggerLabel={t("circleCrop.uploadTrigger")}
            helperText={t("upload.privacy")}
            icon={
              <svg
                width="48"
                height="48"
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="32" cy="32" r="22" stroke="#FF713D" strokeWidth="2.4" />
                <clipPath id="circleCropIconClip">
                  <circle cx="32" cy="32" r="19" />
                </clipPath>
                <g clipPath="url(#circleCropIconClip)">
                  <rect x="12" y="12" width="40" height="40" fill="#25354D" />
                  <circle cx="25" cy="25" r="4" fill="#8CC4FF" />
                  <path d="M12 46L25 31L33 39L41 28L54 43V54H12V46Z" fill="#1768C4" stroke="#8CC4FF" strokeWidth="1.4" strokeLinejoin="round" />
                </g>
                <path d="M13 25V13H25M39 13H51V25M13 39V51H25M39 51H51V39" stroke="#FF713D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M32 5V11M32 53V59M5 32H11M53 32H59" stroke="#8CC4FF" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            }
            wrapperClassName="clean-upload-area circle-crop-empty-upload ff-global-upload-frame"
          />
        </div>
      )}

      <GlobalToolUploadArea
        inputRef={fileInputRef}
        onChange={handleInputChange}
        onFilesDrop={(files) => void processFiles(files)}
        disabled={isZipBusy}
        accept="image/*,.heic,.heif"
        multiple
        showTrigger={false}
        showHelper={false}
      />

      {globalError && (
        <p className="pdf-error" role="alert">
          {globalError}
        </p>
      )}

      {items.length > 0 && (
        <div
          aria-label={t("circleCrop.uploadedImages")}
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            marginTop: "20px",
            paddingBottom: "16px",
            borderBottom: "1px solid var(--border, rgba(125,125,125,0.2))",
          }}
        >
          {items.map((item) => {
            const isSelected = item.id === selectedId;

            return (
              <div
                key={item.id}
                style={{
                  width: "112px",
                  minWidth: "0",
                  border: isSelected ? "2px solid #2563eb" : "1px solid var(--border, rgba(125,125,125,0.25))",
                  borderRadius: "10px",
                  padding: "6px",
                  background: "var(--surface, rgba(125,125,125,0.04))",
                  boxSizing: "border-box",
                }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={isSelected}
                  title={t("circleCrop.editImage").replace("{filename}", item.name)}
                  style={{
                    display: "flex",
                    width: "100%",
                    flexDirection: "column",
                    gap: "6px",
                    padding: 0,
                    border: 0,
                    background: "transparent",
                    color: "var(--text, inherit)",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      width: "100%",
                      height: "76px",
                      alignItems: "center",
                      justifyContent: "center",
                      overflow: "hidden",
                      borderRadius: "6px",
                      background: "var(--background, #080d16)",
                    }}
                  >
                    <img
                      src={URL.createObjectURL(item.file)}
                      alt=""
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </span>
                  <span
                    style={{
                      width: "100%",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                      textOverflow: "ellipsis",
                      fontSize: "11px",
                      fontWeight: "600",
                    }}
                  >
                    <UploadedFileName value={item.name} focusable={false} />
                  </span>
                  <span style={{ fontSize: "10px", color: isSelected ? "#2563eb" : "var(--muted, #888)" }}>
                    {isSelected ? t("circleCrop.editing") : t("circleCrop.selectImage")}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  disabled={isZipBusy}
                  style={{
                    marginTop: "5px",
                    padding: "3px 0",
                    border: 0,
                    background: "transparent",
                    color: "var(--muted, #888)",
                    fontSize: "11px",
                    cursor: isZipBusy ? "not-allowed" : "pointer",
                  }}
                >
                  {t("circleCrop.remove")}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {selectedItem && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: "24px",
            alignItems: "start",
            width: "100%",
            marginTop: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              padding: "20px",
              border: "1px solid var(--border, rgba(125,125,125,0.2))",
              borderRadius: "12px",
              background: "var(--surface, rgba(125,125,125,0.03))",
              boxSizing: "border-box",
            }}
          >
            <div>
              <div style={{ fontSize: "12px", color: "var(--muted, #888)", marginBottom: "5px" }}>
                {t("circleCrop.editingImage")}
              </div>
              <div
                title={selectedItem.name}
                style={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  fontWeight: "600",
                  color: "var(--text, inherit)",
                }}
              >
                <UploadedFileName value={selectedItem.name} />
              </div>
            </div>

            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "12px",
                  marginBottom: "8px",
                  color: "var(--text, inherit)",
                  fontSize: "13px",
                }}
              >
                <label htmlFor="circle-crop-zoom">{t("circleCrop.zoom")}</label>
                <output htmlFor="circle-crop-zoom">{selectedItem.zoom.toFixed(2)}x</output>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <button
                  type="button"
                  onClick={() => handleZoomChange(selectedItem.zoom - 0.1)}
                  disabled={selectedItem.zoom <= MIN_ZOOM}
                  aria-label={t("circleCrop.zoomOut")}
                  title={t("circleCrop.zoomOut")}
                  style={{
                    width: "34px",
                    height: "34px",
                    borderRadius: "8px",
                    border: "1px solid var(--border, rgba(125,125,125,0.3))",
                    background: "var(--surface-hover, rgba(125,125,125,0.08))",
                    color: "var(--text, inherit)",
                    fontSize: "20px",
                    cursor: selectedItem.zoom <= MIN_ZOOM ? "not-allowed" : "pointer",
                    opacity: selectedItem.zoom <= MIN_ZOOM ? 0.45 : 1,
                  }}
                >
                  גˆ’
                </button>
                <input
                  id="circle-crop-zoom"
                  type="range"
                  min={MIN_ZOOM}
                  max={MAX_ZOOM}
                  step="0.01"
                  value={selectedItem.zoom}
                  onChange={(event) => handleZoomChange(Number(event.target.value))}
                  style={{ width: "100%", minWidth: 0 }}
                />
                <button
                  type="button"
                  onClick={() => handleZoomChange(selectedItem.zoom + 0.1)}
                  disabled={selectedItem.zoom >= MAX_ZOOM}
                  aria-label={t("circleCrop.zoomIn")}
                  title={t("circleCrop.zoomIn")}
                  style={{
                    width: "34px",
                    height: "34px",
                    borderRadius: "8px",
                    border: "1px solid var(--border, rgba(125,125,125,0.3))",
                    background: "var(--surface-hover, rgba(125,125,125,0.08))",
                    color: "var(--text, inherit)",
                    fontSize: "20px",
                    cursor: selectedItem.zoom >= MAX_ZOOM ? "not-allowed" : "pointer",
                    opacity: selectedItem.zoom >= MAX_ZOOM ? 0.45 : 1,
                  }}
                >
                  +
                </button>
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <button
                type="button"
                onClick={handleCenter}
                style={{
                  padding: "9px 14px",
                  borderRadius: "8px",
                  background: "var(--surface-hover, rgba(125,125,125,0.12))",
                  border: "1px solid var(--border, rgba(125,125,125,0.3))",
                  color: "var(--text, inherit)",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                {t("circleCrop.centerImage")}
              </button>
              <button
                type="button"
                className="circle-crop-secondary-button"
                onClick={handleReset}
                style={{
                  padding: "9px 16px",
                  borderRadius: "8px",
                  background: "var(--surface-hover, rgba(125,125,125,0.12))",
                  border: "1px solid var(--border, rgba(125,125,125,0.3))",
                  color: "var(--text, inherit)",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                {t("circleCrop.reset")}
              </button>
              <button
                type="button"
                className="circle-crop-download-button"
                onClick={() => void handleExportSingle()}
                style={{
                  padding: "9px 18px",
                  borderRadius: "8px",
                  background: "#2563eb",
                  color: "#fff",
                  border: "1px solid #2563eb",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                {t("circleCrop.downloadPng")}
              </button>
            </div>

            {selectedItem.message && (
              <p role="status" style={{ margin: 0, fontSize: "13px", color: "var(--muted, #888)" }}>
                {selectedItem.message}
              </p>
            )}
          </div>

          <div
            className="circle-crop-stage-wrap"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minWidth: 0,
              padding: "12px",
              border: "1px solid var(--border, rgba(125,125,125,0.2))",
              borderRadius: "12px",
              background: "var(--surface, rgba(125,125,125,0.03))",
              boxSizing: "border-box",
            }}
          >
            <div
              ref={stageRef}
              className="circle-crop-stage"
              role="group"
              aria-label={t("circleCrop.previewLabel")}
              tabIndex={0}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              style={{
                width: "min(100%, 480px)",
                aspectRatio: "1",
                borderRadius: "50%",
                overflow: "hidden",
                cursor: "grab",
                touchAction: "none",
              }}
            >
              <canvas
                ref={canvasRef}
                className="circle-crop-preview"
                aria-label={t("circleCrop.livePreviewLabel")}
                style={{ display: "block", width: "100%", height: "100%" }}
              />
            </div>
          </div>
        </div>
      )}

      {items.length > 0 && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            margin: "24px 0",
            background: "var(--card-bg, rgba(255,255,255,0.02))",
            border: "1px solid var(--border-color, rgba(125,125,125,0.2))",
            borderRadius: "12px",
            padding: "16px",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div style={{ color: "var(--text-primary, inherit)", fontWeight: "600", fontSize: "14px" }}>
            {t("circleCrop.queueCount")
              .replace("{count}", String(items.length))
              .replace("{plural}", items.length === 1 ? "" : "s")}
          </div>
          <div>
            <button
              type="button"
              onClick={downloadAllZip}
              disabled={isZipBusy}
              style={{
                padding: "9px 18px",
                borderRadius: "8px",
                background: isZipBusy ? "#93b4f5" : "#2563eb",
                color: "#fff",
                border: "1px solid #2563eb",
                fontWeight: "600",
                cursor: isZipBusy ? "not-allowed" : "pointer",
                opacity: isZipBusy ? 0.75 : 1,
              }}
            >
              {isZipBusy ? t("circleCrop.creatingZip") : t("circleCrop.downloadAllZip")}
            </button>
          </div>
        </div>
      )}
    </section>

    <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/circle-crop-illustration.png"
            alt="Crop a rectangular image into a circular image"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
    <RelatedToolsSection items={relatedTools} />
  </main>
);
}