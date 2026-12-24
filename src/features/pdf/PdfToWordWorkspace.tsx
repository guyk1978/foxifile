"use client";

import { useEffect, useRef, useState } from "react";
import JSZip from "jszip";
import { Ream, WrongPasswordError } from "reamkit";
import UploadSourceMenu from "../../components/UploadSourceMenu";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";

const DOCX_MIME =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

type ItemStatus = "pending" | "processing" | "done" | "error";

type ConversionLosses = {
  dropped: number;
  degraded: number;
  substituted: number;
};

type WordItem = {
  id: number;
  file: File;
  password: string;
  passwordRequired: boolean;
  status: ItemStatus;
  progress: string;
  error: string;
  message: string;
  output: Blob | null;
  outputName: string;
  losses: ConversionLosses | null;
};

type ConversionResult = {
  blob: Blob;
  losses: ConversionLosses;
};

function containsSelectableText(value: unknown): boolean {
  if (!Array.isArray(value)) return false;

  for (const item of value) {
    if (!item || typeof item !== "object") continue;

    const record = item as Record<string, unknown>;

    if (record.kind === "paragraph") {
      const paragraph = record.paragraph;
      if (!paragraph || typeof paragraph !== "object") continue;

      const runs = (paragraph as Record<string, unknown>).runs;
      if (!Array.isArray(runs)) continue;

      if (
        runs.some(
          (run: unknown) =>
            !!run &&
            typeof run === "object" &&
            typeof (run as Record<string, unknown>).text === "string" &&
            ((run as Record<string, unknown>).text as string).trim().length > 0,
        )
      ) {
        return true;
      }
    }

    if (record.kind === "table") {
      const table = record.table;
      if (!table || typeof table !== "object") continue;

      const rows = (table as Record<string, unknown>).rows;
      if (!Array.isArray(rows)) continue;

      for (const row of rows) {
        if (!row || typeof row !== "object") continue;

        const cells = (row as Record<string, unknown>).cells;
        if (!Array.isArray(cells)) continue;

        for (const cell of cells) {
          if (!cell || typeof cell !== "object") continue;

          const content = (cell as Record<string, unknown>).content;
          if (containsSelectableText(content)) return true;
        }
      }
    }
  }

  return false;
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "An unexpected error occurred.";
}

function isWrongPassword(error: unknown): boolean {
  return (
    error instanceof WrongPasswordError ||
    (error instanceof Error && error.name === "WrongPasswordError")
  );
}

function getOutputName(filename: string): string {
  const base = filename.replace(/\.pdf$/i, "").trim() || "document";
  return `${base}.docx`;
}

