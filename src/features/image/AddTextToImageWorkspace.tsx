"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";
import type {
  ChangeEvent,
  PointerEvent,
} from "react";
import { getImageSourceBlob } from "./imageFileDecoder";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import UploadedFileName from "@/components/UploadedFileName";
import JSZip from "jszip";
import ToolExplanation from "@/components/tools/ToolExplanation";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import useLocalization from "@/features/localization/useLocalization";
import { getToolContent } from "@/features/localization/tool-content";

import {
  MAX_CANVAS_DIMENSION,
  MAX_OUTPUT_PIXELS,
  canvasToBlob,
  downloadBlob,
  getPreviewScale,
  getTextLayerHeight,
  getSafeBaseName,
  renderTextImage,
} from "./addTextToImageEngine";
import {
  createTextHistory,
  pushTextHistory,
  redoTextHistory,
  undoTextHistory,
} from "./addTextToImageHistory";
import styles from "./AddTextToImageWorkspace.module.css";

export type TextDirection = "ltr" | "rtl";
export type TextAlignment = "left" | "center" | "right";
export type TextOutputFormat = "png" | "jpeg" | "webp";

export type TextOutline = {
  enabled: boolean;
  color: string;
  width: number;
};

export type TextShadow = {
  enabled: boolean;
  color: string;
  opacity: number;
  blur: number;
  offsetX: number;
  offsetY: number;
};

export type TextBackground = {
  enabled: boolean;
  color: string;
  opacity: number;
  padding: number;
  radius: number;
};

export type TextLayer = {
  id: string;
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontFamily: string;
  fontSize: number;
  bold: boolean;
  italic: boolean;
  underline: boolean;
  alignment: TextAlignment;
  direction: TextDirection;
  color: string;
  opacity: number;
  lineSpacing: number;
  rotation: number;
  outline: TextOutline;
  shadow: TextShadow;
  background: TextBackground;
};

export type TextLayerSnapshot = {
  layers: TextLayer[];
  selectedLayerId: string | null;
};

export type TextHistory = {
  past: TextLayerSnapshot[];
  present: TextLayerSnapshot;
  future: TextLayerSnapshot[];
};

export type ImageEntry = {
  id: number;
  file: File;
  blob: Blob;
  previewUrl: string;
  width: number;
  height: number;
  bitmap: ImageBitmap;
  history: TextHistory;
};

type ResizeHandle = "nw" | "n" | "ne" | "e" | "se" | "s" | "sw" | "w";
type DragMode = "move" | "resize" | "rotate";

type DragState = {
  pointerId: number;
  mode: DragMode;
  handle: ResizeHandle | null;
  startX: number;
  startY: number;
  layerId: string;
  original: TextLayer;
  originalHeight: number;
  centerX: number;
  centerY: number;
  startAngle: number;
  initialHistory: TextHistory;
};

const LOCAL_FONT_FAMILIES = [
  "Arial",
  "Tahoma",
  "Verdana",
  "Georgia",
  "Times New Roman",
  "Trebuchet MS",
  "Courier New",
  "Impact",
] as const;

const MAX_FILE_SIZE = 40 * 1024 * 1024;

function isSupportedImage(file: File): boolean {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";

  return (
    file.type.startsWith("image/") ||
    ["heic", "heif"].includes(extension)
  );
}

function createLayer(
  id: string,
  width: number,
  height: number,
  defaultText: string,
): TextLayer {
  const boxWidth = Math.max(120, Math.min(width * 0.75, 700));

  return {
    id,
    text: defaultText,
    x: Math.max(0, (width - boxWidth) / 2),
    y: Math.max(0, height * 0.35),
    width: Math.min(boxWidth, width),
    height: 100,
    fontFamily: "Arial",
    fontSize: Math.max(18, Math.min(64, Math.round(width / 20))),
    bold: false,
    italic: false,
    underline: false,
    alignment: "center",
    direction: "ltr",
    color: "#FFFFFF",
    opacity: 100,
    lineSpacing: 1.2,
    rotation: 0,
    outline: {
      enabled: false,
      color: "#000000",
      width: 2,
    },
    shadow: {
      enabled: false,
      color: "#000000",
      opacity: 60,
      blur: 8,
      offsetX: 2,
      offsetY: 2,
    },
    background: {
      enabled: false,
      color: "#000000",
      opacity: 65,
      padding: 12,
      radius: 8,
    },
  };
}

