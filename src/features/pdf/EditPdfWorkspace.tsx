"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type DragEvent as ReactDragEvent,
} from "react";
import type { PDFDocumentLoadingTask, PDFDocumentProxy } from "pdfjs-dist";
import { degrees, PDFDocument } from "pdf-lib";
import { saveBrandedPdf } from "@/lib/branding/pdf-branding";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";

type TextItem = {
  id: string;
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
  direction?: "ltr" | "rtl";
  textAlign?: "left" | "center" | "right";
  fontSize?: number;
  fontColor?: string;
  fontWeight?: "normal" | "bold";
  opacity?: number;
  rotation?: number;
};

type ImageItem = {
  id: string;
  src: string;
  x: number;
  y: number;
  width: number;
  height: number;
  opacity?: number;
  rotation?: number;
};

type ResizeState = {
  id: string;
  pointerId: number;
  startX: number;
  startY: number;
  itemWidth: number;
  itemHeight: number;
};

type RotateState = {
  id: string;
  pointerId: number;
  centerX: number;
  centerY: number;
  startAngle: number;
  initialRotation: number;
};

type DragState = {
  id: string;
  pointerId: number;
  startX: number;
  startY: number;
  itemX: number;
  itemY: number;
};

const INITIAL_TEXT_POSITION = { x: 0.1, y: 0.1, width: 0.65, height: 0.18 };