function uniqueZipName(filename: string, usedNames: Set<string>): string {
  const dot = filename.lastIndexOf(".");
  const base = dot > 0 ? filename.slice(0, dot) : filename;
  const extension = dot > 0 ? filename.slice(dot) : "";
  let candidate = filename;
  let suffix = 2;

  while (usedNames.has(candidate.toLowerCase())) {
    candidate = `${base} (${suffix})${extension}`;
    suffix += 1;
  }

  usedNames.add(candidate.toLowerCase());
  return candidate;
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = window.document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  window.document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function convertPdfToWord(
  file: File,
  password: string,
  onProgress: (message: string) => void,
): Promise<ConversionResult> {
  onProgress("Reading PDF...");

  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const document = Ream.parse(
    bytes,
    password ? { password } : undefined,
  );

  if (!containsSelectableText(document.flow.body)) {
    throw new Error(
      "This PDF appears to contain no selectable text. OCR is required before it can be converted to Word.",
    );
  }

  onProgress("Converting to Word...");
  const result = await document.convertWithReport("docx");

  if (!result.bytes || result.bytes.length === 0) {
    throw new Error("The conversion did not produce a valid Word file.");
  }

  const losses: ConversionLosses = {
    dropped: result.losses.filter((loss) => loss.severity === "dropped").length,
    degraded: result.losses.filter((loss) => loss.severity === "degraded").length,
    substituted: result.losses.filter((loss) => loss.severity === "substituted").length,
  };

  const outputBytes = result.bytes.slice().buffer as ArrayBuffer;

  return {
    blob: new Blob([outputBytes], { type: DOCX_MIME }),
    losses,
  };
}

function createWordItem(file: File, id: number): WordItem {
  return {
    id,
    file,
    password: "",
    passwordRequired: false,
    status: "pending",
    progress: "",
    error: "",
    message: "",
    output: null,
    outputName: getOutputName(file.name),
    losses: null,
  };
}

export default function PdfToWordWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "pdf-to-word");
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(1);
  const processingRef = useRef(false);

  const [items, setItems] = useState<WordItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [zipBusy, setZipBusy] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [batchProgress, setBatchProgress] = useState("");
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const relatedTools = getRelatedTools("pdf-to-word", "pdf", 12);
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();

  useEffect(() => {
    setHasFiles(items.length > 0);
  }, [items.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  function updateItem(id: number, changes: Partial<WordItem>) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, ...changes } : item,
      ),
    );
  }

  function addFiles(files: FileList | File[]) {
    const selected = Array.from(files);
    const validFiles = selected.filter(
      (file) =>
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf"),
    );
    const invalidCount = selected.length - validFiles.length;

    if (validFiles.length > 0) {
      const newItems = validFiles.map((file) => {
        const item = createWordItem(file, nextIdRef.current);
        nextIdRef.current += 1;
        return item;
      });

      setItems((current) => [...current, ...newItems]);
    }

    setUploadError(
      invalidCount > 0
        ? `${invalidCount} file(s) were skipped. Please select PDF files only.`
        : "",
    );
  }

  async function convertOne(id: number) {
    if (processingRef.current) return;

    const item = items.find((entry) => entry.id === id);
    if (!item || item.status === "done") return;

    processingRef.current = true;
    setBusy(true);
    setBatchProgress("");

    updateItem(id, {
      status: "processing",
      progress: "Starting conversion...",
      error: "",
      message: "",
      losses: null,
    });

    try {
      const result = await convertPdfToWord(
        item.file,
        item.password,
        (progress) => updateItem(id, { progress }),
      );

      updateItem(id, {
        status: "done",
        progress: "",
        error: "",
        message: "Word document is ready.",
        passwordRequired: false,
        output: result.blob,
        outputName: getOutputName(item.file.name),
        losses: result.losses,
      });
    } catch (cause) {
      if (isWrongPassword(cause)) {
        updateItem(id, {
          status: "error",
          progress: "",
          passwordRequired: true,
          error: "This PDF is password-protected. Enter its password and try again.",
        });
      } else {
        updateItem(id, {
          status: "error",
          progress: "",
          error: getErrorMessage(cause),
        });
      }
    } finally {
      processingRef.current = false;
      setBusy(false);
    }
  }

  async function convertAll() {
    if (processingRef.current) return;

    const queue = items.filter((item) => item.status !== "done");
    if (queue.length === 0) return;

    processingRef.current = true;
    setBusy(true);

    let completed = 0;
    let failed = 0;

    try {
      for (let index = 0; index < queue.length; index += 1) {
        const item = queue[index];

        setBatchProgress(
          `Converting file ${index + 1} of ${queue.length}: ${item.file.name}`,
        );

        updateItem(item.id, {
          status: "processing",
          progress: "Reading PDF...",
          error: "",
          message: "",
          losses: null,
        });

        try {
          const result = await convertPdfToWord(
            item.file,
            item.password,
            (progress) => updateItem(item.id, { progress }),
          );

          updateItem(item.id, {
            status: "done",
            progress: "",
            error: "",
            message: "Word document is ready.",
            passwordRequired: false,
            output: result.blob,
            outputName: getOutputName(item.file.name),
            losses: result.losses,
          });

          completed += 1;
        } catch (cause) {
          failed += 1;

          if (isWrongPassword(cause)) {
            updateItem(item.id, {
              status: "error",
              progress: "",
              passwordRequired: true,
              error: "This PDF is password-protected. Enter its password and try again.",
            });
          } else {
            updateItem(item.id, {
              status: "error",
              progress: "",
              error: getErrorMessage(cause),
            });
          }
        }
      }

      setBatchProgress(
        `Finished: ${completed} completed, ${failed} failed.`,
      );
    } finally {
      processingRef.current = false;
      setBusy(false);
    }
  }

  async function downloadAllZip() {
    if (busy || zipBusy) return;

    const completedItems = items.filter(
      (item) => item.status === "done" && item.output,
    );

    if (completedItems.length === 0) return;

    setZipBusy(true);

    try {
      const zip = new JSZip();
      const usedNames = new Set<string>();

      for (const item of completedItems) {
        if (!item.output) continue;

        const name = uniqueZipName(item.outputName, usedNames);
        zip.file(name, item.output);
      }

      const blob = await zip.generateAsync({ type: "blob" });
      downloadBlob(blob, "foxifile-word-documents.zip");
    } catch (cause) {
      setBatchProgress(
        `Could not create the ZIP file: ${getErrorMessage(cause)}`,
      );
    } finally {
      setZipBusy(false);
    }
  }

  function removeItem(id: number) {
    if (busy || zipBusy) return;
    setItems((current) => current.filter((item) => item.id !== id));
  }

  const completedCount = items.filter((item) => item.status === "done").length;
  const failedCount = items.filter((item) => item.status === "error").length;
  const hasZipFiles = completedCount > 0;
  const hasConvertibleFiles = items.some((item) => item.status !== "done");

  
