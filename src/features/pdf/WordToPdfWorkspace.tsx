"use client";

import { useEffect, useRef, useState } from "react";
import JSZip from "jszip";
import { Ream, WrongPasswordError } from "reamkit";
import { PDFDocument } from "pdf-lib";
import { saveBrandedPdf } from "@/lib/branding/pdf-branding";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getRelatedTools } from "@/config/tools";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import useLocalization from "@/features/localization/useLocalization";
import { getToolContent } from "@/features/localization/tool-content";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";

type ItemStatus = "pending" | "processing" | "done" | "error";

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
  losses: {
    dropped: number;
    degraded: number;
    substituted: number;
  } | null;
};

const DOCX_ACCEPT =
  ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

function getErrorMessage(cause: unknown) {
  return cause instanceof Error
    ? cause.message
    : "The Word document could not be converted.";
}

function getOutputName(filename: string) {
  return filename.replace(/\.docx$/i, "") + ".pdf";
}

function formatFileSize(bytes: number) {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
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

function uniqueZipName(filename: string, usedNames: Set<string>) {
  const dotIndex = filename.lastIndexOf(".");
  const base = dotIndex > 0 ? filename.slice(0, dotIndex) : filename;
  const extension = dotIndex > 0 ? filename.slice(dotIndex) : "";

  let candidate = filename;
  let suffix = 2;

  while (usedNames.has(candidate.toLowerCase())) {
    candidate = `${base} (${suffix})${extension}`;
    suffix += 1;
  }

  usedNames.add(candidate.toLowerCase());
  return candidate;
}

function getLossSummary(
  losses: readonly { severity: string }[],
) {
  const dropped = losses.filter((loss) => loss.severity === "dropped").length;
  const degraded = losses.filter((loss) => loss.severity === "degraded").length;
  const substituted = losses.filter(
    (loss) => loss.severity === "substituted",
  ).length;

  return {
    counts: { dropped, degraded, substituted },
    message: [
      dropped ? `${dropped} item(s) omitted` : "",
      degraded ? `${degraded} item(s) may look different` : "",
      substituted ? `${substituted} font or element substitution(s)` : "",
    ]
      .filter(Boolean)
      .join("; "),
  };
}

export default function WordToPdfWorkspace() {
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(1);
  const busyRef = useRef(false);

  const [items, setItems] = useState<WordItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [zipBusy, setZipBusy] = useState(false);
  const [batchMessage, setBatchMessage] = useState("");
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const relatedTools = getRelatedTools("word-to-pdf", "pdf", 12);
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "word-to-pdf");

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

  function addFiles(selectedFiles: File[]) {
    if (selectedFiles.length === 0) return;

    const validFiles = selectedFiles.filter((file) =>
      /\.docx$/i.test(file.name),
    );
    const rejectedCount = selectedFiles.length - validFiles.length;

    if (validFiles.length > 0) {
      const newItems: WordItem[] = validFiles.map((file) => ({
        id: nextIdRef.current++,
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
      }));

      setItems((current) => [...current, ...newItems]);
    }

    setBatchMessage(
      rejectedCount > 0
        ? `${rejectedCount} unsupported file(s) skipped. Please select .docx files.`
        : "",
    );
  }

  async function convertItem(item: WordItem) {
    updateItem(item.id, {
      status: "processing",
      progress: "Reading Word document...",
      error: "",
      message: "",
    });

    try {
      const inputBytes = new Uint8Array(await item.file.arrayBuffer());

      const document = Ream.parse(
        inputBytes,
        item.password ? { password: item.password } : undefined,
      );

      if (document.format !== "docx") {
        throw new Error("Please select a supported Word document (.docx).");
      }

      updateItem(item.id, {
        progress: "Converting to PDF...",
      });

      const result = await document.convertWithReport("pdf");

      if (!(result.bytes instanceof Uint8Array) || result.bytes.length === 0) {
        throw new Error("The conversion did not produce a valid PDF.");
      }

      updateItem(item.id, {
        progress: "Applying FoxiFile branding...",
      });

      const pdf = await PDFDocument.load(result.bytes);
      const brandedBytes = await saveBrandedPdf(pdf);

      if (!(brandedBytes instanceof Uint8Array) || brandedBytes.length === 0) {
        throw new Error("The branded PDF could not be created.");
      }

      const output = new Blob(
        [brandedBytes.buffer as ArrayBuffer],
        { type: "application/pdf" },
      );

      const lossSummary = getLossSummary(result.losses);

      updateItem(item.id, {
        status: "done",
        progress: "",
        error: "",
        message: lossSummary.message
          ? `PDF created. Please review: ${lossSummary.message}.`
          : "PDF created successfully.",
        passwordRequired: false,
        output,
        outputName: getOutputName(item.file.name),
        losses: lossSummary.counts,
      });
    } catch (cause) {
      if (cause instanceof WrongPasswordError) {
        updateItem(item.id, {
          status: "error",
          progress: "",
          passwordRequired: true,
          error: "The password is incorrect. Enter the document password and try again.",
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

  async function convertOne(id: number) {
    if (busyRef.current || zipBusy) return;

    const item = items.find((entry) => entry.id === id);
    if (!item || item.status === "done") return;
    if (item.passwordRequired && !item.password) return;

    busyRef.current = true;
    setBusy(true);

    try {
      await convertItem(item);
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }

  async function convertAll() {
    if (busyRef.current || zipBusy) return;

    const pendingItems = items.filter(
      (item) => item.status !== "done" && item.status !== "processing",
    );

    if (pendingItems.length === 0) return;

    busyRef.current = true;
    setBusy(true);
    setBatchMessage("");

    let completed = 0;
    let failed = 0;
    let skipped = 0;

    try {
      for (const item of pendingItems) {
        if (item.passwordRequired && !item.password) {
          skipped += 1;
          continue;
        }

        await convertItem(item);

        const latest = await new Promise<WordItem | undefined>((resolve) => {
          setItems((current) => {
            resolve(current.find((entry) => entry.id === item.id));
            return current;
          });
        });

        if (latest?.status === "done") {
          completed += 1;
        } else {
          failed += 1;
        }
      }

      const parts = [
        `${completed} converted`,
        failed ? `${failed} failed` : "",
        skipped ? `${skipped} skipped (password required)` : "",
      ].filter(Boolean);

      setBatchMessage(parts.join(" ֲ· "));
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }

  async function downloadAllZip() {
    if (busyRef.current || zipBusy) return;

    const completedItems = items.filter(
      (item) => item.status === "done" && item.output,
    );

    if (completedItems.length === 0) return;

    setZipBusy(true);
    setBatchMessage("");

    try {
      const zip = new JSZip();
      const usedNames = new Set<string>();

      for (const item of completedItems) {
        if (!item.output) continue;

        zip.file(
          uniqueZipName(item.outputName, usedNames),
          item.output,
        );
      }

      const blob = await zip.generateAsync({ type: "blob" });
      downloadBlob(blob, "foxifile-word-to-pdf.zip");
    } catch (cause) {
      setBatchMessage(`Could not create the ZIP file: ${getErrorMessage(cause)}`);
    } finally {
      setZipBusy(false);
    }
  }

  function removeItem(id: number) {
    if (busy || zipBusy) return;
    setItems((current) => current.filter((item) => item.id !== id));
  }

  const completedCount = items.filter(
    (item) => item.status === "done",
  ).length;
  const failedCount = items.filter(
    (item) => item.status === "error",
  ).length;
  const hasConvertibleFiles = items.some(
    (item) => item.status === "pending" || item.status === "error",
  );
  const hasZipFiles = items.some(
    (item) => item.status === "done" && item.output,
  );

  return (
  <main style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", paddingBottom: "4rem" }}>
    <section className="tool-workspace word-to-pdf-workspace" aria-label={t("wordToPdf.workspaceLabel")} style={{ width: "100%", maxWidth: "100%", padding: "1.5rem 1rem", boxSizing: "border-box" }}>
      {items.length === 0 ? (
        <div className="word-to-pdf-empty-state">
          <div className="tool-page-header">{header}</div>
          <GlobalToolUploadArea
            inputRef={inputRef}
            multiple
            accept={DOCX_ACCEPT}
            emptyState
            instructionText={t("wordToPdf.uploadInstruction")}
            triggerLabel={t("wordToPdf.uploadButton")}
            helperText={t("wordToPdf.privacyNotice")}
            wrapperClassName="word-to-pdf-upload-area clean-upload-area ff-global-upload-frame"
            onChange={(event) => {
              const selectedFiles = Array.from(event.currentTarget.files ?? []);
              event.currentTarget.value = "";
              void addFiles(selectedFiles);
            }}
            onFilesDrop={(files) => {
              void addFiles(Array.from(files));
            }}
            disabled={busy || zipBusy}
            showTrigger
          />
        </div>
      ) : (
        <div className="word-to-pdf-replace-input">
          <GlobalToolUploadArea
            inputRef={inputRef}
            multiple
            accept={DOCX_ACCEPT}
            showTrigger={false}
            showHelper={false}
            disabled={busy || zipBusy}
            onChange={(event) => {
              const selectedFiles = Array.from(event.currentTarget.files ?? []);
              event.currentTarget.value = "";
              void addFiles(selectedFiles);
            }}
            onFilesDrop={(files) => {
              void addFiles(Array.from(files));
            }} wrapperClassName="ff-global-upload-frame"
          />
        </div>
      )}

      {items.length > 0 && (
        <div className="word-to-pdf-multi-content" style={{ marginTop: "24px" }}>
          <div className="word-to-pdf-multi-toolbar" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", background: "var(--card-bg, rgba(255,255,255,0.02))", border: "1px solid var(--border-color, rgba(125,125,125,0.2))", borderRadius: "12px", padding: "16px" }}>
            <div className="word-to-pdf-multi-count" aria-live="polite" style={{ display: "flex", gap: "12px", fontSize: "14px" }}>
              <strong>{items.length}</strong> {t("wordToPdf.wordFiles")}
              <span>{completedCount} {t("wordToPdf.converted")}</span>
              {failedCount > 0 && <span>{failedCount} {t("wordToPdf.failed")}</span>}
            </div>

            <div className="word-to-pdf-multi-toolbar-actions" style={{ display: "flex", gap: "10px" }}>
              <button
                type="button"
                className="word-to-pdf-multi-secondary-button"
                onClick={() => void convertAll()}
                disabled={busy || zipBusy || !hasConvertibleFiles}
                style={{ padding: "8px 16px", background: "#ff5722", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}
              >
                {busy ? t("wordToPdf.converting") : t("wordToPdf.convertAll")}
              </button>

              <button
                type="button"
                className="word-to-pdf-multi-secondary-button"
                onClick={() => void downloadAllZip()}
                disabled={busy || zipBusy || !hasZipFiles}
                style={{ padding: "8px 16px", background: "var(--button-bg, rgba(125,125,125,0.2))", border: "none", color: "var(--text-primary, inherit)", borderRadius: "6px", cursor: "pointer", fontWeight: "600" }}
              >
                {zipBusy ? t("wordToPdf.preparingZip") : t("wordToPdf.downloadAllZip")}
              </button>
            </div>
          </div>

          {/* ׳’׳¨׳™׳“ 3 ׳₪׳¨׳™׳˜׳™׳ ׳‘׳©׳•׳¨׳” ׳¢׳‘׳•׳¨ ׳›׳¨׳˜׳™׳¡׳™ ׳”׳§׳‘׳¦׳™׳ */}
          <div
            className="word-to-pdf-multi-list"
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
                className="word-to-pdf-multi-item"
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
                  <div className="word-to-pdf-multi-item-top" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px" }}>
                    <div className="word-to-pdf-multi-item-file" style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: "0", flex: 1 }}>
                      <span className="word-to-pdf-multi-file-mark" style={{ padding: "4px 8px", background: "rgba(255, 87, 34, 0.15)", color: "#ff5722", borderRadius: "4px", fontSize: "11px", fontWeight: "bold", flexShrink: 0 }}>
                        DOCX
                      </span>

                      <div className="word-to-pdf-multi-item-details" style={{ minWidth: "0", display: "flex", flexDirection: "column" }}>
                        <span
                          className="word-to-pdf-multi-item-name"
                          title={item.file.name}
                          style={{ fontSize: "13px", fontWeight: "500", color: "var(--text-primary, inherit)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
                        >
                          <UploadedFileName value={item.file.name} focusable={false} />
                        </span>
                        <span className="word-to-pdf-multi-item-size" style={{ fontSize: "12px", opacity: 0.7 }}>
                          {formatFileSize(item.file.size)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="word-to-pdf-multi-remove-button"
                      onClick={() => removeItem(item.id)}
                      disabled={busy || zipBusy}
                      style={{ background: "transparent", border: "none", color: "#ef4444", cursor: "pointer", fontSize: "12px", padding: "2px 4px" }}
                    >
                      {t("common.delete")}
                    </button>
                  </div>

                  {item.passwordRequired && (
                    <div className="word-to-pdf-multi-password" style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                      <label htmlFor={`word-to-pdf-password-${item.id}`} style={{ fontSize: "12px", opacity: 0.8 }}>
                        {t("wordToPdf.documentPassword")}
                      </label>
                      <input
                        id={`word-to-pdf-password-${item.id}`}
                        type="password"
                        value={item.password}
                        onChange={(event) =>
                          updateItem(item.id, {
                            password: event.target.value,
                          })
                        }
                        autoComplete="off"
                        placeholder={t("wordToPdf.enterPassword")}
                        disabled={busy || zipBusy}
                        style={{ padding: "6px 8px", borderRadius: "6px", background: "var(--card-bg, transparent)", border: "1px solid var(--border-color, rgba(125,125,125,0.3))", color: "inherit", fontSize: "13px" }}
                      />
                    </div>
                  )}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "10px", borderTop: "1px solid var(--border-color, rgba(125,125,125,0.15))", paddingTop: "10px" }}>
                  <div className="word-to-pdf-multi-item-bottom" style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <div
                      className="word-to-pdf-multi-item-status"
                      aria-live="polite"
                      style={{ fontSize: "12px" }}
                    >
                      {item.status === "pending" && (
                        <span style={{ opacity: 0.7 }}>{t("wordToPdf.readyToConvert")}</span>
                      )}

                      {item.status === "processing" && (
                        <span style={{ color: "#ff5722" }}>{item.progress || t("wordToPdf.converting")}</span>
                      )}

                      {item.status === "done" && (
                        <span className="word-to-pdf-multi-item-success" style={{ color: "#10b981" }}>
                          {item.message}
                        </span>
                      )}

                      {item.status === "error" && (
                        <span className="word-to-pdf-multi-item-error" style={{ color: "#ef4444" }}>
                          {item.error}
                        </span>
                      )}
                    </div>

                    {item.status === "done" && item.output ? (
                      <button
                        type="button"
                        className="word-to-pdf-multi-convert-button"
                        onClick={() =>
                          downloadBlob(item.output!, item.outputName)
                        }
                        disabled={busy || zipBusy}
                        style={{ width: "100%", padding: "8px", background: "#ff5722", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold", fontSize: "12px" }}
                      >
                        {t("common.downloadPdf")}
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="word-to-pdf-multi-convert-button"
                        onClick={() => void convertOne(item.id)}
                        disabled={
                          busy ||
                          zipBusy ||
                          item.status === "processing" ||
                          (item.passwordRequired && !item.password)
                        }
                        style={{ width: "100%", padding: "8px", background: "#ff5722", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold", fontSize: "12px" }}
                      >
                        {item.status === "processing"
                          ? t("wordToPdf.converting")
                          : item.status === "error"
                            ? t("wordToPdf.tryAgain")
                            : t("wordToPdf.convertToPdf")}
                      </button>
                    )}
                  </div>

                  {item.losses &&
                    (item.losses.dropped > 0 ||
                      item.losses.degraded > 0 ||
                      item.losses.substituted > 0) && (
                      <div className="word-to-pdf-multi-losses" style={{ fontSize: "11px", opacity: 0.8, display: "flex", flexDirection: "column", gap: "2px" }}>
                        <strong>{t("wordToPdf.conversionNotes")}</strong>
                        {item.losses.dropped > 0 && (
                          <span>{t("wordToPdf.itemsOmitted", { count: item.losses.dropped })}</span>
                        )}
                        {item.losses.degraded > 0 && (
                          <span>
                            {t("wordToPdf.itemsMayDiffer", { count: item.losses.degraded })}
                          </span>
                        )}
                        {item.losses.substituted > 0 && (
                          <span>
                            {t("wordToPdf.substitutions", { count: item.losses.substituted })}
                          </span>
                        )}
                      </div>
                    )}
                </div>
              </article>
            ))}
          </div>

          {batchMessage && (
            <p className="word-to-pdf-multi-batch-status" role="status" style={{ textAlign: "center", marginTop: "16px", fontSize: "14px" }}>
              {batchMessage}
            </p>
          )}
        </div>
      )}
    </section>

    {/* ׳׳–׳•׳¨ ׳›׳׳™׳ ׳ ׳•׳¡׳₪׳™׳ ׳׳•׳˜׳•׳׳˜׳™ ׳‘׳×׳—׳×׳™׳× ׳”׳¢׳׳•׳“ */}

    {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/word-to-pdf-illustration.png"
            alt="Convert a Word document into a PDF file"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />

    <RelatedToolsSection items={relatedTools} />
  </main>
);
}