export default function EditPdfWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "edit-pdf");

  const [file, setFile] = useState<File | null>(null);
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState("");
  const [textInput, setTextInput] = useState("");
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const relatedTools = getRelatedTools("edit-pdf", "pdf", 12);
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();

  const [defaultFontSize, setDefaultFontSize] = useState(16);
  const [defaultFontColor, setDefaultFontColor] = useState("#111111");
  const [defaultFontWeight, setDefaultFontWeight] = useState<"normal" | "bold">("normal");

  const [pageItems, setPageItems] = useState<Record<number, TextItem[]>>({});
  const [pageImages, setPageImages] = useState<Record<number, ImageItem[]>>({});
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [selectedItemType, setSelectedItemType] = useState<"text" | "image" | null>(null);
  const [pageSize, setPageSize] = useState({ width: 0, height: 0 });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pdfInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const pageShellRef = useRef<HTMLDivElement>(null);
  const loadingTaskRef = useRef<PDFDocumentLoadingTask | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const resizeRef = useRef<ResizeState | null>(null);
  const rotateRef = useRef<RotateState | null>(null);
  const imageDragRef = useRef<DragState | null>(null);
  const imageResizeRef = useRef<ResizeState | null>(null);
  const imageRotateRef = useRef<RotateState | null>(null);

  useEffect(() => {
    setHasFiles(file !== null);
  }, [file, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => pdfInputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  const currentItems = pageItems[pageNumber] ?? [];
  const currentImages = pageImages[pageNumber] ?? [];

  const selectedTextItem =
    selectedItemType === "text"
      ? currentItems.find((item) => item.id === selectedItemId) ?? null
      : null;

  const selectedImageItem =
    selectedItemType === "image"
      ? currentImages.find((item) => item.id === selectedItemId) ?? null
      : null;

  useEffect(() => {
    let cancelled = false;

    async function renderPage() {
      if (!pdf || !canvasRef.current) return;

      try {
        const page = await pdf.getPage(pageNumber);
        if (cancelled || !canvasRef.current) return;

        const viewport = page.getViewport({ scale: 1.35 });
        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error(t("editPdf.pdfPageDisplayError"));
        }

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        setPageSize({
          width: viewport.width,
          height: viewport.height,
        });

        await page.render({ canvas, viewport }).promise;
        page.cleanup();
      } catch {
        if (!cancelled) {
          setError(t("editPdf.pdfPageDisplayFallback"));
        }
      }
    }

    void renderPage();

    return () => {
      cancelled = true;
    };
  }, [pdf, pageNumber, t]);

  useEffect(() => {
    return () => {
      void loadingTaskRef.current?.destroy().catch(() => undefined);
    };
  }, []);

  async function loadPdfFile(selected: File) {
    setError("");
    setPdf(null);
    setFile(null);
    setPageNumber(1);
    setPageItems({});
    setPageImages({});
    setSelectedItemId(null);
    setSelectedItemType(null);
    setPageSize({ width: 0, height: 0 });

    if (
      selected.type !== "application/pdf" &&
      !selected.name.toLowerCase().endsWith(".pdf")
    ) {
      setError(t("editPdf.selectPdfError"));
      return;
    }

    setIsLoading(true);

    try {
      await loadingTaskRef.current?.destroy().catch(() => undefined);

      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

      const task = pdfjs.getDocument({
        data: new Uint8Array(await selected.arrayBuffer()),
        disableWorkerRendering: true,
      });

      loadingTaskRef.current = task;
      const document = await task.promise;

      setFile(selected);
      setPdf(document);
    } catch {
      setError(t("editPdf.openPdfError"));
    } finally {
      setIsLoading(false);
    }
  }

  function handleDragOver(event: ReactDragEvent<HTMLDivElement>) {
    event.preventDefault();
    event.stopPropagation();
    setIsDraggingOver(true);
  }

  function handleDragLeave(event: ReactDragEvent<HTMLDivElement>) {
    event.preventDefault();
    event.stopPropagation();
    setIsDraggingOver(false);
  }

  function handleDrop(event: ReactDragEvent<HTMLDivElement>) {
    event.preventDefault();
    event.stopPropagation();
    setIsDraggingOver(false);

    const droppedFile = event.dataTransfer.files?.[0];
    if (droppedFile) {
      void loadPdfFile(droppedFile);
    }
  }

  async function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const selected = event.target.files?.[0] ?? null;
    if (selected) {
      void loadPdfFile(selected);
    }
  }

  function updatePageItems(
    updater: (items: TextItem[]) => TextItem[],
  ) {
    setPageItems((current) => ({
      ...current,
      [pageNumber]: updater(current[pageNumber] ?? []),
    }));
  }

  function updatePageImages(
    updater: (images: ImageItem[]) => ImageItem[],
  ) {
    setPageImages((current) => ({
      ...current,
      [pageNumber]: updater(current[pageNumber] ?? []),
    }));
  }

  function normalizeRotation(value: number): number {
    const normalized = ((value % 360) + 360) % 360;
    return normalized > 180 ? normalized - 360 : normalized;
  }

  function updateSelectedRotation(value: number) {
    if (!selectedItemId || !selectedItemType || !Number.isFinite(value)) return;

    const rotation = Math.max(-360, Math.min(360, value));

    if (selectedItemType === "text") {
      updatePageItems((items) =>
        items.map((item) =>
          item.id === selectedItemId ? { ...item, rotation } : item,
        ),
      );
    } else {
      updatePageImages((images) =>
        images.map((item) =>
          item.id === selectedItemId ? { ...item, rotation } : item,
        ),
      );
    }
  }

  function rotateSelectedItem(amount: number) {
    if (!selectedItemId || !selectedItemType) return;

    const currentRotation =
      selectedTextItem?.rotation ?? selectedImageItem?.rotation ?? 0;

    updateSelectedRotation(normalizeRotation(currentRotation + amount));
  }

  function updateSelectedTextProp<K extends keyof TextItem>(
    prop: K,
    value: TextItem[K],
  ) {
    if (!selectedTextItem) return;

    updatePageItems((items) =>
      items.map((item) =>
        item.id === selectedTextItem.id ? { ...item, [prop]: value } : item,
      ),
    );
  }

  function updateSelectedImageProp<K extends keyof ImageItem>(
    prop: K,
    value: ImageItem[K],
  ) {
    if (!selectedImageItem) return;

    updatePageImages((images) =>
      images.map((item) =>
        item.id === selectedImageItem.id ? { ...item, [prop]: value } : item,
      ),
    );
  }

  async function handleImageFileChange(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const selected = event.target.files?.[0] ?? null;
    event.target.value = "";

    if (!selected) return;

    if (
      selected.type !== "image/png" &&
      selected.type !== "image/jpeg"
    ) {
      setError(t("editPdf.selectImageError"));
      return;
    }

    if (selected.size > 15 * 1024 * 1024) {
      setError(t("editPdf.imageSizeError"));
      return;
    }

    try {
      setError("");

      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => {
          if (typeof reader.result === "string") {
            resolve(reader.result);
          } else {
            reject(new Error(t("editPdf.readImageError")));
          }
        };

        reader.onerror = () => reject(new Error(t("editPdf.readImageError")));
        reader.readAsDataURL(selected);
      });

      const dimensions = await new Promise<{ width: number; height: number }>(
        (resolve, reject) => {
          const image = new window.Image();

          image.onload = () =>
            resolve({
              width: image.naturalWidth,
              height: image.naturalHeight,
            });

          image.onerror = () => reject(new Error(t("editPdf.openImageError")));
          image.src = dataUrl;
        },
      );

      if (pageSize.width <= 0 || pageSize.height <= 0) {
        throw new Error(t("editPdf.pdfPageNotReadyError"));
      }

      const width = 0.32;
      const height = Math.min(
        0.8,
        width *
          (dimensions.height / dimensions.width) *
          (pageSize.width / pageSize.height),
      );

      const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;

      updatePageImages((images) => [
        ...images,
        {
          id,
          src: dataUrl,
          x: 0.1,
          y: 0.1,
          width,
          height,
          opacity: 1,
          rotation: 0,
        },
      ]);

      setSelectedItemId(id);
      setSelectedItemType("image");
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : t("editPdf.addImageError"),
      );
    }
  }

  function addText() {
    const text = textInput.trim();
    if (!text) return;

    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const isRtl = /[\u0590-\u08FF]/.test(text);

    updatePageItems((items) => [
      ...items,
      {
        id,
        text,
        ...INITIAL_TEXT_POSITION,
        direction: isRtl ? "rtl" : "ltr",
        textAlign: isRtl ? "right" : "left",
        fontSize: defaultFontSize,
        fontColor: defaultFontColor,
        fontWeight: defaultFontWeight,
        opacity: 1,
        rotation: 0,
      },
    ]);

    setSelectedItemId(id);
    setSelectedItemType("text");
    setTextInput("");
  }

  function handlePointerDown(
    event: ReactPointerEvent<HTMLDivElement>,
    item: TextItem,
  ) {
    if (!pageShellRef.current) return;

    event.preventDefault();
    event.stopPropagation();

    const rect = pageShellRef.current.getBoundingClientRect();

    dragRef.current = {
      id: item.id,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      itemX: item.x,
      itemY: item.y,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
    setSelectedItemId(item.id);
    setSelectedItemType("text");

    if (rect.width <= 0 || rect.height <= 0) {
      dragRef.current = null;
    }
  }

  function handleResizePointerDown(
    event: ReactPointerEvent<HTMLSpanElement>,
    item: TextItem,
  ) {
    if (!pageShellRef.current) return;

    event.preventDefault();
    event.stopPropagation();

    resizeRef.current = {
      id: item.id,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      itemWidth: item.width,
      itemHeight: item.height,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
    setSelectedItemId(item.id);
    setSelectedItemType("text");
  }

  function handleRotatePointerDown(
    event: ReactPointerEvent<HTMLSpanElement>,
    item: TextItem,
  ) {
    if (!pageShellRef.current) return;

    event.preventDefault();
    event.stopPropagation();

    const shellRect = pageShellRef.current.getBoundingClientRect();
    const centerX = shellRect.left + (item.x + item.width / 2) * shellRect.width;
    const centerY = shellRect.top + (item.y + item.height / 2) * shellRect.height;
    const startAngle =
      Math.atan2(event.clientY - centerY, event.clientX - centerX) *
      (180 / Math.PI);

    rotateRef.current = {
      id: item.id,
      pointerId: event.pointerId,
      centerX,
      centerY,
      startAngle,
      initialRotation: item.rotation ?? 0,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
    setSelectedItemId(item.id);
    setSelectedItemType("text");
  }

  function handleImagePointerDown(
    event: ReactPointerEvent<HTMLDivElement>,
    item: ImageItem,
  ) {
    if (!pageShellRef.current) return;

    event.preventDefault();
    event.stopPropagation();

    const rect = pageShellRef.current.getBoundingClientRect();

    imageDragRef.current = {
      id: item.id,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      itemX: item.x,
      itemY: item.y,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
    setSelectedItemId(item.id);
    setSelectedItemType("image");

    if (rect.width <= 0 || rect.height <= 0) {
      imageDragRef.current = null;
    }
  }

  function handleImageResizePointerDown(
    event: ReactPointerEvent<HTMLSpanElement>,
    item: ImageItem,
  ) {
    if (!pageShellRef.current) return;

    event.preventDefault();
    event.stopPropagation();

    imageResizeRef.current = {
      id: item.id,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      itemWidth: item.width,
      itemHeight: item.height,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
    setSelectedItemId(item.id);
    setSelectedItemType("image");
  }

  function handleImageRotatePointerDown(
    event: ReactPointerEvent<HTMLSpanElement>,
    item: ImageItem,
  ) {
    if (!pageShellRef.current) return;

    event.preventDefault();
    event.stopPropagation();

    const shellRect = pageShellRef.current.getBoundingClientRect();
    const centerX = shellRect.left + (item.x + item.width / 2) * shellRect.width;
    const centerY = shellRect.top + (item.y + item.height / 2) * shellRect.height;
    const startAngle =
      Math.atan2(event.clientY - centerY, event.clientX - centerX) *
      (180 / Math.PI);

    imageRotateRef.current = {
      id: item.id,
      pointerId: event.pointerId,
      centerX,
      centerY,
      startAngle,
      initialRotation: item.rotation ?? 0,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
    setSelectedItemId(item.id);
    setSelectedItemType("image");
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const shell = pageShellRef.current;
    if (!shell) return;

    const rect = shell.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const imageRotate = imageRotateRef.current;
    if (imageRotate && imageRotate.pointerId === event.pointerId) {
      const currentAngle =
        Math.atan2(
          event.clientY - imageRotate.centerY,
          event.clientX - imageRotate.centerX,
        ) *
        (180 / Math.PI);

      const deltaAngle = currentAngle - imageRotate.startAngle;
      const newRotation = normalizeRotation(
        imageRotate.initialRotation + deltaAngle,
      );

      updatePageImages((images) =>
        images.map((item) =>
          item.id === imageRotate.id ? { ...item, rotation: newRotation } : item,
        ),
      );
      return;
    }

    const textRotate = rotateRef.current;
    if (textRotate && textRotate.pointerId === event.pointerId) {
      const currentAngle =
        Math.atan2(
          event.clientY - textRotate.centerY,
          event.clientX - textRotate.centerX,
        ) *
        (180 / Math.PI);

      const deltaAngle = currentAngle - textRotate.startAngle;
      const newRotation = normalizeRotation(
        textRotate.initialRotation + deltaAngle,
      );

      updatePageItems((items) =>
        items.map((item) =>
          item.id === textRotate.id ? { ...item, rotation: newRotation } : item,
        ),
      );
      return;
    }

    const imageResize = imageResizeRef.current;
    if (imageResize && imageResize.pointerId === event.pointerId) {
      const deltaWidth = (event.clientX - imageResize.startX) / rect.width;
      const deltaHeight = (event.clientY - imageResize.startY) / rect.height;

      updatePageImages((images) =>
        images.map((item) =>
          item.id === imageResize.id
            ? {
                ...item,
                width: Math.max(
                  0.05,
                  Math.min(0.95 - item.x, imageResize.itemWidth + deltaWidth),
                ),
                height: Math.max(
                  0.05,
                  Math.min(0.95 - item.y, imageResize.itemHeight + deltaHeight),
                ),
              }
            : item,
        ),
      );
      return;
    }

    const imageDrag = imageDragRef.current;
    if (imageDrag && imageDrag.pointerId === event.pointerId) {
      const deltaX = (event.clientX - imageDrag.startX) / rect.width;
      const deltaY = (event.clientY - imageDrag.startY) / rect.height;

      updatePageImages((images) =>
        images.map((item) =>
          item.id === imageDrag.id
            ? {
                ...item,
                x: Math.max(0, Math.min(1 - item.width, imageDrag.itemX + deltaX)),
                y: Math.max(0, Math.min(1 - item.height, imageDrag.itemY + deltaY)),
              }
            : item,
        ),
      );
      return;
    }

    const resize = resizeRef.current;
    if (resize && resize.pointerId === event.pointerId) {
      const deltaWidth = (event.clientX - resize.startX) / rect.width;
      const deltaHeight = (event.clientY - resize.startY) / rect.height;

      updatePageItems((items) =>
        items.map((item) =>
          item.id === resize.id
            ? {
                ...item,
                width: Math.max(
                  0.1,
                  Math.min(0.95 - item.x, resize.itemWidth + deltaWidth),
                ),
                height: Math.max(
                  0.08,
                  Math.min(0.9 - item.y, resize.itemHeight + deltaHeight),
                ),
              }
            : item,
        ),
      );
      return;
    }

    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const deltaX = (event.clientX - drag.startX) / rect.width;
    const deltaY = (event.clientY - drag.startY) / rect.height;

    updatePageItems((items) =>
      items.map((item) =>
        item.id === drag.id
          ? {
              ...item,
              x: Math.max(0, Math.min(1 - item.width, drag.itemX + deltaX)),
              y: Math.max(0, Math.min(1 - item.height, drag.itemY + deltaY)),
            }
          : item,
      ),
    );
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    if (imageRotateRef.current?.pointerId === event.pointerId) {
      imageRotateRef.current = null;
    }

    if (rotateRef.current?.pointerId === event.pointerId) {
      rotateRef.current = null;
    }

    if (imageDragRef.current?.pointerId === event.pointerId) {
      imageDragRef.current = null;
    }

    if (imageResizeRef.current?.pointerId === event.pointerId) {
      imageResizeRef.current = null;
    }

    if (dragRef.current?.pointerId === event.pointerId) {
      dragRef.current = null;
    }

    if (resizeRef.current?.pointerId === event.pointerId) {
      resizeRef.current = null;
    }
  }

  function deleteSelectedItem() {
    if (!selectedItemId || !selectedItemType) return;

    if (selectedItemType === "image") {
      updatePageImages((images) =>
        images.filter((item) => item.id !== selectedItemId),
      );
    } else {
      updatePageItems((items) =>
        items.filter((item) => item.id !== selectedItemId),
      );
    }

    setSelectedItemId(null);
    setSelectedItemType(null);
  }

  async function exportEditedPdf() {
    if (!file || !pdf || isExporting) return;

    setIsExporting(true);
    setError("");

    try {
      const outputPdf = await PDFDocument.load(await file.arrayBuffer());

      function dataUrlToBytes(dataUrl: string): Uint8Array {
        const base64 = dataUrl.split(",")[1];

        if (!base64) {
          throw new Error(t("editPdf.exportImageReadError"));
        }

        const binary = window.atob(base64);
        const bytes = new Uint8Array(binary.length);

        for (let index = 0; index < binary.length; index++) {
          bytes[index] = binary.charCodeAt(index);
        }

        return bytes;
      }

      function getPdfRectangle(
        viewport: ReturnType<PDFDocumentProxy["getPage"]> extends Promise<infer Page>
          ? Page extends { getViewport: (...args: never[]) => infer Viewport }
            ? Viewport
            : never
          : never,
        item: { x: number; y: number; width: number; height: number },
      ) {
        const left = item.x * viewport.width;
        const top = item.y * viewport.height;
        const right = (item.x + item.width) * viewport.width;
        const bottom = (item.y + item.height) * viewport.height;

        const corners = [
          viewport.convertToPdfPoint(left, top),
          viewport.convertToPdfPoint(right, top),
          viewport.convertToPdfPoint(left, bottom),
          viewport.convertToPdfPoint(right, bottom),
        ];

        const xs = corners.map((point) => point[0]);
        const ys = corners.map((point) => point[1]);
        const x = Math.min(...xs);
        const y = Math.min(...ys);

        return {
          x,
          y,
          width: Math.max(...xs) - x,
          height: Math.max(...ys) - y,
        };
      }

      function getRotatedDrawPosition(
        x: number,
        y: number,
        width: number,
        height: number,
        rotation: number,
      ) {
        const radians = (-rotation * Math.PI) / 180;
        const cos = Math.cos(radians);
        const sin = Math.sin(radians);

        const centerX = x + width / 2;
        const centerY = y + height / 2;

        return {
          x: centerX - (width * cos - height * sin) / 2,
          y: centerY - (width * sin + height * cos) / 2,
        };
      }

      function renderTextToPng(
        item: TextItem,
        width: number,
        height: number,
      ): Uint8Array {
        const scale = 3;
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.ceil(width * scale));
        canvas.height = Math.max(1, Math.ceil(height * scale));

        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error(t("editPdf.prepareTextExportError"));
        }

        context.scale(scale, scale);
        context.clearRect(0, 0, width, height);
        context.globalAlpha = item.opacity ?? 1;

        const fontSize = item.fontSize ?? 16;
        const paddingX = 12;
        const paddingY = 12;
        const lineHeight = fontSize * 1.45;
        const direction = item.direction ?? "ltr";
        const textAlign =
          item.textAlign ?? (direction === "rtl" ? "right" : "left");
        const fontWeight = item.fontWeight ?? "normal";
        const fontColor = item.fontColor ?? "#111111";

        context.font = `${fontWeight} ${fontSize}px Arial, sans-serif`;
        context.direction = direction;
        context.textAlign = textAlign;
        context.textBaseline = "top";
        context.fillStyle = fontColor;

        const availableWidth = Math.max(1, width - paddingX * 2);
        const lines: string[] = [];

        for (const paragraph of item.text.split(/\r?\n/)) {
          if (paragraph === "") {
            lines.push("");
            continue;
          }

          const words = paragraph.split(/\s+/);
          let currentLine = "";

          for (const word of words) {
            const testLine = currentLine ? `${currentLine} ${word}` : word;
            const metrics = context.measureText(testLine);

            if (metrics.width > availableWidth && currentLine !== "") {
              lines.push(currentLine);
              currentLine = word;
            } else {
              currentLine = testLine;
            }
          }

          if (currentLine) {
            lines.push(currentLine);
          }
        }

        let y = paddingY;
        let startX = paddingX;

        if (textAlign === "right") startX = width - paddingX;
        if (textAlign === "center") startX = width / 2;

        for (const line of lines) {
          context.fillText(line, startX, y, availableWidth);
          y += lineHeight;
        }

        return dataUrlToBytes(canvas.toDataURL("image/png"));
      }

      for (let index = 0; index < outputPdf.getPageCount(); index++) {
        const pdfPage = outputPdf.getPage(index);
        const previewPage = await pdf.getPage(index + 1);
        const viewport = previewPage.getViewport({ scale: 1 });

        for (const item of pageImages[index + 1] ?? []) {
          const rectangle = getPdfRectangle(viewport, item);
          const bytes = dataUrlToBytes(item.src);

          const embeddedImage = item.src.startsWith("data:image/png")
            ? await outputPdf.embedPng(bytes)
            : item.src.startsWith("data:image/jpeg")
              ? await outputPdf.embedJpg(bytes)
              : null;

          if (!embeddedImage) {
            throw new Error(t("editPdf.exportImageFormatError"));
          }

          const scale = Math.min(
            rectangle.width / embeddedImage.width,
            rectangle.height / embeddedImage.height,
          );

          const drawWidth = embeddedImage.width * scale;
          const drawHeight = embeddedImage.height * scale;

          const imageX = rectangle.x + (rectangle.width - drawWidth) / 2;
          const imageY = rectangle.y + (rectangle.height - drawHeight) / 2;
          const rotation = item.rotation ?? 0;

          const drawPosition = getRotatedDrawPosition(
            imageX,
            imageY,
            drawWidth,
            drawHeight,
            rotation,
          );

          pdfPage.drawImage(embeddedImage, {
            x: drawPosition.x,
            y: drawPosition.y,
            width: drawWidth,
            height: drawHeight,
            opacity: item.opacity ?? 1,
            rotate: degrees(-rotation),
          });
        }

        for (const item of pageItems[index + 1] ?? []) {
          const rectangle = getPdfRectangle(viewport, item);
          const pngBytes = renderTextToPng(
            item,
            rectangle.width,
            rectangle.height,
          );

          const embeddedText = await outputPdf.embedPng(pngBytes);
          const rotation = item.rotation ?? 0;

          const drawPosition = getRotatedDrawPosition(
            rectangle.x,
            rectangle.y,
            rectangle.width,
            rectangle.height,
            rotation,
          );

          pdfPage.drawImage(embeddedText, {
            x: drawPosition.x,
            y: drawPosition.y,
            width: rectangle.width,
            height: rectangle.height,
            rotate: degrees(-rotation),
          });
        }

        previewPage.cleanup();
      }

      const brandedBytes = await saveBrandedPdf(outputPdf);
      const blob = new Blob(
        [brandedBytes.buffer as ArrayBuffer],
        { type: "application/pdf" },
      );

      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      const baseName = file.name.replace(/\.pdf$/i, "");

      anchor.href = url;
      anchor.download = `${baseName}-edited.pdf`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();

      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setError(t("editPdf.exportPdfError"));
    } finally {
      setIsExporting(false);
    }
  }

  return (
  <main style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", paddingBottom: "4rem" }}>
    <section className="tool-workspace edit-pdf-workspace" aria-label="Edit PDF workspace" style={{ width: "100%", maxWidth: "100%", padding: "1.5rem 1rem", boxSizing: "border-box" }}>
      {file === null ? (
        <div className="edit-pdf-empty-state">
          <div className="tool-page-header">{header}</div>
          <GlobalToolUploadArea
            inputRef={pdfInputRef}
            wrapperClassName="edit-pdf-upload-area clean-upload-area ff-global-upload-frame"
            accept="application/pdf,.pdf"
            emptyState
            instructionText={t("editPdf.uploadInstruction")}
            triggerLabel={t("editPdf.uploadPdf")}
            helperText={t("editPdf.privacyNotice")}
            disabled={isLoading}
            onChange={(event) => void handleFileChange(event)}
            onFilesDrop={(files) => {
              const droppedFile = files[0];
              if (droppedFile) {
                void loadPdfFile(droppedFile);
              }
            }}
            showTrigger
          />
        </div>
      ) : (
        <div className="edit-pdf-replace-input">
          <GlobalToolUploadArea
            inputRef={pdfInputRef}
            accept="application/pdf,.pdf"
            showTrigger={false}
            showHelper={false}
            disabled={isLoading}
            onChange={(event) => void handleFileChange(event)}
            onFilesDrop={(files) => {
              const droppedFile = files[0];
              if (droppedFile) {
                void loadPdfFile(droppedFile);
              }
            }} wrapperClassName="ff-global-upload-frame"
          />
        </div>
      )}

      {isLoading && (
        <p className="processing-note" role="status" style={{ textAlign: "center", color: "#888", marginTop: "20px" }}>
          {t("editPdf.loadingPdf")}
        </p>
      )}

      {pdf && file && (
        <div className="edit-pdf-operation" style={{ display: "flex", flexDirection: "column", gap: "16px", width: "100%", marginTop: "24px" }}>
          <div className="edit-pdf-page-navigation" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--card-bg, inherit)", padding: "12px 16px", borderRadius: "12px", border: "1px solid var(--border-color, rgba(128,128,128,0.2))", boxSizing: "border-box" }}>
            <span style={{ fontWeight: "600", fontSize: "14px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "350px" }}>
              <UploadedFileName value={file.name} focusable={false} />
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <button
                type="button"
                disabled={pageNumber <= 1}
                onClick={() => {
                  setSelectedItemId(null);
                  setSelectedItemType(null);
                  setPageNumber((current) => current - 1);
                }}
                style={{ padding: "6px 14px", background: "rgba(128,128,128,0.1)", border: "1px solid var(--border-color, rgba(128,128,128,0.2))", borderRadius: "6px", cursor: "pointer", fontWeight: "500", fontSize: "13px" }}
              >
                {t("editPdf.previous")}
              </button>
              <span style={{ fontSize: "14px", fontWeight: "600" }}>
                {t("editPdf.pageOf", { current: pageNumber, total: pdf.numPages })}
              </span>
              <button
                type="button"
                disabled={pageNumber >= pdf.numPages}
                onClick={() => {
                  setSelectedItemId(null);
                  setSelectedItemType(null);
                  setPageNumber((current) => current + 1);
                }}
                style={{ padding: "6px 14px", background: "rgba(128,128,128,0.1)", border: "1px solid var(--border-color, rgba(128,128,128,0.2))", borderRadius: "6px", cursor: "pointer", fontWeight: "500", fontSize: "13px" }}
              >
                {t("editPdf.next")}
              </button>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: "20px", alignItems: "start" }} className="edit-pdf-main-layout">
            <div
              style={{
                background: "var(--card-bg, inherit)",
                border: "1px solid var(--border-color, rgba(128,128,128,0.2))",
                borderRadius: "12px",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                boxSizing: "border-box",
              }}
            >
              <h4 style={{ fontSize: "15px", fontWeight: "700", margin: 0, textAlign: "left" }}>
                {t("editPdf.editingControls")}
              </h4>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontSize: "12px", fontWeight: "600", opacity: 0.8, textAlign: "left" }}>
                  {t("editPdf.addText")}
                </label>
                <textarea
                  className="edit-pdf-text-input"
                  value={textInput}
                  onChange={(event) => setTextInput(event.target.value)}
                  placeholder={t("editPdf.textPlaceholder")}
                  rows={2}
                  style={{ width: "100%", padding: "10px", borderRadius: "8px", background: "transparent", border: "1px solid var(--border-color, rgba(128,128,128,0.3))", color: "inherit", fontSize: "13px", outline: "none", resize: "vertical", boxSizing: "border-box", textAlign: "left" }}
                />
                <button
                  className="action-button pdf-action-button edit-pdf-add-text-button"
                  type="button"
                  onClick={addText}
                  disabled={!textInput.trim()}
                  style={{ width: "100%", padding: "10px", background: "#2563EB", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "600", fontSize: "13px" }}
                >
                  {t("editPdf.addTextToPage")}
                </button>
              </div>

              <hr style={{ border: "none", borderTop: "1px solid var(--border-color, rgba(128,128,128,0.15))", margin: "4px 0" }} />

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontSize: "12px", fontWeight: "600", opacity: 0.8, textAlign: "left" }}>
                  {t("editPdf.addImageSignature")}
                </label>
                <input
                  ref={imageInputRef}
                  className="edit-pdf-image-input"
                  type="file"
                  accept="image/png,image/jpeg"
                  onChange={(event) => void handleImageFileChange(event)}
                  style={{ display: "none" }}
                />
                <button
                  className="action-button pdf-action-button edit-pdf-upload-image-button"
                  type="button"
                  onClick={() => imageInputRef.current?.click()}
                  style={{ width: "100%", padding: "10px", background: "transparent", color: "inherit", border: "1px solid var(--border-color, rgba(128,128,128,0.3))", borderRadius: "8px", cursor: "pointer", fontWeight: "600", fontSize: "13px" }}
                >
                  {t("editPdf.uploadImage")}
                </button>
              </div>

              {!selectedTextItem && !selectedImageItem && (
                <>
                  <hr style={{ border: "none", borderTop: "1px solid var(--border-color, rgba(128,128,128,0.15))", margin: "4px 0" }} />
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <label style={{ fontSize: "12px", fontWeight: "600", opacity: 0.8, textAlign: "left" }}>
                      {t("editPdf.defaultFontSettings")}
                    </label>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        <span style={{ fontSize: "11px", opacity: 0.7, textAlign: "left" }}>
                          {t("editPdf.sizePx")}
                        </span>
                        <input
                          type="number"
                          min="8"
                          max="300"
                          value={defaultFontSize}
                          onChange={(e) => setDefaultFontSize(Math.max(8, Number(e.target.value)))}
                          style={{ background: "transparent", color: "inherit", border: "1px solid var(--border-color, rgba(128,128,128,0.3))", borderRadius: "6px", padding: "6px", fontSize: "12px", width: "100%" }}
                        />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        <span style={{ fontSize: "11px", opacity: 0.7, textAlign: "left" }}>
                          {t("editPdf.color")}
                        </span>
                        <input
                          type="color"
                          value={defaultFontColor}
                          onChange={(e) => setDefaultFontColor(e.target.value)}
                          style={{ width: "100%", height: "30px", border: "1px solid var(--border-color, rgba(128,128,128,0.3))", background: "transparent", borderRadius: "6px", cursor: "pointer", padding: "2px" }}
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}

              {selectedTextItem && (
                <>
                  <hr style={{ border: "none", borderTop: "1px solid var(--border-color, rgba(128,128,128,0.15))", margin: "4px 0" }} />
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ fontSize: "12px", fontWeight: "600", color: "#2563EB", textAlign: "left" }}>
                      {t("editPdf.editSelectedText")}
                    </label>
                    <input
                      type="text"
                      value={selectedTextItem.text}
                      onChange={(e) => updateSelectedTextProp("text", e.target.value)}
                      style={{ width: "100%", padding: "8px", borderRadius: "6px", background: "transparent", border: "1px solid var(--border-color, rgba(128,128,128,0.3))", color: "inherit", fontSize: "12px", textAlign: "left" }}
                    />

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "10px", opacity: 0.7, textAlign: "left" }}>
                          {t("editPdf.sizeUpTo300px")}
                        </span>
                        <input
                          type="number"
                          min="8"
                          max="300"
                          value={selectedTextItem.fontSize ?? 16}
                          onChange={(e) => updateSelectedTextProp("fontSize", Math.max(8, Number(e.target.value)))}
                          style={{ background: "transparent", color: "inherit", border: "1px solid var(--border-color, rgba(128,128,128,0.3))", borderRadius: "6px", padding: "6px", fontSize: "12px", width: "100%" }}
                        />
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "10px", opacity: 0.7, textAlign: "left" }}>
                          {t("editPdf.color")}
                        </span>
                        <input
                          type="color"
                          value={selectedTextItem.fontColor ?? "#111111"}
                          onChange={(e) => updateSelectedTextProp("fontColor", e.target.value)}
                          style={{ width: "100%", height: "29px", border: "1px solid var(--border-color, rgba(128,128,128,0.3))", background: "transparent", borderRadius: "6px", cursor: "pointer", padding: "1px" }}
                        />
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "4px" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "10px", opacity: 0.7, textAlign: "left" }}>
                          {t("editPdf.weight")}
                        </span>
                        <select
                          value={selectedTextItem.fontWeight ?? "normal"}
                          onChange={(e) => updateSelectedTextProp("fontWeight", e.target.value as "normal" | "bold")}
                          style={{ background: "transparent", color: "inherit", border: "1px solid var(--border-color, rgba(128,128,128,0.3))", borderRadius: "6px", padding: "6px", fontSize: "12px" }}
                        >
                          <option value="normal" style={{ background: "var(--card-bg)" }}>
                            {t("editPdf.normal")}
                          </option>
                          <option value="bold" style={{ background: "var(--card-bg)" }}>
                            {t("editPdf.bold")}
                          </option>
                        </select>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "10px", opacity: 0.7, textAlign: "left" }}>
                          {t("editPdf.alignment")}
                        </span>
                        <select
                          value={selectedTextItem.textAlign ?? "left"}
                          onChange={(e) => updateSelectedTextProp("textAlign", e.target.value as "left" | "center" | "right")}
                          style={{ background: "transparent", color: "inherit", border: "1px solid var(--border-color, rgba(128,128,128,0.3))", borderRadius: "6px", padding: "6px", fontSize: "12px" }}
                        >
                          <option value="left" style={{ background: "var(--card-bg)" }}>
                            {t("editPdf.left")}
                          </option>
                          <option value="center" style={{ background: "var(--card-bg)" }}>
                            {t("editPdf.center")}
                          </option>
                          <option value="right" style={{ background: "var(--card-bg)" }}>
                            {t("editPdf.right")}
                          </option>
                        </select>
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "4px" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "10px", opacity: 0.7, textAlign: "left" }}>
                          {t("editPdf.opacity")}
                        </span>
                        <input
                          type="range"
                          min="0.1"
                          max="1"
                          step="0.05"
                          value={selectedTextItem.opacity ?? 1}
                          onChange={(e) => updateSelectedTextProp("opacity", Number(e.target.value))}
                          style={{ width: "100%", accentColor: "#2563EB" }}
                        />
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "10px", opacity: 0.7, textAlign: "left" }}>
                          {t("editPdf.direction")}
                        </span>
                        <select
                          value={selectedTextItem.direction ?? "ltr"}
                          onChange={(e) => {
                            const dir = e.target.value as "ltr" | "rtl";
                            updateSelectedTextProp("direction", dir);
                            updateSelectedTextProp("textAlign", dir === "rtl" ? "right" : "left");
                          }}
                          style={{ background: "transparent", color: "inherit", border: "1px solid var(--border-color, rgba(128,128,128,0.3))", borderRadius: "6px", padding: "6px", fontSize: "12px" }}
                        >
                          <option value="ltr" style={{ background: "var(--card-bg)" }}>
                            {t("editPdf.ltrEnglish")}
                          </option>
                          <option value="rtl" style={{ background: "var(--card-bg)" }}>
                            {t("editPdf.rtlHebrew")}
                          </option>
                        </select>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {selectedImageItem && (
                <>
                  <hr style={{ border: "none", borderTop: "1px solid var(--border-color, rgba(128,128,128,0.15))", margin: "4px 0" }} />
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ fontSize: "12px", fontWeight: "600", color: "#2563EB", textAlign: "left" }}>
                      {t("editPdf.imageControls")}
                    </label>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                      <span style={{ fontSize: "10px", opacity: 0.7, textAlign: "left" }}>
                        {t("editPdf.imageOpacityTransparency")}
                      </span>
                      <input
                        type="range"
                        min="0.1"
                        max="1"
                        step="0.05"
                        value={selectedImageItem.opacity ?? 1}
                        onChange={(e) => updateSelectedImageProp("opacity", Number(e.target.value))}
                        style={{ width: "100%", accentColor: "#2563EB" }}
                      />
                    </div>
                  </div>
                </>
              )}

              {selectedItemId && (
                <>
                  <hr style={{ border: "none", borderTop: "1px solid var(--border-color, rgba(128,128,128,0.15))", margin: "4px 0" }} />
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ fontSize: "12px", fontWeight: "600", color: "#2563EB", textAlign: "left" }}>
                      {t("editPdf.itemActions")}
                    </label>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                      <button
                        type="button"
                        onClick={() => rotateSelectedItem(90)}
                        style={{ padding: "8px", background: "transparent", border: "1px solid var(--border-color, rgba(128,128,128,0.3))", borderRadius: "6px", cursor: "pointer", fontSize: "12px", fontWeight: "500" }}
                      >
                        {t("editPdf.rotate90")}
                      </button>
                      <button
                        type="button"
                        onClick={deleteSelectedItem}
                        style={{ padding: "8px", background: "rgba(239, 68, 68, 0.15)", color: "#ef4444", border: "1px solid rgba(239, 68, 68, 0.3)", borderRadius: "6px", cursor: "pointer", fontSize: "12px", fontWeight: "600" }}
                      >
                        {t("editPdf.deleteItem")}
                      </button>
                    </div>
                  </div>
                </>
              )}

              <hr style={{ border: "none", borderTop: "1px solid var(--border-color, rgba(128,128,128,0.15))", margin: "4px 0" }} />

              <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "auto" }}>
                <button
                  className="action-button pdf-action-button edit-pdf-download-button"
                  type="button"
                  onClick={() => void exportEditedPdf()}
                  disabled={isExporting}
                  style={{ width: "100%", padding: "12px", background: "#2563EB", color: "#fff", border: "none", borderRadius: "8px", fontWeight: "700", cursor: "pointer", fontSize: "14px" }}
                >
                  {isExporting ? t("editPdf.exportingPdf") : t("editPdf.downloadEditedPdf")}
                </button>
              </div>
            </div>

            <div
              style={{
                background: "var(--card-bg, inherit)",
                border: "1px solid var(--border-color, rgba(128,128,128,0.2))",
                borderRadius: "12px",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                boxSizing: "border-box",
                overflow: "auto",
                minHeight: "600px",
              }}
            >
              <div
                ref={pageShellRef}
                className="edit-pdf-page-shell"
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                style={{
                  position: "relative",
                  display: "inline-block",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
                  borderRadius: "4px",
                  overflow: "hidden",
                  background: "#ffffff",
                }}
              >
                <canvas
                  ref={canvasRef}
                  className="edit-pdf-canvas"
                  aria-label={t("editPdf.pdfPage", { page: pageNumber })}
                  style={{ display: "block", maxWidth: "100%", height: "auto" }}
                />

                {currentItems.map((item) => {
                  const isSelected = item.id === selectedItemId;
                  return (
                    <div
                      key={item.id}
                      onPointerDown={(event) => handlePointerDown(event, item)}
                      style={{
                        position: "absolute",
                        left: `${item.x * 100}%`,
                        top: `${item.y * 100}%`,
                        width: `${item.width * 100}%`,
                        height: `${item.height * 100}%`,
                        border: isSelected ? "2px solid #2563EB" : "1px dashed rgba(0,0,0,0.3)",
                        background: isSelected ? "rgba(37, 99, 235, 0.10)" : "rgba(255,255,255,0.7)",
                        cursor: "move",
                        boxSizing: "border-box",
                        padding: "4px",
                        opacity: item.opacity ?? 1,
                        transform: `rotate(${item.rotation ?? 0}deg)`,
                        transformOrigin: "center center",
                      }}
                    >
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          fontSize: `${item.fontSize ?? 16}px`,
                          color: item.fontColor ?? "#111111",
                          fontWeight: item.fontWeight ?? "normal",
                          direction: item.direction ?? "ltr",
                          textAlign: item.textAlign ?? "left",
                          overflow: "hidden",
                          whiteSpace: "pre-wrap",
                          wordBreak: "break-word",
                          userSelect: "none",
                        }}
                      >
                        {item.text}
                      </div>
                      {isSelected && (
                        <>
                          <span
                            onPointerDown={(event) => handleResizePointerDown(event, item)}
                            style={{
                              position: "absolute",
                              right: -4,
                              bottom: -4,
                              width: 12,
                              height: 12,
                              background: "#2563EB",
                              border: "2px solid #fff",
                              borderRadius: "50%",
                              cursor: "se-resize",
                            }}
                          />
                          <span
                            onPointerDown={(event) => handleRotatePointerDown(event, item)}
                            style={{
                              position: "absolute",
                              right: -4,
                              top: -16,
                              width: 12,
                              height: 12,
                              background: "#3b82f6",
                              border: "2px solid #fff",
                              borderRadius: "50%",
                              cursor: "grab",
                            }}
                            title={t("editPdf.dragToRotate")}
                          />
                        </>
                      )}
                    </div>
                  );
                })}

                {currentImages.map((item) => {
                  const isSelected = item.id === selectedItemId;
                  return (
                    <div
                      key={item.id}
                      onPointerDown={(event) => handleImagePointerDown(event, item)}
                      style={{
                        position: "absolute",
                        left: `${item.x * 100}%`,
                        top: `${item.y * 100}%`,
                        width: `${item.width * 100}%`,
                        height: `${item.height * 100}%`,
                        border: isSelected ? "2px solid #2563EB" : "1px dashed rgba(0,0,0,0.3)",
                        cursor: "move",
                        boxSizing: "border-box",
                        opacity: item.opacity ?? 1,
                        transform: `rotate(${item.rotation ?? 0}deg)`,
                        transformOrigin: "center center",
                      }}
                    >
                      <img
                        src={item.src}
                        alt={t("editPdf.addedContent")}
                        draggable={false}
                        style={{ width: "100%", height: "100%", objectFit: "contain", pointerEvents: "none" }}
                      />
                      {isSelected && (
                        <>
                          <span
                            onPointerDown={(event) => handleImageResizePointerDown(event, item)}
                            style={{
                              position: "absolute",
                              right: -4,
                              bottom: -4,
                              width: 12,
                              height: 12,
                              background: "#2563EB",
                              border: "2px solid #fff",
                              borderRadius: "50%",
                              cursor: "se-resize",
                            }}
                            title={t("editPdf.dragToResize")}
                          />
                          <span
                            onPointerDown={(event) => handleImageRotatePointerDown(event, item)}
                            style={{
                              position: "absolute",
                              right: -4,
                              top: -16,
                              width: 12,
                              height: 12,
                              background: "#3b82f6",
                              border: "2px solid #fff",
                              borderRadius: "50%",
                              cursor: "grab",
                            }}
                            title={t("editPdf.dragToRotate")}
                          />
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {error && (
        <p className="pdf-error" role="alert" style={{ marginTop: "16px", color: "#ef4444", textAlign: "center" }}>
          {error}
        </p>
      )}
    </section>

    {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/edit-pdf-illustration.png"
            alt="Edit a PDF document by adding text, images and annotations"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />
    <RelatedToolsSection items={relatedTools} />
  </main>
);
}