return (
  <main style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", paddingBottom: "4rem" }}>
    <section
      className="tool-workspace pdf-to-word-workspace"
      aria-label={t("pdfToWord.workspaceLabel")}
      style={{ width: "100%", maxWidth: "100%", padding: "1.5rem 1rem", boxSizing: "border-box" }}
    >
      {items.length === 0 ? (
        <div className="pdf-to-word-empty-state">
          <div className="tool-page-header">{header}</div>
          <GlobalToolUploadArea
            wrapperClassName="pdf-to-word-upload-area clean-upload-area ff-global-upload-frame"
            inputRef={inputRef}
            multiple
            accept=".pdf,application/pdf"
            emptyState
            instructionText={t("pdfToWord.dropInstruction")}
            triggerLabel={t("pdfToWord.uploadFiles")}
            helperText={t("pdfToWord.privacyNotice")}
            onChange={(event) => {
              if (event.currentTarget.files) addFiles(event.currentTarget.files);
              event.currentTarget.value = "";
            }}
            onFilesDrop={(files) => {
              void addFiles(files);
            }}
            disabled={busy || zipBusy}
            showTrigger
          />
        </div>
      ) : (
        <div className="pdf-to-word-replace-input">
          <GlobalToolUploadArea
            inputRef={inputRef}
            multiple
            accept=".pdf,application/pdf"
            showTrigger={false}
            showHelper={false}
            disabled={busy || zipBusy}
            onChange={(event) => {
              if (event.currentTarget.files) addFiles(event.currentTarget.files);
              event.currentTarget.value = "";
            }}
            onFilesDrop={(files) => {
              void addFiles(files);
            }} wrapperClassName="ff-global-upload-frame"
          />
        </div>
      )}

      {uploadError && (
        <p
          className="pdf-error"
          role="alert"
          style={{ color: "#ef4444", textAlign: "center", marginTop: "12px" }}
        >
          {uploadError}
        </p>
      )}

      {items.length > 0 && (
        <div style={{ marginTop: "24px" }}>
          <div
            className="pdf-to-word-toolbar"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "16px",
              background: "var(--card-bg, rgba(255,255,255,0.02))",
              border: "1px solid var(--border-color, rgba(125,125,125,0.2))",
              borderRadius: "12px",
              padding: "16px"
            }}
          >
            <div
              className="pdf-to-word-count"
              aria-live="polite"
              style={{
                display: "flex",
                gap: "12px",
                fontSize: "14px",
                color: "var(--text-primary, inherit)"
              }}
            >
              <strong>{items.length}</strong> {t("pdfToWord.pdfFiles")}
              <span>{t("pdfToWord.convertedCount", { count: completedCount })}</span>
              {failedCount > 0 && (
                <span>{t("pdfToWord.failedCount", { count: failedCount })}</span>
              )}
            </div>

            <div className="pdf-to-word-toolbar-actions" style={{ display: "flex", gap: "10px" }}>
              <button
                type="button"
                className="pdf-to-word-secondary-button"
                onClick={() => void convertAll()}
                disabled={busy || zipBusy || !hasConvertibleFiles}
                style={{
                  padding: "8px 16px",
                  background: "#ff5722",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                {busy ? t("pdfToWord.converting") : t("pdfToWord.convertAll")}
              </button>

              <button
                type="button"
                className="pdf-to-word-secondary-button"
                onClick={() => void downloadAllZip()}
                disabled={busy || zipBusy || !hasZipFiles}
                style={{
                  padding: "8px 16px",
                  background: "var(--button-bg, rgba(125,125,125,0.2))",
                  border: "none",
                  color: "var(--text-primary, inherit)",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "600"
                }}
              >
                {zipBusy ? t("pdfToWord.preparingZip") : t("pdfToWord.downloadAllZip")}
              </button>
            </div>
          </div>

          {/* גריד 3 פריטים בשורה עבור כרטיסי הקבצים */}
          <div
            className="pdf-to-word-list"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: "16px",
              width: "100%",
              boxSizing: "border-box"
            }}
          >
            {items.map((item) => (
              <article
                className="pdf-to-word-item"
                key={item.id}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  background: "var(--card-bg, rgba(255, 255, 255, 0.03))",
                  border: "1px solid var(--border-color, rgba(125, 125, 125, 0.2))",
                  borderRadius: "12px",
                  padding: "16px",
                  boxSizing: "border-box",
                  minWidth: "0",
                  gap: "12px"
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div
                    className="pdf-to-word-item-top"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: "8px"
                    }}
                  >
                    <div
                      className="pdf-to-word-item-file"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        minWidth: "0",
                        flex: 1
                      }}
                    >
                      <span
                        className="pdf-to-word-file-mark"
                        aria-hidden="true"
                        style={{
                          padding: "4px 8px",
                          background: "rgba(255, 87, 34, 0.15)",
                          color: "#ff5722",
                          borderRadius: "4px",
                          fontSize: "11px",
                          fontWeight: "bold",
                          flexShrink: 0
                        }}
                      >
                        PDF
                      </span>

                      <div
                        className="pdf-to-word-item-details"
                        style={{
                          minWidth: "0",
                          display: "flex",
                          flexDirection: "column"
                        }}
                      >
                        <strong
                          className="pdf-to-word-item-name"
                          style={{
                            fontSize: "13px",
                            fontWeight: "500",
                            color: "var(--text-primary, inherit)",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                          }}
                        >
                          <UploadedFileName value={item.file.name} focusable={false} />
                        </strong>

                        <span
                          className="pdf-to-word-item-size"
                          style={{ fontSize: "12px", opacity: 0.7 }}
                        >
                          {(item.file.size / (1024 * 1024)).toFixed(2)} MB
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="pdf-to-word-remove-button"
                      onClick={() => removeItem(item.id)}
                      disabled={busy || zipBusy}
                      aria-label={`${t("pdfToWord.removeFile")} ${item.file.name}`}
                      style={{
                        background: "transparent",
                        border: "none",
                        color: "#ef4444",
                        cursor: "pointer",
                        fontSize: "12px",
                        padding: "2px 4px"
                      }}
                    >
                      {t("pdfToWord.removeFile")}
                    </button>
                  </div>

                  {item.passwordRequired && (
                    <div
                      className="pdf-to-word-password"
                      style={{ display: "flex", flexDirection: "column", gap: "4px" }}
                    >
                      <label
                        htmlFor={`pdf-to-word-password-${item.id}`}
                        style={{ fontSize: "12px", opacity: 0.8 }}
                      >
                        {t("pdfToWord.pdfPassword")}
                      </label>

                      <input
                        id={`pdf-to-word-password-${item.id}`}
                        type="password"
                        value={item.password}
                        onChange={(event) =>
                          updateItem(item.id, {
                            password: event.target.value,
                          })
                        }
                        autoComplete="off"
                        disabled={busy || zipBusy}
                        style={{
                          padding: "6px 8px",
                          borderRadius: "6px",
                          background: "var(--card-bg, transparent)",
                          border: "1px solid var(--border-color, rgba(125,125,125,0.3))",
                          color: "inherit",
                          fontSize: "13px"
                        }}
                      />
                    </div>
                  )}
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    borderTop: "1px solid var(--border-color, rgba(125,125,125,0.15))",
                    paddingTop: "10px"
                  }}
                >
                  <div
                    className="pdf-to-word-item-bottom"
                    style={{ display: "flex", flexDirection: "column", gap: "6px" }}
                  >
                    <div
                      className="pdf-to-word-item-status"
                      aria-live="polite"
                      style={{ fontSize: "12px" }}
                    >
                      {item.status === "pending" && (
                        <span style={{ opacity: 0.7 }}>
                          {t("pdfToWord.readyToConvert")}
                        </span>
                      )}

                      {item.status === "processing" && (
                        <span style={{ color: "#ff5722" }}>
                          {item.progress || t("pdfToWord.converting")}
                        </span>
                      )}

                      {item.status === "done" && (
                        <span
                          className="pdf-to-word-item-success"
                          style={{ color: "#10b981" }}
                        >
                          {item.message}
                        </span>
                      )}

                      {item.status === "error" && (
                        <span
                          className="pdf-to-word-item-error"
                          role="alert"
                          style={{ color: "#ef4444" }}
                        >
                          {item.error}
                        </span>
                      )}
                    </div>

                    {item.status === "done" && item.output ? (
                      <button
                        type="button"
                        className="pdf-to-word-secondary-button"
                        onClick={() =>
                          downloadBlob(item.output!, item.outputName)
                        }
                        disabled={busy || zipBusy}
                        style={{
                          width: "100%",
                          padding: "8px",
                          background: "#ff5722",
                          color: "#fff",
                          border: "none",
                          borderRadius: "6px",
                          cursor: "pointer",
                          fontWeight: "bold",
                          fontSize: "12px"
                        }}
                      >
                        {t("pdfToWord.downloadWord")}
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="pdf-to-word-convert-button"
                        onClick={() => void convertOne(item.id)}
                        disabled={
                          busy ||
                          zipBusy ||
                          item.status === "processing" ||
                          (item.passwordRequired && !item.password)
                        }
                        style={{
                          width: "100%",
                          padding: "8px",
                          background: "#ff5722",
                          color: "#fff",
                          border: "none",
                          borderRadius: "6px",
                          cursor: "pointer",
                          fontWeight: "bold",
                          fontSize: "12px"
                        }}
                      >
                        {item.status === "processing"
                          ? t("pdfToWord.converting")
                          : item.status === "error"
                            ? t("pdfToWord.tryAgain")
                            : t("pdfToWord.convertToWord")}
                      </button>
                    )}
                  </div>

                  {item.losses &&
                    item.losses.dropped +
                      item.losses.degraded +
                      item.losses.substituted >
                      0 && (
                      <div
                        className="pdf-to-word-losses"
                        role="status"
                        style={{
                          fontSize: "11px",
                          opacity: 0.8,
                          display: "flex",
                          flexDirection: "column",
                          gap: "2px"
                        }}
                      >
                        <strong>{t("pdfToWord.conversionNotes")}</strong>

                        {item.losses.dropped > 0 && (
                          <span>
                            {t("pdfToWord.contentDropped", {
                              count: item.losses.dropped
                            })}
                          </span>
                        )}

                        {item.losses.degraded > 0 && (
                          <span>
                            {t("pdfToWord.contentDegraded", {
                              count: item.losses.degraded
                            })}
                          </span>
                        )}

                        {item.losses.substituted > 0 && (
                          <span>
                            {t("pdfToWord.contentSubstituted", {
                              count: item.losses.substituted
                            })}
                          </span>
                        )}
                      </div>
                    )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {batchProgress && (
        <p
          className="pdf-to-word-batch-status"
          role="status"
          style={{ textAlign: "center", marginTop: "16px", fontSize: "14px" }}
        >
          {batchProgress}
        </p>
      )}
    </section>

    {/* אזור כלים נוספים אוטומטי בתחתית העמוד */}
    {toolContent && (
  <div className="tool-explanatory-illustration">
    <img
      src="/images/explanatory-illustration/pdf-to-word-illustration.png"
      alt="Illustration showing a PDF document being converted into an editable Word document"
      loading="lazy"
    />
  </div>
)}
<ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
  </main>
);

}