"use client";

import styles from "./FillPdfFormsWorkspace.module.css";
import { useEffect, useRef, useState } from "react";
import {
  PDFCheckBox,
  PDFDropdown,
  PDFDocument,
  PDFRadioGroup,
  PDFTextField,
} from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import { saveBrandedPdf } from "@/lib/branding/pdf-branding";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import type { PDFDocumentLoadingTask, PDFDocumentProxy } from "pdfjs-dist";
import ToolGrid from "@/components/home/ToolGrid";
import { getRelatedTools } from "@/config/tools";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";



type FieldKind = "text" | "checkbox" | "dropdown" | "radio";
type FieldValue = string | string[] | boolean;

type FormField = {
  name: string;
  kind: FieldKind;
  required: boolean;
  readOnly: boolean;
  value: FieldValue;
  options?: string[];
  multiline?: boolean;
  multiselect?: boolean;
};

export default function FillPdfFormsWorkspace() {
  const { t, language } = useLocalization();
  const { header, setHasFiles, setOpenFilePicker, setOpenUploadMenu, uploadMenuAnchorRef } = useToolFileState();
  const inputRef = useRef<HTMLInputElement>(null);
  const menuInputRef = useRef<HTMLInputElement>(null);
  const openMenuRef = useRef<(() => void) | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [fields, setFields] = useState<FormField[]>([]);
  const [values, setValues] = useState<Record<string, FieldValue>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const relatedTools = getRelatedTools("fill-pdf-forms", "pdf", 12);
  const toolContent = getToolContent(language, "fill-pdf-forms");
  

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loadingTaskRef = useRef<PDFDocumentLoadingTask | null>(null);
  const currentBytesRef = useRef<Uint8Array | null>(null);

  const previewTaskRef = useRef<PDFDocumentLoadingTask | null>(null);
  const previewVersionRef = useRef(0);
    useEffect(() => {
    setHasFiles(Boolean(file));
  }, [file, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    setOpenUploadMenu(() => () => openMenuRef.current?.());

    return () => {
      setOpenFilePicker(null);
      setOpenUploadMenu(null);
    };
  }, [setOpenFilePicker, setOpenUploadMenu]);

    
async function selectFile(selected: File | null) {
  setError("");
  setSuccess("");
  setPreviewError("");
  setIsPreviewLoading(false);
  setFields([]);
  setValues({});
  setPdf(null);
  await previewTaskRef.current?.destroy().catch(() => undefined);
  previewTaskRef.current = null;
  setPageNumber(1);
  currentBytesRef.current = null;

  await loadingTaskRef.current?.destroy().catch(() => undefined);
  loadingTaskRef.current = null;

  if (!selected) {
    setFile(null);
    setIsPreviewLoading(false);
    return;
  }

  if (
    selected.type !== "application/pdf" &&
    !selected.name.toLowerCase().endsWith(".pdf")
  ) {
    setFile(null);
    setError(t("fillPdfForms.selectPdf"));
    return;
  }

  setIsProcessing(true);
  setIsPreviewLoading(true);

  let failureMessage = t("fillPdfForms.fieldsCouldNotRead");

  try {
    const bytes = new Uint8Array(await selected.arrayBuffer());
    currentBytesRef.current = bytes;
    const pdfDoc = await PDFDocument.load(bytes, { ignoreEncryption: true });

    let form;
    try {
      form = pdfDoc.getForm();
    } catch {
      failureMessage = t("fillPdfForms.interactiveFormMissing");
      throw new Error(failureMessage);
    }

    const detected: FormField[] = [];

    for (const field of form.getFields()) {
      const name = field.getName();
      const common = {
        name,
        required: field.isRequired(),
        readOnly: field.isReadOnly(),
      };

      if (field instanceof PDFTextField) {
        detected.push({
          ...common,
          kind: "text",
          value: field.getText() ?? "",
          multiline: field.isMultiline(),
        });
      } else if (field instanceof PDFCheckBox) {
        detected.push({
          ...common,
          kind: "checkbox",
          value: field.isChecked(),
        });
      } else if (field instanceof PDFDropdown) {
        detected.push({
          ...common,
          kind: "dropdown",
          value: field.getSelected(),
          options: field.getOptions(),
          multiselect: field.isMultiselect(),
        });
      } else if (field instanceof PDFRadioGroup) {
        detected.push({
          ...common,
          kind: "radio",
          value: field.getSelected() ?? "",
          options: field.getOptions(),
        });
      }
    }

    if (detected.length === 0) {
      failureMessage = t("fillPdfForms.supportedFieldsMissing");
      throw new Error(failureMessage);
    }

    const initialValues: Record<string, FieldValue> = {};
    for (const field of detected) {
      initialValues[field.name] = field.value;
    }

    setFile(selected);
    setPdf(null);
    setFields(detected);
    setValues(initialValues);
  } catch {
    setFile(null);
    currentBytesRef.current = null;
    setIsPreviewLoading(false);
    setError(failureMessage);
  } finally {
    setIsProcessing(false);
  }
}


  useEffect(() => {
  return () => {
    previewVersionRef.current += 1;
    void loadingTaskRef.current?.destroy().catch(() => undefined);
    void previewTaskRef.current?.destroy().catch(() => undefined);
  };
}, []);


  
  useEffect(() => {
    if (!file || !currentBytesRef.current || fields.length === 0) return;

    let cancelled = false;
    let pendingTask: PDFDocumentLoadingTask | null = null;
    let promoted = false;
    const version = ++previewVersionRef.current;

    
async function updateLivePreview() {
  setIsPreviewLoading(true);
  setPreviewError("");

  let failureMessage = t("fillPdfForms.previewUpdateFailed");

  try {
    const sourceBytes = currentBytesRef.current;
    if (!sourceBytes) return;

    const pdfDoc = await PDFDocument.load(
      new Uint8Array(sourceBytes),
      { ignoreEncryption: true },
    );

    const fontResponse = await fetch("/ocr/noto-sans-hebrew-latin-400.ttf");
    if (!fontResponse.ok) {
      failureMessage = t("fillPdfForms.localFontCouldNotLoad");
      throw new Error(failureMessage);
    }

    const fontBytes = new Uint8Array(await fontResponse.arrayBuffer());
    pdfDoc.registerFontkit(fontkit);
    const customFont = await pdfDoc.embedFont(fontBytes, { subset: false });

    const form = pdfDoc.getForm();

    for (const field of fields) {
      if (field.readOnly) continue;

      const value = values[field.name];

      if (field.kind === "text") {
        const textField = form.getTextField(field.name);
        textField.setText(String(value ?? ""));
        textField.updateAppearances(customFont);
      } else if (field.kind === "checkbox") {
        const checkbox = form.getCheckBox(field.name);
        if (value === true) checkbox.check();
        else checkbox.uncheck();
        checkbox.updateAppearances();
      } else if (field.kind === "dropdown") {
        const dropdown = form.getDropdown(field.name);
        if (Array.isArray(value)) {
          if (value.length) dropdown.select(value);
          else dropdown.clear();
        } else if (value) {
          dropdown.select(String(value));
        } else {
          dropdown.clear();
        }
        dropdown.updateAppearances(customFont);
      } else if (field.kind === "radio") {
        const radio = form.getRadioGroup(field.name);
        if (value) radio.select(String(value));
        else radio.clear();
        radio.updateAppearances();
      }
    }

    const updatedBytes = await pdfDoc.save();

    if (cancelled || version !== previewVersionRef.current) return;

    const pdfjs = await import("pdfjs-dist");
    pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

    const task = pdfjs.getDocument({
      data: new Uint8Array(updatedBytes),
      disableWorkerRendering: true,
    });

    pendingTask = task;
    const previewDocument = await task.promise;

    if (cancelled || version !== previewVersionRef.current) {
      await task.destroy().catch(() => undefined);
      pendingTask = null;
      return;
    }

    const previousTask = previewTaskRef.current;

    previewTaskRef.current = task;
    promoted = true;
    pendingTask = null;

    setPdf(previewDocument);

    if (previousTask && previousTask !== task) {
      void previousTask.destroy().catch(() => undefined);
    }
  } catch {
    if (!cancelled && version === previewVersionRef.current) {
      setPreviewError(failureMessage);
    }

    if (pendingTask && !promoted) {
      await pendingTask.destroy().catch(() => undefined);
      pendingTask = null;
    }
  } finally {
    if (!cancelled && version === previewVersionRef.current) {
      setIsPreviewLoading(false);
    }
  }
}


    void updateLivePreview();

    return () => {
      cancelled = true;

      if (pendingTask && !promoted) {
        const taskToDestroy = pendingTask;
        pendingTask = null;
        void taskToDestroy.destroy().catch(() => undefined);
      }
    };
  }, [file, fields, values]);


  
  useEffect(() => {
    if (!pdf || !canvasRef.current) return;
    const currentPdf = pdf;
    let cancelled = false;
    let renderTask: { cancel: () => void; promise: Promise<void> } | null = null;
    let pageToClean: Awaited<ReturnType<PDFDocumentProxy["getPage"]>> | null = null;

    
async function renderPreview() {
  let temporaryCanvas: HTMLCanvasElement | null = null;
  let failureMessage = t("fillPdfForms.pageCouldNotRender");

  try {
    const page = await currentPdf.getPage(pageNumber);
    pageToClean = page;

    if (cancelled || !canvasRef.current) return;

    const viewport = page.getViewport({ scale: 1.25 });

    temporaryCanvas = document.createElement("canvas");
    temporaryCanvas.width = Math.ceil(viewport.width);
    temporaryCanvas.height = Math.ceil(viewport.height);

    const temporaryContext = temporaryCanvas.getContext("2d");

    if (!temporaryContext) {
      failureMessage = t("fillPdfForms.previewCouldNotCreate");
      throw new Error(failureMessage);
    }

    renderTask = page.render({
      canvas: temporaryCanvas,
      canvasContext: temporaryContext,
      viewport,
    });

    await renderTask.promise;

    if (cancelled || !canvasRef.current) return;

    const visibleCanvas = canvasRef.current;
    const visibleContext = visibleCanvas.getContext("2d");

    if (!visibleContext) {
      failureMessage = t("fillPdfForms.previewCouldNotCreate");
      throw new Error(failureMessage);
    }

    visibleCanvas.width = temporaryCanvas.width;
    visibleCanvas.height = temporaryCanvas.height;
    visibleContext.drawImage(temporaryCanvas, 0, 0);
  } catch (caught) {
    if (
      !cancelled &&
      (!(caught instanceof Error) ||
        caught.name !== "RenderingCancelledException")
    ) {
      setPreviewError(failureMessage);
    }
  } finally {
    pageToClean?.cleanup();

    if (temporaryCanvas) {
      temporaryCanvas.width = 0;
      temporaryCanvas.height = 0;
    }
  }
}


    void renderPreview();

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pdf, pageNumber]);


  function updateValue(name: string, value: FieldValue) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  
async function fillPdf() {
  if (!file || !currentBytesRef.current || isProcessing) return;

  setIsProcessing(true);
  setError("");
  setSuccess("");

  let stage = t("fillPdfForms.stageReading");
  let failureMessage = t("fillPdfForms.pdfCouldNotFill");

  try {
    const pdfDoc = await PDFDocument.load(currentBytesRef.current, {
      ignoreEncryption: true,
    });

    stage = t("fillPdfForms.stageLoadingFont");
    const fontResponse = await fetch("/ocr/noto-sans-hebrew-latin-400.ttf");
    if (!fontResponse.ok) {
      failureMessage = t("fillPdfForms.localFontCouldNotLoad");
      throw new Error(failureMessage);
    }

    const fontBytes = new Uint8Array(await fontResponse.arrayBuffer());
    pdfDoc.registerFontkit(fontkit);
    const customFont = await pdfDoc.embedFont(fontBytes, { subset: false });

    const form = pdfDoc.getForm();

    stage = t("fillPdfForms.stageValidating");
    for (const field of fields) {
      const value = values[field.name];
      const empty =
        value === undefined ||
        value === "" ||
        (Array.isArray(value) && value.length === 0);

      if (field.required && !field.readOnly && empty) {
        failureMessage = t("fillPdfForms.requiredField", {
          field: field.name,
        });
        throw new Error(failureMessage);
      }
    }

    stage = t("fillPdfForms.stageFilling");
    for (const field of fields) {
      if (field.readOnly) continue;
      const value = values[field.name];

      try {
        if (field.kind === "text") {
          const tf = form.getTextField(field.name);
          tf.setText(String(value ?? ""));
          tf.updateAppearances(customFont);
        } else if (field.kind === "checkbox") {
          const cb = form.getCheckBox(field.name);
          if (value === true) cb.check();
          else cb.uncheck();
          cb.updateAppearances();
        } else if (field.kind === "dropdown") {
          const dropdown = form.getDropdown(field.name);
          if (Array.isArray(value)) {
            if (value.length) dropdown.select(value);
            else dropdown.clear();
          } else if (value) {
            dropdown.select(String(value));
          } else {
            dropdown.clear();
          }
          dropdown.updateAppearances(customFont);
        } else if (field.kind === "radio") {
          const radio = form.getRadioGroup(field.name);
          if (value) radio.select(String(value));
          else radio.clear();
          radio.updateAppearances();
        }
      } catch {
        // ׳׳ ׳’׳ ׳•׳ ׳’׳™׳‘׳•׳™ ׳׳׳§׳¨׳” ׳©׳©׳“׳” ׳¡׳₪׳¦׳™׳₪׳™ ׳‘׳˜׳•׳₪׳¡ ׳ ׳¢׳•׳ ׳׳• ׳“׳•׳¨׳© ׳˜׳™׳₪׳•׳ ׳׳™׳•׳—׳“
      }
    }

    // ׳׳ ׳™׳¢׳× ׳ ׳₪׳™׳׳” ׳‘׳˜׳¢׳™׳ ׳× ׳₪׳•׳ ׳˜׳™׳ ׳•׳™׳–׳•׳׳׳™׳× ׳’׳׳•׳‘׳׳™׳×
    try {
      form.updateFieldAppearances(customFont);
    } catch {
      // ׳”׳×׳¢׳׳׳•׳× ׳׳ ׳ ׳›׳©׳ ׳’׳׳•׳‘׳׳™׳× ׳›׳ ׳¢׳•׳“ ׳”׳©׳“׳•׳× ׳¢׳•׳“׳›׳ ׳• ׳₪׳¨׳˜׳ ׳™׳×
    }

    // ׳”׳¡׳¨׳× ׳ ׳¢׳™׳׳× ׳”׳˜׳•׳₪׳¡ ׳›׳“׳™ ׳©׳”׳¢׳¨׳›׳™׳ ׳™׳”׳™׳• ׳’׳׳•׳™׳™׳ ׳‘׳›׳ ׳¦׳•׳₪׳” PDF ׳—׳™׳¦׳•׳ ׳™
    try {
      form.flatten();
    } catch {
      // ׳׳ ׳”-flatten ׳ ׳›׳©׳, ׳ ׳©׳׳•׳¨ ׳׳× ׳”׳˜׳•׳₪׳¡ ׳›׳₪׳™ ׳©׳”׳•׳
    }

    stage = t("fillPdfForms.stageBranding");
    const brandedBytes = await saveBrandedPdf(pdfDoc);

    const outputBuffer = brandedBytes.buffer.slice(
      brandedBytes.byteOffset,
      brandedBytes.byteOffset + brandedBytes.byteLength,
    ) as ArrayBuffer;

    const blob = new Blob([outputBuffer], {
      type: "application/pdf",
    });
    const url = URL.createObjectURL(blob);
    const anchor = window.document.createElement("a");
    anchor.href = url;
    anchor.download = `${file.name.replace(/\.pdf$/i, "")}-filled.pdf`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

    setSuccess(t("fillPdfForms.downloadSuccess"));
  } catch {
    setError(`${stage}: ${failureMessage}`);
  } finally {
    setIsProcessing(false);
  }
}


  function resetTool() {
    setFile(null);
    setFields([]);
    setValues({});
    setPdf(null);
    void previewTaskRef.current?.destroy().catch(() => undefined);
previewTaskRef.current = null;
    currentBytesRef.current = null;
    setError("");
    setSuccess("");

    if (inputRef.current) inputRef.current.value = "";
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
      <UploadSourceMenu
        inputRef={menuInputRef}
        openMenuRef={openMenuRef}
        menuAnchorRef={uploadMenuAnchorRef}
        showTrigger={false}
        showHelper={false}
        onChange={(event) => {
          void selectFile(event.currentTarget.files?.[0] ?? null);
          event.currentTarget.value = "";
        }}
        accept={"application/pdf,.pdf"}
        disabled={isProcessing}
      />
    <section
      className={`tool-workspace ${styles.workspace}`}
      aria-label={t("fillPdfForms.workspaceLabel")}
    >
      <div
        className={styles.emptyState}
        style={{ display: !file && !isProcessing ? "block" : "none" }}
      >
        <div className="tool-page-header">{header}</div>

        <GlobalToolUploadArea
          wrapperClassName="clean-upload-area ff-global-upload-frame"
          inputRef={inputRef}
          onChange={(event) => {
            void selectFile(event.currentTarget.files?.[0] ?? null);
            event.currentTarget.value = "";
          }}
          onFilesDrop={(files) => {
            if (files.length > 0) {
              void selectFile(files[0]);
            }
          }}
          disabled={isProcessing}
          accept=".pdf,application/pdf"
          emptyState
          instructionText={t("fillPdfForms.uploadInstruction")}
          triggerLabel={t("fillPdfForms.uploadTrigger")}
          helperText={t("fillPdfForms.privacyNotice")}
        />
      </div>

      {isProcessing && (
        <p className={styles.status}>
          {t("fillPdfForms.readingPdf")}
        </p>
      )}

      {file && (
        <div className={styles.layout}>
          <div className={styles.previewPanel}>
            {isPreviewLoading && (
              <p className={styles.previewLoading} role="status">
                {pdf
                  ? t("fillPdfForms.updatingPreview")
                  : t("fillPdfForms.loadingPdfPreview")}
              </p>
            )}

            {pdf && (
              <div className={styles.preview}>
                <div className={styles.previewToolbar}>
                  <button
                    type="button"
                    className={styles.pageButton}
                    onClick={() =>
                      setPageNumber((current) => Math.max(1, current - 1))
                    }
                    disabled={pageNumber <= 1}
                  >
                    {t("fillPdfForms.previous")}
                  </button>

                  <span>
                    {t("fillPdfForms.pageIndicator", {
                      page: pageNumber,
                      total: pdf.numPages,
                    })}
                  </span>

                  <button
                    type="button"
                    className={styles.pageButton}
                    onClick={() =>
                      setPageNumber((current) =>
                        Math.min(pdf.numPages, current + 1),
                      )
                    }
                    disabled={pageNumber >= pdf.numPages}
                  >
                    {t("fillPdfForms.next")}
                  </button>
                </div>

                <div className={styles.previewScroll}>
                  <div className={styles.pageShell}>
                    <canvas
                      ref={canvasRef}
                      className={styles.canvas}
                      aria-label={t("fillPdfForms.pageIndicator", {
                        page: pageNumber,
                        total: pdf.numPages,
                      })}
                    />
                  </div>
                </div>

                {previewError && (
                  <p className={styles.error}>{previewError}</p>
                )}
              </div>
            )}
          </div>

          <div className={styles.settings}>
            <h3 className={styles.settingsHeading}>
              {t("fillPdfForms.formFields", { count: fields.length })}
            </h3>

            <div className={styles.fields}>
              {fields.map((field) => (
                <div
                  className={styles.field}
                  key={field.name}
                >
                  <label
                    className={styles.fieldLabel}
                    htmlFor={`fill-field-${field.name}`}
                  >
                    {field.name}
                    {field.required ? (
                      <span style={{ color: "var(--ff-danger)" }}> *</span>
                    ) : (
                      ""
                    )}
                  </label>

                  {field.kind === "text" &&
                    (field.multiline ? (
                      <textarea
                        id={`fill-field-${field.name}`}
                        className={styles.fieldTextarea}
                        rows={3}
                        value={String(values[field.name] ?? "")}
                        onChange={(event) =>
                          updateValue(field.name, event.target.value)
                        }
                        disabled={field.readOnly || isProcessing}
                        required={field.required}
                      />
                    ) : (
                      <input
                        id={`fill-field-${field.name}`}
                        className={styles.fieldInput}
                        type="text"
                        value={String(values[field.name] ?? "")}
                        onChange={(event) =>
                          updateValue(field.name, event.target.value)
                        }
                        disabled={field.readOnly || isProcessing}
                        required={field.required}
                      />
                    ))}

                  {field.kind === "checkbox" && (
                    <div className={styles.checkboxField}>
                      <input
                        id={`fill-field-${field.name}`}
                        className={styles.checkboxInput}
                        type="checkbox"
                        checked={Boolean(values[field.name])}
                        onChange={(event) =>
                          updateValue(field.name, event.target.checked)
                        }
                        disabled={field.readOnly || isProcessing}
                      />

                      <span className={styles.checkboxLabel}>
                        {t("fillPdfForms.checkToEnable")}
                      </span>
                    </div>
                  )}

                  {field.kind === "dropdown" && (
                    <select
                      id={`fill-field-${field.name}`}
                      className={styles.fieldSelect}
                      multiple={field.multiselect}
                      value={
                        Array.isArray(values[field.name])
                          ? (values[field.name] as string[])
                          : String(values[field.name] ?? "")
                      }
                      onChange={(event) => {
                        const nextValue = field.multiselect
                          ? Array.from(
                              event.target.selectedOptions,
                              (option) => option.value,
                            )
                          : event.target.value;

                        updateValue(field.name, nextValue);
                      }}
                      disabled={field.readOnly || isProcessing}
                      required={field.required}
                    >
                      {!field.multiselect && (
                        <option value="">
                          {t("fillPdfForms.selectOption")}
                        </option>
                      )}

                      {(field.options ?? []).map((option) => (
                        <option value={option} key={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  )}

                  {field.kind === "radio" && (
                    <select
                      id={`fill-field-${field.name}`}
                      className={styles.fieldSelect}
                      value={String(values[field.name] ?? "")}
                      onChange={(event) =>
                        updateValue(field.name, event.target.value)
                      }
                      disabled={field.readOnly || isProcessing}
                      required={field.required}
                    >
                      <option value="">
                        {t("fillPdfForms.selectOption")}
                      </option>

                      {(field.options ?? []).map((option) => (
                        <option value={option} key={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              ))}
            </div>

            <div className={styles.actions}>
              <button
                className={styles.primaryButton}
                type="button"
                onClick={() => void fillPdf()}
                disabled={isProcessing}
              >
                {isProcessing
                  ? t("fillPdfForms.fillingPdf")
                  : t("fillPdfForms.fillAndDownloadPdf")}
              </button>

              <button
                className={styles.secondaryButton}
                type="button"
                onClick={resetTool}
                disabled={isProcessing}
              >
                {t("fillPdfForms.chooseAnotherFile")}
              </button>
            </div>
          </div>
        </div>
      )}

      {error && (
        <p
          className={styles.error}
          role="alert"
        >
          {error}
        </p>
      )}

      {success && (
        <p
          className={styles.success}
          role="status"
        >
          {success}
        </p>
      )}
    </section>

        {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/fill-pdf-forms-illustration.png"
            alt="Fill in interactive fields and checkboxes in a PDF form"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />

    <section
      style={{
        padding: "3rem 1rem 1.5rem 1rem",
        maxWidth: "1600px",
        margin: "0 auto",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          marginBottom: "1.25rem",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "1.75rem",
            fontWeight: 700,
            color: "var(--foreground, #ffffff)",
            letterSpacing: "-0.01em",
          }}
        >
          {t("fillPdfForms.moreTools")}
        </h2>
      </div>

      <ToolGrid items={relatedTools} showIcons maxItems={9} />
    </section>
  </main>
);

}
