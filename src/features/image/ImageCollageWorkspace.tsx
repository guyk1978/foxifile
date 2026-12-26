

"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import UploadedFileName from "@/components/UploadedFileName";
import useLocalization from "@/features/localization/useLocalization";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import { getRelatedTools } from "@/config/tools";

import { getImageSourceBlob } from "./imageFileDecoder";

import {
  applyGridLayout,
  canvasToBlob,
  createCollageCanvas,
  downloadBlob,
  getSafeBaseName,
  renderCollage,
  type CollageImageSource,
  type CollageOutputFormat,
} from "./imageCollageEngine";

import {
  createCollageHistory,
  pushCollageHistory,
  redoCollageHistory,
  undoCollageHistory,
  type CollageHistory,
  type CollageImageState,
  type CollageLayoutMode,
  type CollageShape,
  type CollageSnapshot,
} from "./imageCollageHistory";

import styles from "./ImageCollageWorkspace.module.css";

const MAX_FILE_SIZE = 40 * 1024 * 1024;
const MAX_IMAGES = 32;
const MAX_OUTPUT_PIXELS = 100_000_000;
const MAX_CANVAS_DIMENSION = 32_767;

const DEFAULT_CANVAS_WIDTH = 1200;
const DEFAULT_CANVAS_HEIGHT = 1200;

const DEFAULT_BACKGROUND = "#FFFFFF";
const DEFAULT_BORDER_COLOR = "#FFFFFF";

const SHAPES: Array<{
  value: CollageShape;
  label: string;
}> = [
  { value: "square", label: "Square" },
  { value: "circle", label: "Circle" },
  { value: "star", label: "Star" },
  { value: "triangle", label: "Triangle" },
  { value: "diamond", label: "Diamond" },
  { value: "hexagon", label: "Hexagon" },
  { value: "heart", label: "Heart" },
];

const TEMPLATES = [
  { id: "uniform", label: "Uniform grid" },
  { id: "wide", label: "Wide layout" },
  { id: "tall", label: "Tall layout" },
];

type LoadedCollageImage = {
  id: string;
  file: File;
  bitmap: ImageBitmap;
  previewUrl: string;
  width: number;
  height: number;
};

type DragState = {
  imageId: string;
  pointerId: number;
  startX: number;
  startY: number;
  originalX: number;
  originalY: number;
};

type CropDragState = {
  imageId: string;
  pointerId: number;
  startX: number;
  startY: number;
  originalOffsetX: number;
  originalOffsetY: number;
};

type ResizeSettings = {
  width: number;
  height: number;
};

function isSupportedImage(file: File): boolean {
  const extension =
    file.name.split(".").pop()?.toLowerCase() ?? "";

  return (
    file.type.startsWith("image/") ||
    ["heic", "heif"].includes(extension)
  );
}

function createImageState(
  id: string,
  width: number,
  height: number,
): CollageImageState {
  return {
    id,
    x: 0,
    y: 0,
    width,
    height,
    rotation: 0,
    shape: "square",
    imageScale: 1,
    imageOffsetX: 0,
    imageOffsetY: 0,
    borderWidth: 0,
    borderColor: DEFAULT_BORDER_COLOR,
  };
}

function createInitialSnapshot(): CollageSnapshot {
  return {
    mode: "grid",
    templateId: "uniform",
    canvasWidth: DEFAULT_CANVAS_WIDTH,
    canvasHeight: DEFAULT_CANVAS_HEIGHT,
    gap: 12,
    backgroundColor: DEFAULT_BACKGROUND,
    images: [],
    selectedImageId: null,
  };
}

function clamp(
  value: number,
  minimum: number,
  maximum: number,
): number {
  return Math.min(maximum, Math.max(minimum, value));
}

function isValidDimension(value: number): boolean {
  return (
    Number.isFinite(value) &&
    value > 0 &&
    value <= MAX_CANVAS_DIMENSION
  );
}

function getImageName(file: File): string {
  return file.name.length > 24
    ? `${file.name.slice(0, 21)}...`
    : file.name;
}