export default function AddTextToImageWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "add-text-to-image");

  const {
    header,
    setHasFiles,
    setOpenFilePicker,
  } = useToolFileState();

  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nextIdRef = useRef(1);
  const nextLayerIdRef = useRef(1);
  const dragRef = useRef<DragState | null>(null);
  const objectUrlsRef = useRef(new Set<string>());
  const bitmapsRef = useRef(new Set<ImageBitmap>());

  const [files, setFiles] = useState<ImageEntry[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [format, setFormat] = useState<TextOutputFormat>("png");
  const [quality, setQuality] = useState(92);

  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const relatedTools =
    getRelatedTools("add-text-to-image", "image", 12) ?? [];

  const busy = loading || exporting;

  const selectedImage =
    files.find((item) => item.id === selectedId) ??
    files[0] ??
    null;

  const layers = selectedImage
    ? selectedImage.history.present.layers
    : [];

  const selectedLayer = layers.find(
    (layer) =>
      layer.id === selectedImage?.history.present.selectedLayerId,
  ) ?? null;

  useEffect(() => {
    setHasFiles(files.length > 0);
  }, [files.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());

    return () => {
      setOpenFilePicker(null);
    };
  }, [setOpenFilePicker]);

  useEffect(() => {
    return () => {
      for (const url of objectUrlsRef.current) {
        URL.revokeObjectURL(url);
      }

      objectUrlsRef.current.clear();

      for (const bitmap of bitmapsRef.current) {
        bitmap.close();
      }

      bitmapsRef.current.clear();
    };
  }, []);

  function getLayerHeight(layer: TextLayer): number {
    const context = canvasRef.current?.getContext("2d");

    return context
      ? getTextLayerHeight(context, layer)
      : layer.height;
  }

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas || !selectedImage) return;

    try {
      renderTextImage(
        canvas,
        selectedImage.bitmap,
        layers,
        true,
      );
    } catch (caught) {
  const errorMessage =
    caught instanceof Error ? caught.message : "";

  setError(
    errorMessage === "addTextToImage.renderFailed"
      ? t("addTextToImage.renderFailed")
      : errorMessage || t("addTextToImage.previewUpdateFailed"),
  );
}
  }, [selectedImage, layers]);

  async function addFiles(selected: File[]) {
    if (busy || selected.length === 0) return;

    setError("");
    setMessage("");
    setLoading(true);

    const added: ImageEntry[] = [];
    let rejected = 0;

    try {
      for (const file of selected) {
        if (
          !isSupportedImage(file) ||
          !file.size ||
          file.size > MAX_FILE_SIZE
        ) {
          rejected++;
          continue;
        }

        let bitmap: ImageBitmap | null = null;

        try {
          const sourceBlob = await getImageSourceBlob(file);

          bitmap = await createImageBitmap(sourceBlob);
          bitmapsRef.current.add(bitmap);

          const pixels = bitmap.width * bitmap.height;

          if (
            !bitmap.width ||
            !bitmap.height ||
            pixels > MAX_OUTPUT_PIXELS ||
            bitmap.width > MAX_CANVAS_DIMENSION ||
            bitmap.height > MAX_CANVAS_DIMENSION
          ) {
            rejected++;
            bitmapsRef.current.delete(bitmap);
            bitmap.close();
            continue;
          }

          const previewUrl = URL.createObjectURL(sourceBlob);
          objectUrlsRef.current.add(previewUrl);

          added.push({
            id: ++nextIdRef.current,
            file,
            blob: sourceBlob,
            previewUrl,
            width: bitmap.width,
            height: bitmap.height,
            bitmap,
            history: createTextHistory({
              layers: [],
              selectedLayerId: null,
            }),
          });
        } catch {
          rejected++;

          if (bitmap) {
            bitmapsRef.current.delete(bitmap);
            bitmap.close();
          }
        }
      }

      if (added.length > 0) {
        setFiles((current) => [...current, ...added]);
        setSelectedId((current) => current ?? added[0].id);
      }

      if (added.length === 0 && rejected > 0) {
        setError(t("addTextToImage.noValidImages"));
      } else if (rejected > 0) {
        setMessage(
  t("addTextToImage.imagesAddedWithSkipped", {
    added: added.length,
    rejected,
  }),
);
      } else if (added.length > 0) {
        setMessage(
  t("addTextToImage.imagesAdded", {
    added: added.length,
  }),
);
      }
    } finally {
      setLoading(false);
    }
  }

  function handleInputChange(
    event: ChangeEvent<HTMLInputElement>,
  ) {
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

      bitmapsRef.current.delete(removed.bitmap);
      removed.bitmap.close();
    }

    const remaining = files.filter((item) => item.id !== id);

    setFiles(remaining);

    if (selectedId === id) {
      setSelectedId(remaining[0]?.id ?? null);
    }

    setError("");
    setMessage("");
  }

  function updateSelectedImageHistory(nextHistory: TextHistory) {
    if (!selectedImage) return;

    setFiles((current) =>
      current.map((item) =>
        item.id === selectedImage.id
          ? { ...item, history: nextHistory }
          : item,
      ),
    );
  }

  function addLayer() {
    if (!selectedImage || busy) return;

    const layer = createLayer(
      `text-${nextLayerIdRef.current++}`,
      selectedImage.width,
      selectedImage.height,
      t("addTextToImage.defaultText"),
    );

    const nextHistory = pushTextHistory(selectedImage.history, {
      layers: [...layers, layer],
      selectedLayerId: layer.id,
    });

    updateSelectedImageHistory(nextHistory);
    setMessage(t("addTextToImage.layerAdded"));
  }

  function updateSelected(update: Partial<TextLayer>) {
    if (!selectedLayer || !selectedImage) return;

    const nextHistory = pushTextHistory(selectedImage.history, {
      layers: layers.map((layer) =>
        layer.id === selectedLayer.id
          ? { ...layer, ...update }
          : layer,
      ),
      selectedLayerId: selectedLayer.id,
    });

    updateSelectedImageHistory(nextHistory);
  }

  function selectLayer(id: string) {
    if (!selectedImage) return;

    updateSelectedImageHistory({
      ...selectedImage.history,
      present: {
        ...selectedImage.history.present,
        selectedLayerId: id,
      },
    });
  }

  function duplicateLayer() {
    if (!selectedLayer || !selectedImage) return;

    const duplicate: TextLayer = {
      ...selectedLayer,
      id: `text-${nextLayerIdRef.current++}`,
      x: Math.min(
        Math.max(0, selectedLayer.x + 24),
        Math.max(0, selectedImage.width - selectedLayer.width),
      ),
      y: Math.min(
        Math.max(0, selectedLayer.y + 24),
        Math.max(
          0,
          selectedImage.height - getLayerHeight(selectedLayer),
        ),
      ),
      outline: { ...selectedLayer.outline },
      shadow: { ...selectedLayer.shadow },
      background: { ...selectedLayer.background },
    };

    const nextHistory = pushTextHistory(selectedImage.history, {
      layers: [...layers, duplicate],
      selectedLayerId: duplicate.id,
    });

    updateSelectedImageHistory(nextHistory);
  }

  function deleteSelected() {
    if (!selectedLayer || !selectedImage) return;

    const remaining = layers.filter(
      (layer) => layer.id !== selectedLayer.id,
    );

    const nextHistory = pushTextHistory(selectedImage.history, {
      layers: remaining,
      selectedLayerId: remaining.at(-1)?.id ?? null,
    });

    updateSelectedImageHistory(nextHistory);
  }

  function moveLayer(direction: -1 | 1) {
    if (!selectedLayer || !selectedImage) return;

    const index = layers.findIndex(
      (layer) => layer.id === selectedLayer.id,
    );

    const targetIndex = index + direction;

    if (targetIndex < 0 || targetIndex >= layers.length) return;

    const next = [...layers];

    [next[index], next[targetIndex]] = [
      next[targetIndex],
      next[index],
    ];

    const nextHistory = pushTextHistory(selectedImage.history, {
      layers: next,
      selectedLayerId: selectedLayer.id,
    });

    updateSelectedImageHistory(nextHistory);
  }

  function clearAll() {
    if (!layers.length || !selectedImage || busy) return;

    const nextHistory = pushTextHistory(selectedImage.history, {
      layers: [],
      selectedLayerId: null,
    });

    updateSelectedImageHistory(nextHistory);
    setMessage(t("addTextToImage.allLayersRemoved"));
  }

  function handleUndo() {
    if (!selectedImage || busy) return;

    updateSelectedImageHistory(
      undoTextHistory(selectedImage.history),
    );
  }

  function handleRedo() {
    if (!selectedImage || busy) return;

    updateSelectedImageHistory(
      redoTextHistory(selectedImage.history),
    );
  }

  function getImagePoint(
    event: PointerEvent<HTMLDivElement>,
  ): { x: number; y: number } | null {
    const canvas = canvasRef.current;

    if (!canvas || !selectedImage) return null;

    const rect = canvas.getBoundingClientRect();

    if (!rect.width || !rect.height) return null;

    return {
      x:
        ((event.clientX - rect.left) / rect.width) *
        selectedImage.width,
      y:
        ((event.clientY - rect.top) / rect.height) *
        selectedImage.height,
    };
  }

  function handlePointerDown(
    event: PointerEvent<HTMLDivElement>,
  ) {
    if (!selectedImage || busy || !layers.length) return;

    const point = getImagePoint(event);

    if (!point) return;

    const target =
      event.target instanceof HTMLElement
        ? event.target.closest<HTMLElement>("[data-text-handle]")
        : null;

    const handleValue = target?.dataset.textHandle ?? null;
    const isRotate = handleValue === "rotate";

    const isResize = Boolean(
      handleValue &&
        ["nw", "n", "ne", "e", "se", "s", "sw", "w"].includes(
          handleValue,
        ),
    );

    const handle = isResize
      ? (handleValue as ResizeHandle)
      : null;

    const hit =
      handleValue && selectedLayer
        ? selectedLayer
        : [...layers].reverse().find((layer) => {
            const centerX = layer.x + layer.width / 2;
            const effectiveHeight = getLayerHeight(layer);
            const centerY = layer.y + effectiveHeight / 2;
            const angle = (-layer.rotation * Math.PI) / 180;
            const dx = point.x - centerX;
            const dy = point.y - centerY;

            const localX =
              dx * Math.cos(angle) - dy * Math.sin(angle);

            const localY =
              dx * Math.sin(angle) + dy * Math.cos(angle);

            return (
              Math.abs(localX) <= layer.width / 2 &&
              Math.abs(localY) <= effectiveHeight / 2
            );
          });

    if (!hit) {
      updateSelectedImageHistory({
        ...selectedImage.history,
        present: {
          ...selectedImage.history.present,
          selectedLayerId: null,
        },
      });

      return;
    }

    selectLayer(hit.id);

    const originalHeight = getLayerHeight(hit);
    const centerX = hit.x + hit.width / 2;
    const centerY = hit.y + originalHeight / 2;

    const startAngle = Math.atan2(
      point.y - centerY,
      point.x - centerX,
    );

    dragRef.current = {
      pointerId: event.pointerId,
      mode: isRotate
        ? "rotate"
        : isResize
          ? "resize"
          : "move",
      handle,
      startX: point.x,
      startY: point.y,
      layerId: hit.id,
      original: { ...hit },
      originalHeight,
      centerX,
      centerY,
      startAngle,
      initialHistory: {
        ...selectedImage.history,
        present: {
          ...selectedImage.history.present,
          selectedLayerId: hit.id,
        },
      },
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>,
  ) {
    const drag = dragRef.current;

    if (
      !drag ||
      drag.pointerId !== event.pointerId ||
      !selectedImage
    ) {
      return;
    }

    const point = getImagePoint(event);

    if (!point) return;

    const original = drag.original;
    const dx = point.x - drag.startX;
    const dy = point.y - drag.startY;

    let updated: TextLayer = { ...original };

    if (drag.mode === "move") {
      updated.x = Math.max(
        -original.width + 12,
        Math.min(
          selectedImage.width - 12,
          original.x + dx,
        ),
      );

      updated.y = Math.max(
        -drag.originalHeight + 12,
        Math.min(
          selectedImage.height - 12,
          original.y + dy,
        ),
      );
    } else if (drag.mode === "rotate") {
      const angle = Math.atan2(
        point.y - drag.centerY,
        point.x - drag.centerX,
      );

      let delta = angle - drag.startAngle;

      if (delta > Math.PI) delta -= Math.PI * 2;
      if (delta < -Math.PI) delta += Math.PI * 2;

      updated.rotation =
        original.rotation + (delta * 180) / Math.PI;
    } else if (drag.handle) {
      const radians = (original.rotation * Math.PI) / 180;

      const localX =
        dx * Math.cos(radians) + dy * Math.sin(radians);

      const localY =
        -dx * Math.sin(radians) + dy * Math.cos(radians);

      const handle = drag.handle;

      const movesLeft = handle.includes("w");
      const movesRight = handle.includes("e");
      const movesTop = handle.includes("n");
      const movesBottom = handle.includes("s");

      const width = Math.max(
        40,
        original.width +
          (movesRight ? localX : movesLeft ? -localX : 0),
      );

      const provisional: TextLayer = {
        ...original,
        width,
        height: 1,
      };

      const minimumHeight = getLayerHeight(provisional);

      const height = Math.max(
        minimumHeight,
        drag.originalHeight +
          (movesBottom ? localY : movesTop ? -localY : 0),
      );

      const shiftX = movesLeft
        ? original.width - width
        : movesRight
          ? 0
          : (original.width - width) / 2;

      const shiftY = movesTop
        ? drag.originalHeight - height
        : movesBottom
          ? 0
          : (drag.originalHeight - height) / 2;

      updated = {
        ...original,
        width,
        height,
        x:
          original.x +
          shiftX * Math.cos(radians) -
          shiftY * Math.sin(radians),
        y:
          original.y +
          shiftX * Math.sin(radians) +
          shiftY * Math.cos(radians),
      };
    }

    const current = selectedImage.history.present;

    updateSelectedImageHistory({
      ...selectedImage.history,
      present: {
        ...current,
        layers: current.layers.map((layer) =>
          layer.id === drag.layerId ? updated : layer,
        ),
      },
    });
  }

  function finishPointer(
    event: PointerEvent<HTMLDivElement>,
  ) {
    const drag = dragRef.current;

    if (
      !drag ||
      drag.pointerId !== event.pointerId ||
      !selectedImage
    ) {
      return;
    }

    dragRef.current = null;

    const current = selectedImage.history.present;

    updateSelectedImageHistory(
      pushTextHistory(drag.initialHistory, current),
    );
  }

  async function renderEditedBlob(
    entry: ImageEntry,
  ): Promise<Blob> {
    const exportCanvas = document.createElement("canvas");

    renderTextImage(
      exportCanvas,
      entry.bitmap,
      entry.history.present.layers,
      false,
      format === "jpeg",
    );

    const blob = await canvasToBlob(
      exportCanvas,
      format,
      quality / 100,
    );

    exportCanvas.width = 0;
    exportCanvas.height = 0;

    return blob;
  }

  async function handleExport() {
    if (files.length === 0 || busy) return;

    setError("");
    setMessage("");
    setExporting(true);

    const snapshot = [...files];
    const zip = snapshot.length > 1 ? new JSZip() : null;
    const usedNames = new Set<string>();
    const extension = format === "jpeg" ? "jpg" : format;

    let exportedCount = 0;

    try {
      for (const entry of snapshot) {
        if (entry.history.present.layers.length === 0) {
          continue;
        }

        const blob = await renderEditedBlob(entry);
        const base = getSafeBaseName(entry.file.name);

        let filename = `${base}-with-text.${extension}`;
        let suffix = 2;

        while (usedNames.has(filename.toLowerCase())) {
          filename = `${base}-with-text-${suffix}.${extension}`;
          suffix++;
        }

        usedNames.add(filename.toLowerCase());
        exportedCount++;

        if (zip) {
          zip.file(filename, blob, {
            compression: "STORE",
          });
        } else {
          downloadBlob(blob, filename);
        }
      }

      if (exportedCount === 0) {
  setError(t("addTextToImage.addTextBeforeExport"));
  return;
}

if (zip) {
  const archive = await zip.generateAsync({
    type: "blob",
    compression: "STORE",
  });

  downloadBlob(archive, "images-with-text.zip");
}

setMessage(
  t("addTextToImage.imagesExported", {
    count: exportedCount,
  }),
);
} catch (caught) {
  const errorMessage =
    caught instanceof Error ? caught.message : "";

  setError(
    errorMessage === "addTextToImage.blobExportFailed"
      ? t("addTextToImage.blobExportFailed")
      : errorMessage === "addTextToImage.formatUnsupported"
        ? t("addTextToImage.formatUnsupported")
        : errorMessage === "addTextToImage.renderFailed"
          ? t("addTextToImage.renderFailed")
          : errorMessage || t("addTextToImage.imagesExportFailed"),
  );
} finally {
  setExporting(false);
}
}

const previewScale = selectedImage
    ? getPreviewScale(
        selectedImage.width,
        selectedImage.height,
      )
    : 1;

  
 return (
  <main className={styles.page}>
    <section
      className={`tool-workspace ${styles.workspace}`}
      aria-label={t("addTextToImage.workspaceAriaLabel")}
    >
      {files.length === 0 && (
        <div className="tool-page-header">
          {header}
        </div>
      )}

      <div
        className={
          files.length === 0
            ? styles.uploadEmpty
            : styles.uploadHidden
        }
      >
        <GlobalToolUploadArea
          inputRef={inputRef}
          onChange={handleInputChange}
          onFilesDrop={(selectedFiles) =>
            void addFiles(Array.from(selectedFiles))
          }
          disabled={busy}
          showTrigger={files.length === 0}
          showHelper={files.length === 0}
          emptyState={files.length === 0}
          accept="image/jpeg,image/png,image/webp,image/bmp,.jpg,.jpeg,.png,.webp,.bmp,.heic,.heif"
          multiple
          triggerLabel={
            loading
              ? t("addTextToImage.uploading")
              : t("addTextToImage.uploadImages")
          }
          instructionText={t("addTextToImage.dragDrop")}
          helperText={t("addTextToImage.localProcessing")}
          wrapperClassName="clean-upload-area ff-global-upload-frame"
          icon={
            <svg
              width="48"
              height="48"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect
                x="6"
                y="10"
                width="52"
                height="44"
                rx="5"
                stroke="#2563EB"
                strokeWidth="2.2"
              />
              <circle
                cx="18"
                cy="22"
                r="3.5"
                fill="#8CC4FF"
              />
              <path
                d="M9 45L21 32L29 40L38 29L55 44V49H9V45Z"
                fill="#1768C4"
                stroke="#8CC4FF"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <rect
                x="29"
                y="15"
                width="25"
                height="19"
                rx="3"
                fill="#25354D"
                stroke="#2563EB"
                strokeWidth="1.5"
              />
              <path
                d="M35 29L41.5 19L48 29M37.5 25H45.5"
                stroke="#2563EB"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 57H52"
                stroke="#8CC4FF"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          }
        />
      </div>

      {files.length > 0 && (
        <div className={styles.editorLayout}>
          <div className={styles.sidebar}>
            <div className={styles.filePanel}>
              <div className={styles.sectionHeading}>
                <span>{t("addTextToImage.images")}</span>
                <span className={styles.count}>{files.length}</span>
              </div>

              <div className={styles.fileList}>
                {files.map((entry) => (
                  <div
                    className={`${styles.fileRow}${
                      selectedImage?.id === entry.id
                        ? ` ${styles.fileRowSelected}`
                        : ""
                    }`}
                    key={entry.id}
                  >
                    <button
                      type="button"
                      className={styles.fileSelect}
                      onClick={() => setSelectedId(entry.id)}
                      disabled={busy}
                      aria-pressed={
                        selectedImage?.id === entry.id
                      }
                    >
                      <img src={entry.previewUrl} alt="" />

                      <span className={styles.fileDetails}>
                        <strong title={entry.file.name}>
                          <UploadedFileName
                            value={entry.file.name}
                            focusable={false}
                          />
                        </strong>
                        <small>
                          {entry.width.toLocaleString()} ֳ—{" "}
                          {entry.height.toLocaleString()} px
                        </small>
                      </span>
                    </button>

                    <button
                      type="button"
                      className={styles.removeButton}
                      onClick={() => removeFile(entry.id)}
                      disabled={busy}
                      aria-label={t("addTextToImage.removeImage")}
                      title={t("addTextToImage.removeImage")}
                    >
                      ֳ—
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {selectedImage && (
              <>
                <div className={styles.layerPanel}>
                  <div className={styles.panelHeading}>
                    <h2>{t("addTextToImage.textLayers")}</h2>

                    <div className={styles.historyActions}>
                      <button
                        type="button"
                        className={styles.secondaryButton}
                        onClick={addLayer}
                        disabled={busy}
                      >
                        {t("addTextToImage.addText")}
                      </button>

                      <button
                        type="button"
                        className={styles.secondaryButton}
                        onClick={handleUndo}
                        disabled={
                          !selectedImage.history.past.length ||
                          busy
                        }
                      >
                        {t("addTextToImage.undo")}
                      </button>

                      <button
                        type="button"
                        className={styles.secondaryButton}
                        onClick={handleRedo}
                        disabled={
                          !selectedImage.history.future.length ||
                          busy
                        }
                      >
                        {t("addTextToImage.redo")}
                      </button>
                    </div>
                  </div>

                  {layers.length > 0 ? (
                    <div className={styles.layerList}>
                      {layers.map((layer, index) => (
                        <button
                          key={layer.id}
                          type="button"
                          className={`${styles.layerItem}${
                            layer.id === selectedLayer?.id
                              ? ` ${styles.layerItemActive}`
                              : ""
                          }`}
                          onClick={() => selectLayer(layer.id)}
                          disabled={busy}
                          aria-pressed={
                            layer.id === selectedLayer?.id
                          }
                        >
                          <span>
                            {layer.text.trim().split("\n")[0] ||
                              t("addTextToImage.emptyText")}
                          </span>
                          <small>{index + 1}</small>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className={styles.emptyLayers}>
                      {t("addTextToImage.noLayers")}
                    </p>
                  )}

                  {selectedLayer && (
                    <div className={styles.layerActions}>
                      <button
                        type="button"
                        className={styles.secondaryButton}
                        onClick={duplicateLayer}
                        disabled={busy}
                      >
                        {t("addTextToImage.duplicate")}
                      </button>

                      <button
                        type="button"
                        className={styles.secondaryButton}
                        onClick={() => moveLayer(-1)}
                        disabled={
                          busy ||
                          layers[0]?.id === selectedLayer.id
                        }
                      >
                        {t("addTextToImage.backward")}
                      </button>

                      <button
                        type="button"
                        className={styles.secondaryButton}
                        onClick={() => moveLayer(1)}
                        disabled={
                          busy ||
                          layers.at(-1)?.id === selectedLayer.id
                        }
                      >
                        {t("addTextToImage.forward")}
                      </button>

                      <button
                        type="button"
                        className={`${styles.secondaryButton} ${styles.deleteButton}`}
                        onClick={deleteSelected}
                        disabled={busy}
                      >
                        {t("addTextToImage.delete")}
                      </button>
                    </div>
                  )}
                </div>

                {selectedLayer && (
                  <div className={styles.properties}>
                    <h2>{t("addTextToImage.textSettings")}</h2>

                    <label className={styles.field}>
                      <span>{t("addTextToImage.textContent")}</span>
                      <textarea
                        rows={2}
                        value={selectedLayer.text}
                        onChange={(event) =>
                          updateSelected({
                            text: event.target.value,
                          })
                        }
                        disabled={busy}
                      />
                    </label>

                    <div className={styles.fieldGrid}>
                      <label className={styles.field}>
                        <span>{t("addTextToImage.font")}</span>
                        <select
                          value={selectedLayer.fontFamily}
                          onChange={(event) =>
                            updateSelected({
                              fontFamily: event.target.value,
                            })
                          }
                          disabled={busy}
                        >
                          {LOCAL_FONT_FAMILIES.map((font) => (
                            <option key={font} value={font}>
                              {font}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className={styles.field}>
                        <span>{t("addTextToImage.fontSize")}</span>
                        <input
                          type="number"
                          min="1"
                          max="1000"
                          value={selectedLayer.fontSize}
                          onChange={(event) =>
                            updateSelected({
                              fontSize: Math.max(
                                1,
                                Number(event.target.value) || 1,
                              ),
                            })
                          }
                          disabled={busy}
                        />
                      </label>
                    </div>

                    <div className={styles.fieldGrid}>
                      <label className={styles.field}>
                        <span>{t("addTextToImage.textColor")}</span>
                        <input
                          className={styles.colorInput}
                          type="color"
                          value={selectedLayer.color}
                          onChange={(event) =>
                            updateSelected({
                              color: event.target.value,
                            })
                          }
                          disabled={busy}
                        />
                      </label>

                      <label className={styles.field}>
                        <span>
                          {t("addTextToImage.opacity", {
                            value: selectedLayer.opacity,
                          })}
                        </span>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={selectedLayer.opacity}
                          onChange={(event) =>
                            updateSelected({
                              opacity: Number(event.target.value),
                            })
                          }
                          disabled={busy}
                        />
                      </label>
                    </div>

                    <div className={styles.styleToggles}>
                      <label>
                        <input
                          type="checkbox"
                          checked={selectedLayer.bold}
                          onChange={(event) =>
                            updateSelected({
                              bold: event.target.checked,
                            })
                          }
                          disabled={busy}
                        />
                        {t("addTextToImage.bold")}
                      </label>

                      <label>
                        <input
                          type="checkbox"
                          checked={selectedLayer.italic}
                          onChange={(event) =>
                            updateSelected({
                              italic: event.target.checked,
                            })
                          }
                          disabled={busy}
                        />
                        {t("addTextToImage.italic")}
                      </label>

                      <label>
                        <input
                          type="checkbox"
                          checked={selectedLayer.underline}
                          onChange={(event) =>
                            updateSelected({
                              underline: event.target.checked,
                            })
                          }
                          disabled={busy}
                        />
                        {t("addTextToImage.underline")}
                      </label>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          <div className={styles.previewColumn}>
            {selectedImage && (
              <div className={styles.editor}>
                <div className={styles.previewPanel}>
                  <div className={styles.sectionHeading}>
                    <span>
                      {t("addTextToImage.previewCanvas")}
                    </span>
                    <span className={styles.dimensions}>
                      {selectedImage.width.toLocaleString()} ֳ—{" "}
                      {selectedImage.height.toLocaleString()} px
                    </span>
                  </div>

                  <div
                    className={styles.stage}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={finishPointer}
                    onPointerCancel={finishPointer}
                    onLostPointerCapture={finishPointer}
                  >
                    <canvas
                      ref={canvasRef}
                      className={styles.canvas}
                      aria-label={t(
                        "addTextToImage.canvasAriaLabel",
                      )}
                    />

                    {selectedLayer &&
                      (() => {
                        const rect =
                          canvasRef.current?.getBoundingClientRect();

                        if (!rect || !rect.width) return null;

                        const scaleX =
                          rect.width / selectedImage.width;

                        const scaleY =
                          rect.height / selectedImage.height;

                        const height =
                          getLayerHeight(selectedLayer);

                        return (
                          <div
                            className={styles.selection}
                            style={{
                              left: selectedLayer.x * scaleX,
                              top: selectedLayer.y * scaleY,
                              width:
                                selectedLayer.width * scaleX,
                              height: height * scaleY,
                              transform: `rotate(${selectedLayer.rotation}deg)`,
                            }}
                          >
                            {(
                              [
                                "nw",
                                "n",
                                "ne",
                                "e",
                                "se",
                                "s",
                                "sw",
                                "w",
                              ] as const
                            ).map((handle) => (
                              <button
                                key={handle}
                                type="button"
                                className={`${styles.handle} ${styles[`handle${handle.toUpperCase()}`]}`}
                                data-text-handle={handle}
                                aria-label={t(
                                  "addTextToImage.resizeText",
                                  { direction: handle },
                                )}
                                tabIndex={-1}
                              />
                            ))}

                            <button
                              type="button"
                              className={styles.rotateHandle}
                              data-text-handle="rotate"
                              aria-label={t(
                                "addTextToImage.rotateText",
                              )}
                              tabIndex={-1}
                            />
                          </div>
                        );
                      })()}
                  </div>

                  <div className={styles.previewScale}>
                    {t("addTextToImage.previewScale", {
                      value: Math.round(previewScale * 100),
                    })}
                  </div>
                </div>

                <div className={styles.exportPanel}>
                  <div className={styles.exportSettings}>
                    <label className={styles.field}>
                      <span>
                        {t("addTextToImage.outputFormat")}
                      </span>
                      <select
                        value={format}
                        onChange={(event) =>
                          setFormat(
                            event.target.value as TextOutputFormat,
                          )
                        }
                        disabled={busy}
                      >
                        <option value="png">PNG</option>
                        <option value="jpeg">JPG</option>
                        <option value="webp">WebP</option>
                      </select>
                    </label>

                    {format !== "png" && (
                      <label className={styles.field}>
                        <span>
                          {t("addTextToImage.quality", {
                            value: quality,
                          })}
                        </span>
                        <input
                          type="range"
                          min="10"
                          max="100"
                          value={quality}
                          onChange={(event) =>
                            setQuality(Number(event.target.value))
                          }
                          disabled={busy}
                        />
                      </label>
                    )}
                  </div>

                  <div className={styles.exportActions}>
                    <button
                      type="button"
                      className={styles.secondaryButton}
                      onClick={clearAll}
                      disabled={!layers.length || busy}
                    >
                      {t("addTextToImage.clearAllLayers")}
                    </button>

                    <button
                      type="button"
                      className={styles.exportButton}
                      onClick={() => void handleExport()}
                      disabled={files.length === 0 || busy}
                    >
                      {exporting
                        ? t("addTextToImage.preparingImage")
                        : files.length > 1
                          ? t("addTextToImage.downloadAll", {
                              count: files.length,
                            })
                          : t("addTextToImage.downloadFormat", {
                              format: format.toUpperCase(),
                            })}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      {message && (
        <p className={styles.status} role="status">
          {message}
        </p>
      )}
    </section>

    <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/add-text-to-image-illustration.png"
            alt="Before and after example showing text added as an overlay on an image"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
    <RelatedToolsSection items={relatedTools} />
  </main>
);

}