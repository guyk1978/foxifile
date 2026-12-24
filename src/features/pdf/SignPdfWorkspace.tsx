"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type { PDFDocumentLoadingTask, PDFDocumentProxy } from "pdfjs-dist";
import { PDFDocument } from "pdf-lib";
import { saveBrandedPdf } from "@/lib/branding/pdf-branding";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import { getRelatedTools } from "@/config/tools";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import useLocalization from "@/features/localization/useLocalization";

type Position = {
  x: number;
  y: number;
  width: number;
};

type DragState = {
  pointerId: number;
  startX: number;
  startY: number;
  originX: number;
  originY: number;
};

type SignatureInstance = {
  id: string;
  image: string;
  position: Position;
  rotation: number;
};

type SelectedSignatureKey = {
  pageNumber: number;
  id: string;
};

type SignaturesByPage = Record<number, SignatureInstance[]>;

type SignatureInstanceDragState = {
  pointerId: number;
  startX: number;
  startY: number;
  originX: number;
  originY: number;
  pageNumber: number;
  signatureId: string;
};

const INITIAL_POSITION: Position = {
  x: 0.12,
  y: 0.72,
  width: 0.34,
};

export default function SignPdfWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "sign-pdf");
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();
  const [file, setFile] = useState<File | null>(null);
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [signature, setSignature] = useState("");
  const [isSignatureExpanded, setIsSignatureExpanded] = useState(false);
  const [signatureColor, setSignatureColor] = useState("#111111");
  const [isLoading, setIsLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState("");
  const [pageSize, setPageSize] = useState({ width: 0, height: 0 });
  const relatedTools = getRelatedTools("sign-pdf", "pdf", 12);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [signaturesByPage, setSignaturesByPage] = useState<SignaturesByPage>({});
  const [selectedSignatureKey, setSelectedSignatureKey] = useState<SelectedSignatureKey | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const signatureCanvasRef = useRef<HTMLCanvasElement>(null);
  const expandedSignatureCanvasRef = useRef<HTMLCanvasElement>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const previewShellRef = useRef<HTMLDivElement>(null);
  const loadingTaskRef = useRef<PDFDocumentLoadingTask | null>(null);
  const drawingRef = useRef(false);
  const hasInkRef = useRef(false);
  const dragRef = useRef<SignatureInstanceDragState | null>(null);

  const currentPageSignatures = signaturesByPage[pageNumber] ?? [];
  const selectedSignature =
    selectedSignatureKey?.pageNumber === pageNumber
      ? currentPageSignatures.find((instance) => instance.id === selectedSignatureKey.id) ?? null
      : null;
  const placedSignatureCount = Object.values(signaturesByPage).reduce(
    (total, instances) => total + instances.length,
    0,
  );

  useEffect(() => {
    setHasFiles(file !== null);
  }, [file, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  useEffect(() => {
  let cancelled = false;

  async function renderPage() {
    if (!pdf || !previewCanvasRef.current) return;

    try {
      const page = await pdf.getPage(pageNumber);
      if (cancelled || !previewCanvasRef.current) return;

      const viewport = page.getViewport({ scale: 1.35 });
      const canvas = previewCanvasRef.current;
      const context = canvas.getContext("2d");

      if (!context) {
        throw new Error(t("signPdf.pageDisplayFailed"));
      }

      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);

      setPageSize({ width: viewport.width, height: viewport.height });

      await page.render({ canvas, viewport }).promise;
      page.cleanup();
    } catch {
      if (!cancelled) {
        setError(t("signPdf.pageDisplayFailed"));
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

  useEffect(() => {
    const canvases = [
      signatureCanvasRef.current,
      expandedSignatureCanvasRef.current,
    ].filter((canvas): canvas is HTMLCanvasElement => canvas !== null);

    if (!signature) {
      for (const canvas of canvases) {
        const context = canvas.getContext("2d");
        context?.clearRect(0, 0, canvas.width, canvas.height);
      }
      hasInkRef.current = false;
      return;
    }

    const image = new Image();
    image.onload = () => {
      for (const canvas of canvases) {
        const context = canvas.getContext("2d");
        if (!context) continue;
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
      }
      hasInkRef.current = true;
    };
    image.src = signature;
  }, [signature, isSignatureExpanded]);

  function getCanvasPoint(event: ReactPointerEvent<HTMLCanvasElement>) {
    const canvas = event.currentTarget;
    const rect = canvas.getBoundingClientRect();

    return {
      x: (event.clientX - rect.left) * (canvas.width / rect.width),
      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    };
  }

  function startDrawing(event: ReactPointerEvent<HTMLCanvasElement>) {
    const canvas = event.currentTarget;
    const context = canvas.getContext("2d");
    if (!context) return;

    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);


    const point = getCanvasPoint(event);
    context.beginPath();
    context.moveTo(point.x, point.y);
    context.lineWidth = canvas.width / 200;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.strokeStyle = signatureColor;

    drawingRef.current = true;
    hasInkRef.current = true;
  }

  function continueDrawing(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return;

    const context = event.currentTarget.getContext("2d");
    if (!context) return;

    const point = getCanvasPoint(event);
    context.lineTo(point.x, point.y);
    context.stroke();
  }

  function finishDrawing(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return;

    drawingRef.current = false;
    const canvas = event.currentTarget;

    if (canvas.hasPointerCapture(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId);
    }

    if (hasInkRef.current) {
      setSignature(canvas.toDataURL("image/png"));
    }
  }

  function clearSignature() {
    const canvases = [
      signatureCanvasRef.current,
      expandedSignatureCanvasRef.current,
    ];

    for (const canvas of canvases) {
      const context = canvas?.getContext("2d");
      if (canvas && context) {
        context.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    drawingRef.current = false;
    hasInkRef.current = false;
    setSignature("");
  }

  function updateSignatureInstance(
    page: number,
    id: string,
    updater: (instance: SignatureInstance) => SignatureInstance,
  ) {
    setSignaturesByPage((current) => ({
      ...current,
      [page]: (current[page] ?? []).map((instance) =>
        instance.id === id ? updater(instance) : instance,
      ),
    }));
  }

  function addSignatureToCurrentPage() {
    if (!signature) return;

    const id =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

    const instance: SignatureInstance = {
      id,
      image: signature,
      position: INITIAL_POSITION,
      rotation: 0,
    };

    setSignaturesByPage((current) => ({
      ...current,
      [pageNumber]: [...(current[pageNumber] ?? []), instance],
    }));

    setSelectedSignatureKey({ pageNumber, id });
  }

  function removeSelectedSignature() {
    if (!selectedSignatureKey) return;

    const { pageNumber: targetPage, id } = selectedSignatureKey;

    setSignaturesByPage((current) => ({
      ...current,
      [targetPage]: (current[targetPage] ?? []).filter((instance) => instance.id !== id),
    }));

    setSelectedSignatureKey(null);
    dragRef.current = null;
  }
  function handleSignatureDragStart(
    event: ReactPointerEvent<HTMLDivElement>,
    instance: SignatureInstance,
  ) {
    const shell = previewShellRef.current;
    if (!shell) return;

    event.preventDefault();
    event.stopPropagation();

    const currentPage = pageNumber;
    setSelectedSignatureKey({ pageNumber: currentPage, id: instance.id });
    shell.setPointerCapture(event.pointerId);

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: instance.position.x,
      originY: instance.position.y,
      pageNumber: currentPage,
      signatureId: instance.id,
    };
  }

  function handlePreviewPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    const shell = previewShellRef.current;

    if (!drag || !shell || drag.pointerId !== event.pointerId) return;

    const rect = shell.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dx = (event.clientX - drag.startX) / rect.width;
    const dy = (event.clientY - drag.startY) / rect.height;

    updateSignatureInstance(drag.pageNumber, drag.signatureId, (instance) => {
      const width = instance.position.width;

      return {
        ...instance,
        position: {
          ...instance.position,
          x: Math.max(0, Math.min(1 - width, drag.originX + dx)),
          y: Math.max(0, Math.min(1 - width * 0.28, drag.originY + dy)),
        },
      };
    });
  }

  function stopPreviewDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (dragRef.current?.pointerId !== event.pointerId) return;

    dragRef.current = null;
    const shell = previewShellRef.current;

    if (shell?.hasPointerCapture(event.pointerId)) {
      shell.releasePointerCapture(event.pointerId);
    }
  }
  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
  const selected = event.target.files?.[0] ?? null;

  if (inputRef.current) inputRef.current.value = "";

  setError("");
  setPdf(null);
  setFile(null);
  setPageNumber(1);
  setSignaturesByPage({});
  setSelectedSignatureKey(null);
  dragRef.current = null;
  setIsSignatureExpanded(false);
  clearSignature();
  setPageSize({ width: 0, height: 0 });

  if (!selected) return;

  if (
    selected.type !== "application/pdf" &&
    !selected.name.toLowerCase().endsWith(".pdf")
  ) {
    setError(t("signPdf.selectPdf"));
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
    setError(t("signPdf.pdfCouldNotOpen"));
  } finally {
    setIsLoading(false);
  }
}

  async function createRotatedSignature(
  source: string,
  angle: number,
): Promise<string> {
  const image = new Image();

  await new Promise<void>((resolve, reject) => {
    image.onload = () => resolve();
    image.onerror = () =>
      reject(new Error(t("signPdf.signatureImageCouldNotRotate")));
    image.src = source;
  });

  const radians = (angle * Math.PI) / 180;

  const width = Math.max(
    1,
    Math.ceil(
      Math.abs(image.width * Math.cos(radians)) +
        Math.abs(image.height * Math.sin(radians)),
    ),
  );

  const height = Math.max(
    1,
    Math.ceil(
      Math.abs(image.width * Math.sin(radians)) +
        Math.abs(image.height * Math.cos(radians)),
    ),
  );

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error(t("signPdf.rotatedSignatureCouldNotBeCreated"));
  }

  context.translate(width / 2, height / 2);
  context.rotate(radians);
  context.drawImage(image, -image.width / 2, -image.height / 2);

  return canvas.toDataURL("image/png");
}
  async function exportSignedPdf() {
  if (!file || !pdf || placedSignatureCount === 0 || isExporting) return;

  setIsExporting(true);
  setError("");

  try {
    const output = await PDFDocument.load(await file.arrayBuffer());

    for (let index = 1; index <= pdf.numPages; index++) {
      const pageSignatures = signaturesByPage[index] ?? [];
      if (pageSignatures.length === 0) continue;

      const previewPage = await pdf.getPage(index);

      try {
        const viewport = previewPage.getViewport({ scale: 1.35 });

        for (const instance of pageSignatures) {
          const rotatedDataUrl = await createRotatedSignature(
            instance.image,
            instance.rotation,
          );

          const rotatedBase64 = rotatedDataUrl.split(",")[1];

          if (!rotatedBase64) {
            throw new Error(
              t("signPdf.rotatedSignatureImageCouldNotBeRead"),
            );
          }

          const rotatedBinary = window.atob(rotatedBase64);
          const rotatedBytes = new Uint8Array(rotatedBinary.length);

          for (
            let byteIndex = 0;
            byteIndex < rotatedBinary.length;
            byteIndex++
          ) {
            rotatedBytes[byteIndex] =
              rotatedBinary.charCodeAt(byteIndex);
          }

          const embeddedSignature = await output.embedPng(rotatedBytes);
          const originalWidth =
            instance.position.width * viewport.width;

          const centerX =
            (instance.position.x + instance.position.width / 2) *
            viewport.width;

          const centerY =
            (instance.position.y + instance.position.width * 0.14) *
            viewport.height;

          const rotatedWidth =
            (originalWidth * embeddedSignature.width) / 1000;

          const rotatedHeight =
            (originalWidth * embeddedSignature.height) / 1000;

          const left = centerX - rotatedWidth / 2;
          const top = centerY - rotatedHeight / 2;
          const right = left + rotatedWidth;
          const bottom = top + rotatedHeight;

          const corners = [
            viewport.convertToPdfPoint(left, top),
            viewport.convertToPdfPoint(right, top),
            viewport.convertToPdfPoint(left, bottom),
            viewport.convertToPdfPoint(right, bottom),
          ];

          const xs = corners.map((point) => point[0]);
          const ys = corners.map((point) => point[1]);

          output.getPage(index - 1).drawImage(embeddedSignature, {
            x: Math.min(...xs),
            y: Math.min(...ys),
            width: Math.max(...xs) - Math.min(...xs),
            height: Math.max(...ys) - Math.min(...ys),
          });
        }
      } finally {
        previewPage.cleanup();
      }
    }

    const brandedBytes = await saveBrandedPdf(output);

    const blob = new Blob(
      [brandedBytes.buffer as ArrayBuffer],
      { type: "application/pdf" },
    );

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = `${file.name.replace(/\.pdf$/i, "")}-signed.pdf`;

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch {
    setError(t("signPdf.signedPdfCouldNotBeCreated"));
  } finally {
    setIsExporting(false);
  }
}
  return (
  <main className="sign-pdf-page-content">
    <section
      className="tool-workspace sign-pdf-workspace"
      aria-label={t("signPdf.workspaceLabel")}
    >
      {file === null ? (
        <div className="sign-pdf-empty-state">
          <div className="tool-page-header">{header}</div>

          <GlobalToolUploadArea
            inputRef={inputRef}
            accept="application/pdf,.pdf"
            emptyState
            instructionText={t("signPdf.uploadInstruction")}
            helperText={t("signPdf.privacyNotice")}
            triggerLabel={
              isLoading
                ? t("signPdf.loadingPdf")
                : t("signPdf.uploadPdf")
            }
            wrapperClassName="sign-pdf-upload-area clean-upload-area ff-global-upload-frame"
            onChange={(event) => void handleFileChange(event)}
            onFilesDrop={(files) => {
              const selected = files[0];
              if (selected) {
                const fakeEvent = {
                  target: { files },
                  currentTarget: { files, value: "" },
                } as unknown as React.ChangeEvent<HTMLInputElement>;

                void handleFileChange(fakeEvent);
              }
            }}
            disabled={isLoading}
            showTrigger
          />
        </div>
      ) : (
        <div className="sign-pdf-replace-input">
          <GlobalToolUploadArea
            inputRef={inputRef}
            accept="application/pdf,.pdf"
            onChange={(event) => void handleFileChange(event)}
            onFilesDrop={(files) => {
              const selected = files[0];
              if (selected) {
                const fakeEvent = {
                  target: { files },
                  currentTarget: { files, value: "" },
                } as unknown as React.ChangeEvent<HTMLInputElement>;

                void handleFileChange(fakeEvent);
              }
            }}
            disabled={isLoading}
            showTrigger={false}
            showHelper={false} wrapperClassName="ff-global-upload-frame"
          />
        </div>
      )}

      {isLoading && (
        <p className="processing-note sign-pdf-loading" role="status">
          {t("signPdf.loadingPdf")}
        </p>
      )}

      {pdf && file && (
        <div className="sign-pdf-operation">
          <div className="sign-pdf-page-navigation">
            <div className="sign-pdf-document-name">
              <UploadedFileName value={file.name} focusable={false} />
            </div>

            <div className="sign-pdf-navigation-controls">
              <button
                className="sign-pdf-nav-button"
                type="button"
                disabled={pageNumber <= 1}
                onClick={() => setPageNumber((value) => value - 1)}
              >
                {t("signPdf.previous")}
              </button>

              <span className="sign-pdf-page-indicator">
                {t("signPdf.pageIndicator", {
                  page: pageNumber,
                  total: pdf.numPages,
                })}
              </span>

              <button
                className="sign-pdf-nav-button"
                type="button"
                disabled={pageNumber >= pdf.numPages}
                onClick={() => setPageNumber((value) => value + 1)}
              >
                {t("signPdf.next")}
              </button>
            </div>
          </div>

          <div className="sign-pdf-main-layout">
            <div className="sign-pdf-controls-panel">
              <div className="sign-pdf-panel-heading">
                <h2>{t("signPdf.signatureSettings")}</h2>
                <p>{t("signPdf.signatureSettingsDescription")}</p>
              </div>

              <div className="sign-pdf-section">
                <label className="sign-pdf-label">
                  {t("signPdf.drawSignature")}
                </label>

                <canvas
                  ref={signatureCanvasRef}
                  className="sign-pdf-signature-canvas"
                  style={{
                    backgroundColor:
                      signatureColor.toLowerCase() === "#ffffff"
                        ? "#252A32"
                        : "#FFFFFF",
                  }}
                  width={1000}
                  height={280}
                  onPointerDown={startDrawing}
                  onPointerMove={continueDrawing}
                  onPointerUp={finishDrawing}
                  onPointerCancel={finishDrawing}
                  aria-label={t("signPdf.drawSignature")}
                />

                <button
                  className="sign-pdf-enlarge-button"
                  type="button"
                  onClick={() => setIsSignatureExpanded(true)}
                >
                  {t("signPdf.enlargeSignatureArea")}
                </button>

                <div className="sign-pdf-color-control">
                  <label
                    className="sign-pdf-label"
                    htmlFor="sign-pdf-color"
                  >
                    {t("signPdf.signatureColor")}
                  </label>

                  <div className="sign-pdf-color-row">
                    <input
                      id="sign-pdf-color"
                      type="color"
                      value={signatureColor}
                      onChange={(event) => {
                        clearSignature();
                        setSignatureColor(event.target.value);
                      }}
                      aria-label={t("signPdf.chooseSignatureColor")}
                    />
                    <span>{signatureColor.toUpperCase()}</span>
                  </div>
                </div>

                <button
                  className="sign-pdf-clear-button"
                  type="button"
                  onClick={clearSignature}
                >
                  {t("signPdf.clearSignature")}
                </button>

                <button
                  className="sign-pdf-clear-button"
                  type="button"
                  onClick={addSignatureToCurrentPage}
                  disabled={!signature}
                >
                  {t("signPdf.addSignatureToPage")}
                </button>

                <button
                  className="sign-pdf-clear-button"
                  type="button"
                  onClick={removeSelectedSignature}
                  disabled={!selectedSignature}
                >
                  {t("signPdf.removeSelectedSignature")}
                </button>
              </div>

              <div className="sign-pdf-section sign-pdf-size-section">
                <div className="sign-pdf-setting-heading">
                  <label
                    className="sign-pdf-label"
                    htmlFor="sign-pdf-width"
                  >
                    {t("signPdf.signatureSize")}
                  </label>
                  <span>
                    {Math.round(
                      (selectedSignature?.position.width ?? 0.15) * 100
                    )}
                    %
                  </span>
                </div>

                <input
                  id="sign-pdf-width"
                  className="sign-pdf-size"
                  type="range"
                  min="15"
                  max="65"
                  disabled={!selectedSignature}
                  value={Math.round(
                    (selectedSignature?.position.width ?? 0.15) * 100
                  )}
                  onChange={(event) => {
                    if (!selectedSignature) return;
                    const width = Number(event.target.value) / 100;
                    updateSignatureInstance(
                      pageNumber,
                      selectedSignature.id,
                      (instance) => ({
                        ...instance,
                        position: {
                          ...instance.position,
                          width,
                          x: Math.min(instance.position.x, 1 - width),
                        },
                      })
                    );
                  }}
                />
              </div>

              <div className="sign-pdf-section sign-pdf-rotation-section">
                <div className="sign-pdf-setting-heading">
                  <label
                    className="sign-pdf-label"
                    htmlFor="sign-pdf-rotation"
                  >
                    {t("signPdf.signatureRotation")}
                  </label>
                  <span>{selectedSignature?.rotation ?? 0}ֲ°</span>
                </div>

                <input
                  id="sign-pdf-rotation"
                  className="sign-pdf-size"
                  type="range"
                  min="-180"
                  max="180"
                  step="1"
                  disabled={!selectedSignature}
                  value={selectedSignature?.rotation ?? 0}
                  onChange={(event) => {
                    if (!selectedSignature) return;
                    const nextRotation = Number(event.target.value);
                    updateSignatureInstance(
                      pageNumber,
                      selectedSignature.id,
                      (instance) => ({
                        ...instance,
                        rotation: nextRotation,
                      })
                    );
                  }}
                />
              </div>

              <div className="sign-pdf-controls-footer">
                <button
                  className="sign-pdf-download-button"
                  type="button"
                  onClick={() => void exportSignedPdf()}
                  disabled={placedSignatureCount === 0 || isExporting}
                >
                  {isExporting
                    ? t("signPdf.creatingPdf")
                    : t("signPdf.downloadSignedPdf")}
                </button>

                <button
                  className="sign-pdf-another-button"
                  type="button"
                  onClick={() => {
                    setPdf(null);
                    setFile(null);
                    setPageNumber(1);
                    setSignaturesByPage({});
                    setSelectedSignatureKey(null);
                    dragRef.current = null;
                    setIsSignatureExpanded(false);
                    clearSignature();
                  }}
                  disabled={isExporting}
                >
                  {t("signPdf.chooseAnotherPdf")}
                </button>
              </div>
            </div>

            <div className="sign-pdf-preview-panel">
              <div className="sign-pdf-preview-heading">
                <h2>{t("signPdf.documentPreview")}</h2>
                <p>{t("signPdf.dragSignatureToPosition")}</p>
              </div>

              <div className="edit-pdf-preview-scroll sign-pdf-preview-scroll">
                <div
                  ref={previewShellRef}
                  className="edit-pdf-page-shell sign-pdf-page-shell"
                  onPointerMove={handlePreviewPointerMove}
                  onPointerUp={stopPreviewDrag}
                  onPointerCancel={stopPreviewDrag}
                >
                  <canvas
                    ref={previewCanvasRef}
                    className="edit-pdf-canvas"
                    aria-label={t("signPdf.pdfPageAria", {
                      page: pageNumber,
                    })}
                  />

                  {currentPageSignatures.length > 0 &&
                    pageSize.width > 0 && (
                      <div className="edit-pdf-overlay">
                        {currentPageSignatures.map((instance) => (
                          <div
                            key={instance.id}
                            className={`sign-pdf-signature-frame${
                              selectedSignatureKey?.pageNumber === pageNumber &&
                              selectedSignatureKey.id === instance.id
                                ? " is-selected"
                                : ""
                            }`}
                            onPointerDown={(event) =>
                              handleSignatureDragStart(event, instance)
                            }
                            style={{
                              left: `${instance.position.x * 100}%`,
                              top: `${instance.position.y * 100}%`,
                              width: `${instance.position.width * 100}%`,
                              transform: `rotate(${instance.rotation}deg)`,
                            }}
                          >
                            <img
                              src={instance.image}
                              alt={t("signPdf.placedSignatureAlt")}
                              className="sign-pdf-signature-preview"
                              draggable={false}
                            />
                          </div>
                        ))}
                      </div>
                    )}
                </div>
              </div>

              <p className="sign-pdf-preview-hint">
                {t("signPdf.previewHint")}
              </p>
            </div>
          </div>
        </div>
      )}

      {error && (
        <p className="pdf-error sign-pdf-error" role="alert">
          {error}
        </p>
      )}
    </section>

    {isSignatureExpanded && (
      <div
        className="sign-pdf-expanded-modal"
        onClick={() => setIsSignatureExpanded(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setIsSignatureExpanded(false);
        }}
      >
        <div
          className="sign-pdf-expanded-dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sign-pdf-expanded-title"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="sign-pdf-expanded-header">
            <div>
              <h2 id="sign-pdf-expanded-title">
                {t("signPdf.drawSignature")}
              </h2>
              <p>
                {t("signPdf.enlargedSignatureDescription")}
              </p>
            </div>

            <button
              className="sign-pdf-expanded-close"
              type="button"
              onClick={() => setIsSignatureExpanded(false)}
              aria-label={t("signPdf.closeEnlargedSignatureArea")}
            >
              {t("signPdf.closeEnlargedSignatureArea")}
            </button>
          </div>

          <canvas
            ref={expandedSignatureCanvasRef}
            className="sign-pdf-signature-canvas sign-pdf-expanded-canvas"
            style={{
              backgroundColor:
                signatureColor.toLowerCase() === "#ffffff"
                  ? "#252A32"
                  : "#FFFFFF",
            }}
            width={2000}
            height={560}
            onPointerDown={startDrawing}
            onPointerMove={continueDrawing}
            onPointerUp={finishDrawing}
            onPointerCancel={finishDrawing}
            aria-label={t("signPdf.enlargedSignatureDescription")}
          />

          <div className="sign-pdf-expanded-actions">
            <button
              className="sign-pdf-clear-button"
              type="button"
              onClick={clearSignature}
            >
              {t("signPdf.clearSignature")}
            </button>

            <button
              className="sign-pdf-expanded-done"
              type="button"
              onClick={() => setIsSignatureExpanded(false)}
            >
              {t("signPdf.done")}
            </button>
          </div>
        </div>
      </div>
    )}

    {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/sign-pdf-illustration.png"
            alt="Sign a PDF document by adding a handwritten signature"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />
     <RelatedToolsSection items={relatedTools} />
  </main>
);
}