export default function ImageCollageWorkspace() {
  const { t, direction, language } = useLocalization();
  const toolContent = getToolContent(language, "image-collage");

  const { header, setHasFiles, setOpenFilePicker, setOpenUploadMenu, uploadMenuAnchorRef } =
    useToolFileState();

  const initialInputRef = useRef<HTMLInputElement>(null);
  const addInputRef = useRef<HTMLInputElement>(null);
  const menuInputRef = useRef<HTMLInputElement>(null);
  const openMenuRef = useRef<(() => void) | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const nextImageIdRef = useRef(0);

  const objectUrlsRef = useRef(new Set<string>());
  const bitmapsRef = useRef(new Map<string, ImageBitmap>());

  const dragRef = useRef<DragState | null>(null);
  const cropDragRef = useRef<CropDragState | null>(null);
  const dragStartSnapshotRef = useRef<CollageSnapshot | null>(null);

  const historyRef = useRef<CollageHistory>(
    createCollageHistory(createInitialSnapshot()),
  );

  const [history, setHistory] = useState<CollageHistory>(
    historyRef.current,
  );

  const [loadedImages, setLoadedImages] = useState<
    LoadedCollageImage[]
  >([]);

  const [zoom, setZoom] = useState(65);
  const [fitZoom, setFitZoom] = useState(65);
  const [isPreviewExpanded, setIsPreviewExpanded] = useState(false);
  const [format, setFormat] =
    useState<CollageOutputFormat>("png");

  const [quality, setQuality] = useState(92);

  

  const [resizeSettings, setResizeSettings] =
    useState<ResizeSettings>({
      width: DEFAULT_CANVAS_WIDTH,
      height: DEFAULT_CANVAS_HEIGHT,
    });

  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const snapshot = history.present;

  const selectedImage = useMemo(
    () =>
      snapshot.images.find(
        (image) => image.id === snapshot.selectedImageId,
      ) ?? null,
    [snapshot.images, snapshot.selectedImageId],
  );

  const selectedLoadedImage = useMemo(
    () =>
      loadedImages.find(
        (image) => image.id === snapshot.selectedImageId,
      ) ?? null,
    [loadedImages, snapshot.selectedImageId],
  );

  const busy = loading || exporting;

  const sources = useMemo<CollageImageSource[]>(
    () =>
      loadedImages.map((image) => ({
        id: image.id,
        source: image.bitmap,
      })),
    [loadedImages],
  );

  const updateHistory = useCallback(
    (next: CollageSnapshot) => {
      const updated = pushCollageHistory(
        historyRef.current,
        next,
      );

      historyRef.current = updated;
      setHistory(updated);
    },
    [],
  );

  const replaceSnapshot = useCallback(
    (next: CollageSnapshot) => {
      const updated = createCollageHistory(next);

      historyRef.current = updated;
      setHistory(updated);
    },
    [],
  );

  const updateSnapshot = useCallback(
    (
      updater: (
        current: CollageSnapshot,
      ) => CollageSnapshot,
    ) => {
      updateHistory(updater(historyRef.current.present));
    },
    [updateHistory],
  );

  
  const selectImage = useCallback((id: string | null) => {
    const current = historyRef.current.present;

    const next = {
      ...current,
      selectedImageId: id,
    };

    historyRef.current = {
      ...historyRef.current,
      present: next,
    };

    setHistory(historyRef.current);
  }, []);

  const updateSelectedImage = useCallback(
    (
      updater: (
        image: CollageImageState,
      ) => CollageImageState,
    ) => {
      updateSnapshot((current) => ({
        ...current,
        images: current.images.map((image) =>
          image.id === current.selectedImageId
            ? updater(image)
            : image,
        ),
      }));
    },
    [updateSnapshot],
  );

  const updateImageById = useCallback(
    (
      id: string,
      updater: (
        image: CollageImageState,
      ) => CollageImageState,
    ) => {
      updateSnapshot((current) => ({
        ...current,
        images: current.images.map((image) =>
          image.id === id ? updater(image) : image,
        ),
      }));
    },
    [updateSnapshot],
  );

  const addFiles = useCallback(
    async (selectedFiles: File[]) => {
      if (busy || selectedFiles.length === 0) return;

      setError("");
      setMessage("");
      setLoading(true);

      const added: LoadedCollageImage[] = [];
      let rejected = 0;

      try {
        const availableSlots = Math.max(
          0,
          MAX_IMAGES - loadedImages.length,
        );

        for (const file of selectedFiles) {
          if (added.length >= availableSlots) {
            rejected++;
            continue;
          }

          if (
            !isSupportedImage(file) ||
            !file.size ||
            file.size > MAX_FILE_SIZE
          ) {
            rejected++;
            continue;
          }

          let bitmap: ImageBitmap | null = null;
          let previewUrl: string | null = null;

          try {
            const sourceBlob = await getImageSourceBlob(file);

            bitmap = await createImageBitmap(sourceBlob);

            const pixels = bitmap.width * bitmap.height;

            if (
              !bitmap.width ||
              !bitmap.height ||
              pixels > MAX_OUTPUT_PIXELS ||
              bitmap.width > MAX_CANVAS_DIMENSION ||
              bitmap.height > MAX_CANVAS_DIMENSION
            ) {
              bitmap.close();
              rejected++;
              continue;
            }

            previewUrl = URL.createObjectURL(sourceBlob);

            const id = `collage-${++nextImageIdRef.current}`;

            const entry: LoadedCollageImage = {
              id,
              file,
              bitmap,
              previewUrl,
              width: bitmap.width,
              height: bitmap.height,
            };

            bitmapsRef.current.set(id, bitmap);
            objectUrlsRef.current.add(previewUrl);

            added.push(entry);
          } catch {
            bitmap?.close();
            rejected++;
          }
        }

        if (added.length > 0) {
          const combined = [...loadedImages, ...added];

          setLoadedImages(combined);

          const current = historyRef.current.present;

          const newStates = added.map((image) =>
            createImageState(
              image.id,
              image.width,
              image.height,
            ),
          );

          const allImages = [...current.images, ...newStates];

          const arranged =
            current.mode === "grid"
              ? applyGridLayout(
                  allImages,
                  current.canvasWidth,
                  current.canvasHeight,
                  current.gap,
                  current.templateId,
                )
              : allImages;

          updateHistory({
            ...current,
            images: arranged,
            selectedImageId: added[added.length - 1].id,
          });

          setMessage(
            t("imageCollage.imagesAdded", {
              count: added.length,
            }),
          );
        }

        if (rejected > 0) {
          setError(
            t("imageCollage.filesRejected", {
              count: rejected,
            }),
          );
        }
      } finally {
        setLoading(false);
      }
    },
    [
      busy,
      loadedImages,
      updateHistory,
      t,
    ],
  );

  const removeImage = useCallback(
    (id: string) => {
      const current = historyRef.current.present;

      const remaining = current.images.filter(
        (image) => image.id !== id,
      );

      const nextSelected =
        current.selectedImageId === id
          ? remaining[0]?.id ?? null
          : current.selectedImageId;

      const nextImages =
        current.mode === "grid"
          ? applyGridLayout(
              remaining,
              current.canvasWidth,
              current.canvasHeight,
              current.gap,
              current.templateId,
            )
          : remaining;

      updateHistory({
        ...current,
        images: nextImages,
        selectedImageId: nextSelected,
      });
    },
    [updateHistory],
  );

  const undo = useCallback(() => {
    const updated = undoCollageHistory(historyRef.current);

    historyRef.current = updated;
    setHistory(updated);
  }, []);

  const redo = useCallback(() => {
    const updated = redoCollageHistory(historyRef.current);

    historyRef.current = updated;
    setHistory(updated);
  }, []);

  useEffect(() => {
    setHasFiles(loadedImages.length > 0);
  }, [loadedImages.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => addInputRef.current?.click());
    setOpenUploadMenu(() => () => openMenuRef.current?.());

    return () => {
      setOpenFilePicker(null);
      setOpenUploadMenu(null);
    };
  }, [setOpenFilePicker, setOpenUploadMenu]);

  useEffect(() => {
    return () => {
      for (const url of objectUrlsRef.current) {
        URL.revokeObjectURL(url);
      }

      objectUrlsRef.current.clear();

      for (const bitmap of bitmapsRef.current.values()) {
        bitmap.close();
      }

      bitmapsRef.current.clear();
    };
  }, []);

  useEffect(() => {
    if (loadedImages.length === 0) {
      setZoom(65);
      setIsPreviewExpanded(false);
    }
  }, [loadedImages.length]);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas || loadedImages.length === 0) return;

    canvas.width = snapshot.canvasWidth;
    canvas.height = snapshot.canvasHeight;

    const context = canvas.getContext("2d");

    if (!context) return;

    try {
      renderCollage(context, snapshot, sources);
    } catch {
      setError(t("imageCollage.previewError"));
    }
  }, [snapshot, sources, loadedImages.length, t]);

  
  const changeMode = useCallback(
    (mode: CollageLayoutMode) => {
      updateSnapshot((current) => {
        const images =
          mode === "grid"
            ? applyGridLayout(
                current.images,
                current.canvasWidth,
                current.canvasHeight,
                current.gap,
                current.templateId,
              )
            : current.images;

        return {
          ...current,
          mode,
          images,
        };
      });
    },
    [updateSnapshot],
  );

  const changeTemplate = useCallback(
    (templateId: string) => {
      updateSnapshot((current) => ({
        ...current,
        templateId,
        images:
          current.mode === "grid"
            ? applyGridLayout(
                current.images,
                current.canvasWidth,
                current.canvasHeight,
                current.gap,
                templateId,
              )
            : current.images,
      }));
    },
    [updateSnapshot],
  );

  const changeGap = useCallback(
    (gap: number) => {
      updateSnapshot((current) => ({
        ...current,
        gap,
        images:
          current.mode === "grid"
            ? applyGridLayout(
                current.images,
                current.canvasWidth,
                current.canvasHeight,
                gap,
                current.templateId,
              )
            : current.images,
      }));
    },
    [updateSnapshot],
  );

  const changeCanvasSize = useCallback(
    (width: number, height: number) => {
      if (
        !isValidDimension(width) ||
        !isValidDimension(height) ||
        width * height > MAX_OUTPUT_PIXELS
      ) {
        setError(t("imageCollage.canvasSizeError"));
        return;
      }

      setError("");

      updateSnapshot((current) => ({
        ...current,
        canvasWidth: width,
        canvasHeight: height,
        images:
          current.mode === "grid"
            ? applyGridLayout(
                current.images,
                width,
                height,
                current.gap,
                current.templateId,
              )
            : current.images,
      }));

      setResizeSettings({ width, height });
    },
    [updateSnapshot, t],
  );

  const changeBackground = useCallback(
    (backgroundColor: string) => {
      updateSnapshot((current) => ({
        ...current,
        backgroundColor,
      }));
    },
    [updateSnapshot],
  );

  
  const [applyShapeToAll, setApplyShapeToAll] = useState(false);
  const [applyBorderWidthToAll, setApplyBorderWidthToAll] = useState(false);
  const [applyBorderColorToAll, setApplyBorderColorToAll] = useState(false);

  const changeShape = useCallback(
    (shape: CollageShape) => {
      if (applyShapeToAll) {
        updateSnapshot((current) => ({
          ...current,
          images: current.images.map((image) => ({
            ...image,
            shape,
          })),
        }));
        return;
      }

      updateSelectedImage((image) => ({
        ...image,
        shape,
      }));
    },
    [applyShapeToAll, updateSelectedImage, updateSnapshot],
  );

  const changeBorderWidth = useCallback(
    (borderWidth: number) => {
      const nextWidth = clamp(borderWidth, 0, 30);

      if (applyBorderWidthToAll) {
        updateSnapshot((current) => ({
          ...current,
          images: current.images.map((image) => ({
            ...image,
            borderWidth: nextWidth,
          })),
        }));
        return;
      }

      updateSelectedImage((image) => ({
        ...image,
        borderWidth: nextWidth,
      }));
    },
    [applyBorderWidthToAll, updateSelectedImage, updateSnapshot],
  );

  const changeBorderColor = useCallback(
    (borderColor: string) => {
      if (applyBorderColorToAll) {
        updateSnapshot((current) => ({
          ...current,
          images: current.images.map((image) => ({
            ...image,
            borderColor,
          })),
        }));
        return;
      }

      updateSelectedImage((image) => ({
        ...image,
        borderColor,
      }));
    },
    [applyBorderColorToAll, updateSelectedImage, updateSnapshot],
  );


  const rotateSelected = useCallback(
    (degrees: number) => {
      updateSelectedImage((image) => ({
        ...image,
        rotation: (image.rotation + degrees) % 360,
      }));
    },
    [updateSelectedImage],
  );

  const changeCropScale = useCallback(
    (imageScale: number) => {
      updateSelectedImage((image) => ({
        ...image,
        imageScale: clamp(imageScale, 1, 4),
      }));
    },
    [updateSelectedImage],
  );

  const resetCrop = useCallback(() => {
    updateSelectedImage((image) => ({
      ...image,
      imageScale: 1,
      imageOffsetX: 0,
      imageOffsetY: 0,
    }));
  }, [updateSelectedImage]);

  const moveImage = useCallback(
    (id: string, deltaX: number, deltaY: number) => {
      updateImageById(id, (image) => ({
        ...image,
        x: clamp(
          image.x + deltaX,
          -image.width * 0.9,
          snapshot.canvasWidth - image.width * 0.1,
        ),
        y: clamp(
          image.y + deltaY,
          -image.height * 0.9,
          snapshot.canvasHeight - image.height * 0.1,
        ),
      }));
    },
    [snapshot.canvasHeight, snapshot.canvasWidth, updateImageById],
  );

  const reorderImages = useCallback(
    (sourceId: string, targetId: string) => {
      if (sourceId === targetId) return;

      updateSnapshot((current) => {
        const images = [...current.images];

        const sourceIndex = images.findIndex(
          (image) => image.id === sourceId,
        );

        const targetIndex = images.findIndex(
          (image) => image.id === targetId,
        );

        if (sourceIndex < 0 || targetIndex < 0) {
          return current;
        }

        const [moved] = images.splice(sourceIndex, 1);
        images.splice(targetIndex, 0, moved);

        return {
          ...current,
          images:
            current.mode === "grid"
              ? applyGridLayout(
                  images,
                  current.canvasWidth,
                  current.canvasHeight,
                  current.gap,
                  current.templateId,
                )
              : images,
        };
      });
    },
    [updateSnapshot],
  );

  const handleCanvasPointerDown = useCallback(
    (event: React.PointerEvent<HTMLCanvasElement>) => {
      if (!selectedImage || !snapshot.images.length) return;

      const startSnapshot = historyRef.current.present;

      dragStartSnapshotRef.current = {
        ...startSnapshot,
        images: startSnapshot.images.map((image) => ({
          ...image,
        })),
      };

      const rect = event.currentTarget.getBoundingClientRect();

      const scaleX = snapshot.canvasWidth / rect.width;
      const scaleY = snapshot.canvasHeight / rect.height;

      dragRef.current = {
        imageId: selectedImage.id,
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        originalX: selectedImage.x,
        originalY: selectedImage.y,
      };

      (
        event.currentTarget as HTMLCanvasElement
      ).setPointerCapture(event.pointerId);

      if (snapshot.mode === "free") {
        event.preventDefault();
      }

      void scaleX;
      void scaleY;
    },
    [
      selectedImage,
      snapshot.images.length,
      snapshot.mode,
      snapshot.canvasHeight,
      snapshot.canvasWidth,
    ],
  );

  const handleCanvasPointerMove = useCallback(
    (event: React.PointerEvent<HTMLCanvasElement>) => {
      const drag = dragRef.current;

      if (
        !drag ||
        drag.pointerId !== event.pointerId ||
        snapshot.mode !== "free"
      ) {
        return;
      }

      const rect = event.currentTarget.getBoundingClientRect();

      const scaleX = snapshot.canvasWidth / rect.width;
      const scaleY = snapshot.canvasHeight / rect.height;

      const deltaX =
        (event.clientX - drag.startX) * scaleX;

      const deltaY =
        (event.clientY - drag.startY) * scaleY;

      const current = historyRef.current.present;

      const nextImages = current.images.map((image) =>
        image.id === drag.imageId
          ? {
              ...image,
              x: drag.originalX + deltaX,
              y: drag.originalY + deltaY,
            }
          : image,
      );

      const next = {
        ...current,
        images: nextImages,
      };

      historyRef.current = {
        ...historyRef.current,
        present: next,
      };

      setHistory(historyRef.current);
    },
    [snapshot.mode, snapshot.canvasHeight, snapshot.canvasWidth],
  );

  const handleCanvasPointerUp = useCallback(
    (event: React.PointerEvent<HTMLCanvasElement>) => {
      const drag = dragRef.current;

      if (!drag || drag.pointerId !== event.pointerId) return;

      dragRef.current = null;

      const dragStart = dragStartSnapshotRef.current;
      dragStartSnapshotRef.current = null;

      if (!dragStart) return;

      const current = historyRef.current.present;

      const next = pushCollageHistory(
        {
          ...historyRef.current,
          present: dragStart,
          future: [],
        },
        current,
      );

      historyRef.current = next;
      setHistory(next);
    },
    [],
  );

  const getFitZoom = useCallback(() => {
    const viewport = viewportRef.current;

    if (!viewport) return null;

    const availableWidth = Math.max(1, viewport.clientWidth - 32);
    const availableHeight = Math.max(1, viewport.clientHeight - 32);

    const fit = Math.min(
      availableWidth / snapshot.canvasWidth,
      availableHeight / snapshot.canvasHeight,
      1,
    );

    return Math.max(1, Math.floor(fit * 100));
  }, [snapshot.canvasHeight, snapshot.canvasWidth]);

  const fitCanvas = useCallback(() => {
    const nextFitZoom = getFitZoom();

    if (nextFitZoom === null) return;

    setFitZoom(nextFitZoom);
    setZoom(nextFitZoom);
  }, [getFitZoom]);

  const changeZoom = useCallback((value: number) => {
    setZoom(clamp(value, 0, isPreviewExpanded ? fitZoom : 400));
  }, [fitZoom, isPreviewExpanded]);

  useEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    const updateFit = () => {
      const nextFitZoom = getFitZoom();

      if (nextFitZoom === null) return;

      setFitZoom(nextFitZoom);
      if (isPreviewExpanded) {
        setZoom((currentZoom) => Math.min(currentZoom, nextFitZoom));
      }
    };

    const observer = new ResizeObserver(updateFit);
    observer.observe(viewport);
    updateFit();

    return () => observer.disconnect();
  }, [getFitZoom, isPreviewExpanded]);

  useEffect(() => {
    if (!isPreviewExpanded) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsPreviewExpanded(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPreviewExpanded]);

  const handleUndo = useCallback(() => {
    undo();
    setError("");
    setMessage("");
  }, [undo]);

  const handleRedo = useCallback(() => {
    redo();
    setError("");
    setMessage("");
  }, [redo]);

  
  const clearCollage = useCallback(() => {
    replaceSnapshot(createInitialSnapshot());
    setLoadedImages([]);
    setError("");
    setMessage("");
    setZoom(65);
    setResizeSettings({
      width: DEFAULT_CANVAS_WIDTH,
      height: DEFAULT_CANVAS_HEIGHT,
    });
  }, [replaceSnapshot]);

  const updateCropOffset = useCallback(
    (id: string, offsetX: number, offsetY: number) => {
      updateImageById(id, (image) => ({
        ...image,
        imageOffsetX: clamp(offsetX, -1, 1),
        imageOffsetY: clamp(offsetY, -1, 1),
      }));
    },
    [updateImageById],
  );

  const handleImageDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();

      const files = Array.from(event.dataTransfer.files);

      if (files.length > 0) {
        void addFiles(files);
      }
    },
    [addFiles],
  );

  const handleReorderDrop = useCallback(
    (event: React.DragEvent<HTMLButtonElement>, targetId: string) => {
      event.preventDefault();

      const sourceId =
        event.dataTransfer.getData("text/collage-image");

      if (sourceId) {
        reorderImages(sourceId, targetId);
      }
    },
    [reorderImages],
  );

  const startReorder = useCallback(
    (
      event: React.DragEvent<HTMLButtonElement>,
      sourceId: string,
    ) => {
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData(
        "text/collage-image",
        sourceId,
      );
    },
    [],
  );

  const handleInputChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(event.currentTarget.files ?? []);
      event.currentTarget.value = "";

      if (files.length > 0) {
        void addFiles(files);
      }
    },
    [addFiles],
  );

  const handleExport = useCallback(async () => {
    if (snapshot.images.length === 0 || exporting) return;

    const outputWidth = Math.round(resizeSettings.width);
    const outputHeight = Math.round(resizeSettings.height);

    if (
      !isValidDimension(outputWidth) ||
      !isValidDimension(outputHeight) ||
      outputWidth * outputHeight > MAX_OUTPUT_PIXELS
    ) {
      setError(t("imageCollage.exportSizeError"));
      return;
    }

    setExporting(true);
    setError("");
    setMessage("");

    try {
      const scaleX = outputWidth / snapshot.canvasWidth;
      const scaleY = outputHeight / snapshot.canvasHeight;

      const outputSnapshot: CollageSnapshot = {
        ...snapshot,
        canvasWidth: outputWidth,
        canvasHeight: outputHeight,
        gap: snapshot.gap * Math.min(scaleX, scaleY),
        images: snapshot.images.map((image) => ({
          ...image,
          x: image.x * scaleX,
          y: image.y * scaleY,
          width: image.width * scaleX,
          height: image.height * scaleY,
          borderWidth:
            image.borderWidth * Math.min(scaleX, scaleY),
        })),
      };

      const canvas = createCollageCanvas(
        outputSnapshot,
        sources,
      );

      const blob = await canvasToBlob(
        canvas,
        format,
        quality / 100,
      );

      const baseName = getSafeBaseName(
        loadedImages[0]?.file.name ?? "image-collage",
      );

      downloadBlob(
        blob,
        `${baseName}-collage.${format}`,
      );

      setMessage(t("imageCollage.exportSuccess"));
    } catch {
      setError(t("imageCollage.exportError"));
    } finally {
      setExporting(false);
    }
  }, [
    snapshot,
    resizeSettings,
    exporting,
    sources,
    format,
    quality,
    loadedImages,
    t,
  ]);

  const relatedTools =
    getRelatedTools("image-collage", "image", 12) ?? [];


      
  return (
    <main className={styles.page} dir={direction}>
      {loadedImages.length === 0 ? (
        <div className={styles.emptyState}>
          <div className="tool-page-header">
            {header}
          </div>

          <GlobalToolUploadArea
            inputRef={initialInputRef}
            onChange={handleInputChange}
            onFilesDrop={(files) =>
              void addFiles(Array.from(files))
            }
            disabled={busy}
            accept="image/*,.heic,.heif"
            multiple
            emptyState
            instructionText="Drag and drop your images here"
            triggerLabel="Upload images"
            helperText="Your files are processed locally in your browser and are not uploaded."
            showTrigger
            wrapperClassName="compress-image-upload-area clean-upload-area ff-global-upload-frame"
          />
        </div>
      ) : (
        <div className={styles.workspace}>
          <UploadSourceMenu
            inputRef={menuInputRef}
            openMenuRef={openMenuRef}
            menuAnchorRef={uploadMenuAnchorRef}
            showTrigger={false}
            showHelper={false}
            onChange={handleInputChange}
            accept="image/*,.heic,.heif"
            multiple
            disabled={busy || loadedImages.length >= MAX_IMAGES}
          />
          <input
            ref={addInputRef}
            type="file"
            accept="image/*,.heic,.heif"
            multiple
            className={styles.hiddenInput}
            onChange={handleInputChange}
          />

          <div className={styles.toolbar}>
            <div className={styles.toolbarGroup}>
              <button
                type="button"
                className={styles.button}
                onClick={handleUndo}
                disabled={history.past.length === 0 || busy}
              >
                {t("imageCollage.undo")}
              </button>

              <button
                type="button"
                className={styles.button}
                onClick={handleRedo}
                disabled={history.future.length === 0 || busy}
              >
                {t("imageCollage.redo")}
              </button>
            </div>

            <div className={styles.toolbarGroup}>
              <button
                type="button"
                className={
                  snapshot.mode === "grid"
                    ? `${styles.button} ${styles.activeButton}`
                    : styles.button
                }
                onClick={() => changeMode("grid")}
                disabled={busy}
              >
                {t("imageCollage.grid")}
              </button>

              <button
                type="button"
                className={
                  snapshot.mode === "free"
                    ? `${styles.button} ${styles.activeButton}`
                    : styles.button
                }
                onClick={() => changeMode("free")}
                disabled={busy}
              >
                {t("imageCollage.freeLayout")}
              </button>
            </div>

            <div className={styles.toolbarGroup}>
              <button
                type="button"
                className={styles.button}
                onClick={() => changeZoom(zoom - 10)}
                disabled={zoom <= 0}
              >
                גˆ’
              </button>

              <span className={styles.rangeValue}>
                {zoom}%
              </span>

              <button
                type="button"
                className={styles.button}
                onClick={() => changeZoom(zoom + 10)}
                disabled={zoom >= 400}
              >
                +
              </button>

              <button
                type="button"
                className={styles.button}
                onClick={fitCanvas}
              >
                {t("imageCollage.fit")}
              </button>
            </div>

            <div className={styles.toolbarGroup}>
              <button
                type="button"
                className={styles.secondaryButton}
                onClick={() => openMenuRef.current?.()}
                disabled={busy || loadedImages.length >= MAX_IMAGES}
              >
                {t("imageCollage.addImages")}
              </button>

              <button
                type="button"
                className={styles.button}
                onClick={clearCollage}
                disabled={busy}
              >
                {t("imageCollage.clear")}
              </button>
            </div>
          </div>

          <div className={styles.editor}>
            <section
              className={
                isPreviewExpanded
                  ? `${styles.canvasPanel} ${styles.canvasPanelExpanded}`
                  : styles.canvasPanel
              }
            >
              <div className={styles.panelHeading}>
                <strong>{t("imageCollage.canvas")}</strong>
                <span className={styles.count}>
                  {t("imageCollage.imageCount", {
                    count: snapshot.images.length,
                    max: MAX_IMAGES,
                  })}
                </span>
              </div>

              <div
                ref={viewportRef}
                className={styles.canvasViewport}
                onDragOver={(event) => event.preventDefault()}
                onDrop={handleImageDrop}
              >
                <button
                  type="button"
                  className={styles.previewExpandButton}
                  onClick={() => setIsPreviewExpanded(true)}
                  aria-label={t("imageCollage.expandPreview")}
                  title={t("imageCollage.expandPreview")}
                >
                  ג†—
                </button>
                <div
                  className={styles.canvasWrapper}
                  style={{
                    width: `${snapshot.canvasWidth * zoom / 100}px`,
                    height: `${snapshot.canvasHeight * zoom / 100}px`,
                  }}
                >
                  <canvas
                    ref={canvasRef}
                    className={styles.canvas}
                    style={{
                      width: "100%",
                      height: "100%",
                      touchAction: "none",
                    }}
                    onPointerDown={handleCanvasPointerDown}
                    onPointerMove={handleCanvasPointerMove}
                    onPointerUp={handleCanvasPointerUp}
                    onPointerCancel={handleCanvasPointerUp}
                  />
                </div>
              </div>

              {isPreviewExpanded && (
                <div className={styles.previewExpandedToolbar}>
                  <label className={styles.previewZoomControl}>
                    <span>{t("imageCollage.previewZoom")}</span>
                    <input
                      type="range"
                      min={1}
                      max={fitZoom}
                      step={1}
                      value={Math.min(zoom, fitZoom)}
                      onChange={(event) =>
                        changeZoom(Number(event.target.value))
                      }
                    />
                    <span className={styles.rangeValue}>{zoom}%</span>
                  </label>

                  <button
                    type="button"
                    className={styles.previewCloseButton}
                    onClick={() => setIsPreviewExpanded(false)}
                  >
                    {t("common.close")}
                  </button>
                </div>
              )}

              <div className={styles.imageStrip}>
                <div className={styles.imageStripHeader}>
                  <strong>{t("imageCollage.images")}</strong>
                  <span className={styles.count}>
                    {t("imageCollage.dragToReorder")}
                  </span>
                </div>

                <div className={styles.imageList}>
                  {snapshot.images.map((image, index) => {
                    const loaded = loadedImages.find(
                      (item) => item.id === image.id,
                    );

                    if (!loaded) return null;

                    const selected =
                      image.id === snapshot.selectedImageId;

                    return (
                      <button
                        key={image.id}
                        type="button"
                        draggable
                        className={
                          selected
                            ? `${styles.imageItem} ${styles.selectedImageItem}`
                            : styles.imageItem
                        }
                        onClick={() => selectImage(image.id)}
                        onDragStart={(event) =>
                          startReorder(event, image.id)
                        }
                        onDragOver={(event) =>
                          event.preventDefault()
                        }
                        onDrop={(event) =>
                          handleReorderDrop(event, image.id)
                        }
                        title={loaded.file.name}
                      >
                        <img
                          src={loaded.previewUrl}
                          alt={`Collage image ${index + 1}`}
                          className={styles.imageThumbnail}
                        />

                        <span className={styles.imageName}>
                          {index + 1}. {getImageName(loaded.file)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            <aside className={styles.panel}>
              <div className={styles.panelHeading}>
                <strong>{t("imageCollage.imageSettings")}</strong>
                {selectedLoadedImage && (
                  <span className={styles.count}>
                    {t("imageCollage.selected")}
                  </span>
                )}
              </div>

              {selectedImage && selectedLoadedImage ? (
                <>
                  <div className={styles.settingGroup}>
                    <label className={styles.settingLabel}>
                      {t("imageCollage.file")}
                    </label>
                    <UploadedFileName
                      value={selectedLoadedImage.file.name}
                      focusable={false}
                    />
                  </div>

                  
<div className={styles.settingGroup}>
  <label className={styles.settingLabel}>
    {t("imageCollage.shape")}
  </label>

  <div className={styles.shapeGrid}>
    {SHAPES.map((shape) => (
      <button
        key={shape.value}
        type="button"
        className={
          selectedImage.shape === shape.value
            ? `${styles.shapeButton} ${styles.selectedShapeButton}`
            : styles.shapeButton
        }
        onClick={() => changeShape(shape.value)}
      >
        {t(`imageCollage.shape.${shape.value}`)}
      </button>
    ))}
  </div>

  <label
    className={styles.settingHint}
    style={{ display: "flex", alignItems: "center", gap: 8 }}
  >
    <input
      type="checkbox"
      checked={applyShapeToAll}
      onChange={(event) => setApplyShapeToAll(event.target.checked)}
      style={{ accentColor: "#2563EB" }}
    />
    {t("imageCollage.applyShapeToAll")}
  </label>
</div>

<div className={styles.settingGroup}>
  <label className={styles.settingLabel}>
    {t("imageCollage.imageScale")}
  </label>

  <div className={styles.rangeControl}>
    <input
      type="range"
      min="1"
      max="4"
      step="0.05"
      value={selectedImage.imageScale}
      className={styles.rangeInput}
      onChange={(event) =>
        changeCropScale(Number(event.target.value))
      }
    />
    <span className={styles.rangeValue}>
      {selectedImage.imageScale.toFixed(2)}ֳ—
    </span>
  </div>

  <button
    type="button"
    className={styles.button}
    onClick={resetCrop}
  >
    {t("imageCollage.resetCrop")}
  </button>
</div>

<div className={styles.settingGroup}>
  <label className={styles.settingLabel}>
    {t("imageCollage.cropHorizontal")}
  </label>

  <input
    type="range"
    min="-1"
    max="1"
    step="0.01"
    value={selectedImage.imageOffsetX}
    className={styles.rangeInput}
    onChange={(event) =>
      updateCropOffset(
        selectedImage.id,
        Number(event.target.value),
        selectedImage.imageOffsetY,
      )
    }
  />
</div>

<div className={styles.settingGroup}>
  <label className={styles.settingLabel}>
    {t("imageCollage.cropVertical")}
  </label>

  <input
    type="range"
    min="-1"
    max="1"
    step="0.01"
    value={selectedImage.imageOffsetY}
    className={styles.rangeInput}
    onChange={(event) =>
      updateCropOffset(
        selectedImage.id,
        selectedImage.imageOffsetX,
        Number(event.target.value),
      )
    }
  />
</div>

<div className={styles.settingGroup}>
  <label className={styles.settingLabel}>
    {t("imageCollage.rotation")}
  </label>

  <div className={styles.toolbarGroup}>
    <button
      type="button"
      className={styles.button}
      onClick={() => rotateSelected(-90)}
    >
      {t("imageCollage.rotateLeft")}
    </button>

    <button
      type="button"
      className={styles.button}
      onClick={() => rotateSelected(90)}
    >
      {t("imageCollage.rotateRight")}
    </button>
  </div>
</div>

{snapshot.mode === "free" && (
  <div className={styles.settingGroup}>
    <label className={styles.settingLabel}>
      {t("imageCollage.position")}
    </label>

    <div className={styles.toolbarGroup}>
      <button
        type="button"
        className={styles.button}
        onClick={() => moveImage(selectedImage.id, -10, 0)}
      >
        ג†
      </button>

      <button
        type="button"
        className={styles.button}
        onClick={() => moveImage(selectedImage.id, 10, 0)}
      >
        ג†’
      </button>

      <button
        type="button"
        className={styles.button}
        onClick={() => moveImage(selectedImage.id, 0, -10)}
      >
        ג†‘
      </button>

      <button
        type="button"
        className={styles.button}
        onClick={() => moveImage(selectedImage.id, 0, 10)}
      >
        ג†“
      </button>
    </div>
  </div>
)}

<div className={styles.settingGroup}>
  <label className={styles.settingLabel}>
    {t("imageCollage.borderWidth")}
  </label>

  <div className={styles.rangeControl}>
    <input
      type="range"
      min="0"
      max="30"
      step="1"
      value={selectedImage.borderWidth}
      className={styles.rangeInput}
      onChange={(event) =>
        changeBorderWidth(Number(event.target.value))
      }
    />

    <span className={styles.rangeValue}>
      {selectedImage.borderWidth}px
    </span>
  </div>

  <label
    className={styles.settingHint}
    style={{ display: "flex", alignItems: "center", gap: 8 }}
  >
    <input
      type="checkbox"
      checked={applyBorderWidthToAll}
      onChange={(event) =>
        setApplyBorderWidthToAll(event.target.checked)
      }
      style={{ accentColor: "#2563EB" }}
    />
    {t("imageCollage.applyBorderWidthToAll")}
  </label>
</div>

<div className={styles.settingGroup}>
  <label className={styles.settingLabel}>
    {t("imageCollage.borderColor")}
  </label>

  <input
    type="color"
    value={selectedImage.borderColor}
    className={styles.colorInput}
    onChange={(event) =>
      changeBorderColor(event.target.value)
    }
  />

  <label
    className={styles.settingHint}
    style={{ display: "flex", alignItems: "center", gap: 8 }}
  >
    <input
      type="checkbox"
      checked={applyBorderColorToAll}
      onChange={(event) =>
        setApplyBorderColorToAll(event.target.checked)
      }
      style={{ accentColor: "#2563EB" }}
    />
    {t("imageCollage.applyBorderColorToAll")}
  </label>
</div>


                  <button
                    type="button"
                    className={styles.button}
                    onClick={() => removeImage(selectedImage.id)}
                  >
                    {t("imageCollage.removeSelected")}
                  </button>
                </>
              ) : (
                <p className={styles.settingHint}>
                  {t("imageCollage.selectImageHint")}
                </p>
              )}

              <div className={styles.panelHeading}>
                <strong>{t("imageCollage.layoutSettings")}</strong>
              </div>

              {snapshot.mode === "grid" && (
                <div className={styles.settingGroup}>
                  <label className={styles.settingLabel}>
                    {t("imageCollage.gridLayout")}
                  </label>

                  <select
                    className={styles.select}
                    value={snapshot.templateId}
                    onChange={(event) =>
                      changeTemplate(event.target.value)
                    }
                  >
                    {TEMPLATES.map((template) => (
                      <option
                        key={template.id}
                        value={template.id}
                      >
                        {t(`imageCollage.template.${template.id}`)}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {snapshot.mode === "grid" && (
                <div className={styles.settingGroup}>
                  <label className={styles.settingLabel}>
                    {t("imageCollage.spacing")}
                  </label>

                  <input
                    type="range"
                    min="0"
                    max="60"
                    step="1"
                    value={snapshot.gap}
                    className={styles.rangeInput}
                    onChange={(event) =>
                      changeGap(Number(event.target.value))
                    }
                  />

                  <span className={styles.rangeValue}>
                    {snapshot.gap}px
                  </span>
                </div>
              )}

              <div className={styles.settingGroup}>
                <label className={styles.settingLabel}>
                  {t("imageCollage.backgroundColor")}
                </label>

                <input
                  type="color"
                  value={snapshot.backgroundColor}
                  className={styles.colorInput}
                  onChange={(event) =>
                    changeBackground(event.target.value)
                  }
                />
              </div>

              <div className={styles.settingGroup}>
                <label className={styles.settingLabel}>
                  {t("imageCollage.canvasWidth")}
                </label>

                <input
                  type="number"
                  min="1"
                  max={MAX_CANVAS_DIMENSION}
                  value={snapshot.canvasWidth}
                  className={styles.input}
                  onChange={(event) =>
                    changeCanvasSize(
                      Number(event.target.value),
                      snapshot.canvasHeight,
                    )
                  }
                />
              </div>

              <div className={styles.settingGroup}>
                <label className={styles.settingLabel}>
                  {t("imageCollage.canvasHeight")}
                </label>

                <input
                  type="number"
                  min="1"
                  max={MAX_CANVAS_DIMENSION}
                  value={snapshot.canvasHeight}
                  className={styles.input}
                  onChange={(event) =>
                    changeCanvasSize(
                      snapshot.canvasWidth,
                      Number(event.target.value),
                    )
                  }
                />
              </div>

              <div className={styles.exportSection}>
                <div className={styles.panelHeading}>
                  <strong>{t("imageCollage.export")}</strong>
                </div>

                <div className={styles.settingGroup}>
                  <label className={styles.settingLabel}>
                    {t("imageCollage.format")}
                  </label>

                  <select
                    className={styles.select}
                    value={format}
                    onChange={(event) =>
                      setFormat(
                        event.target.value as CollageOutputFormat,
                      )
                    }
                  >
                    <option value="png">PNG</option>
                    <option value="jpeg">JPEG</option>
                    <option value="webp">WebP</option>
                  </select>
                </div>

                <div className={styles.exportGrid}>
                  <div className={styles.settingGroup}>
                    <label className={styles.settingLabel}>
                      {t("imageCollage.exportWidth")}
                    </label>

                    <input
                      type="number"
                      min="1"
                      max={MAX_CANVAS_DIMENSION}
                      value={resizeSettings.width}
                      className={styles.input}
                      onChange={(event) =>
                        setResizeSettings((current) => ({
                          ...current,
                          width: Number(event.target.value),
                        }))
                      }
                    />
                  </div>

                  <div className={styles.settingGroup}>
                    <label className={styles.settingLabel}>
                      {t("imageCollage.exportHeight")}
                    </label>

                    <input
                      type="number"
                      min="1"
                      max={MAX_CANVAS_DIMENSION}
                      value={resizeSettings.height}
                      className={styles.input}
                      onChange={(event) =>
                        setResizeSettings((current) => ({
                          ...current,
                          height: Number(event.target.value),
                        }))
                      }
                    />
                  </div>
                </div>

                {format !== "png" && (
                  <div className={styles.settingGroup}>
                    <label className={styles.settingLabel}>
                      {t("imageCollage.quality")}
                    </label>

                    <input
                      type="range"
                      min="10"
                      max="100"
                      step="1"
                      value={quality}
                      className={styles.rangeInput}
                      onChange={(event) =>
                        setQuality(Number(event.target.value))
                      }
                    />

                    <span className={styles.rangeValue}>
                      {quality}%
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  className={`${styles.button} ${styles.primaryButton}`}
                  onClick={() => void handleExport()}
                  disabled={busy || snapshot.images.length === 0}
                >
                  {exporting
                    ? t("imageCollage.exporting")
                    : t("imageCollage.download")}
                </button>
              </div>

              {message && (
                <p className={styles.status} role="status">
                  {message}
                </p>
              )}

              {error && (
                <p className={styles.error} role="alert">
                  {error}
                </p>
              )}
            </aside>
          </div>
        </div>
      )}

      <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/image-collage-illustration.png"
            alt="Several individual photos combined into one organized image collage"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}