"use client";

import { useEffect, useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { PdfPasswordError, createPdfToolkit } from "pdfstudio";
import { saveBrandedPdf } from "@/lib/branding/pdf-branding";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";

type UnlockPdfItem = {
  id: string;
  file: File;
  password: string;
  showPassword: boolean;
  isProcessing: boolean;
  error: string;
  unlockedBlob: Blob | null;
  pageCount: number | null;
};

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getFileKey(file: File) {
  return `${file.name}:${file.size}:${file.lastModified}`;
}

export default function UnlockPdfWorkspace() {
  const { t, language } = useLocalization();
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(0);

  const [files, setFiles] = useState<UnlockPdfItem[]>([]);
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const relatedTools = getRelatedTools("unlock-pdf", "pdf", 12);
  const toolContent = getToolContent(language, "unlock-pdf");
  const selectedFile = files.find((item) => item.id === selectedFileId) ?? null;
  const hasFiles = files.length > 0;

  useEffect(() => {
    setHasFiles(hasFiles);
  }, [hasFiles, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  function addFiles(fileList: FileList | File[]) {
    const incoming = Array.from(fileList);
    const existingKeys = new Set(files.map((item) => getFileKey(item.file)));
    const accepted: UnlockPdfItem[] = [];
    const rejected: string[] = [];

    for (const file of incoming) {
      const isPdf =
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf");

      if (!isPdf) {
        rejected.push(file.name);
        continue;
      }

      const key = getFileKey(file);
      if (existingKeys.has(key)) continue;

      existingKeys.add(key);
      nextIdRef.current += 1;

      accepted.push({
        id: `unlock-pdf-${nextIdRef.current}`,
        file,
        password: "",
        showPassword: false,
        isProcessing: false,
        error: "",
        unlockedBlob: null,
        pageCount: null,
      });
    }

    if (accepted.length > 0) {
      setFiles((current) => [...current, ...accepted]);
      setSelectedFileId((current) => current ?? accepted[0].id);
    }

    setUploadError(
      rejected.length > 0
        ? "Some selected files were not PDFs and were skipped."
        : "",
    );
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (event.target.files) addFiles(event.target.files);
    event.target.value = "";
  }

  function updateFile(id: string, changes: Partial<UnlockPdfItem>) {
    setFiles((current) =>
      current.map((item) =>
        item.id === id ? { ...item, ...changes } : item,
      ),
    );
  }

  function removeFile(id: string) {
    const item = files.find((entry) => entry.id === id);
    if (!item || item.isProcessing) return;

    const remaining = files.filter((entry) => entry.id !== id);
    setFiles(remaining);

    if (selectedFileId === id) {
      setSelectedFileId(remaining[0]?.id ?? null);
    }
  }

  async function unlockPdf(id: string) {
    const item = files.find((entry) => entry.id === id);
    if (!item || item.isProcessing || item.unlockedBlob) return;

    updateFile(id, { isProcessing: true, error: "" });

    let processingStage = "reading the source PDF";

    try {
      const inputBytes = new Uint8Array(await item.file.arrayBuffer());

      processingStage = "checking source PDF encryption";
      const toolkit = await createPdfToolkit({
        wasmUrl: "/qpdf.wasm",
      });

      const sourceIsEncrypted = await toolkit.isEncrypted(inputBytes);
      const sourceRequiresPassword = await toolkit.requiresPassword(inputBytes);

      if (!sourceIsEncrypted) {
        throw new Error("This PDF is not password-protected.");
      }

      if (sourceRequiresPassword && !item.password) {
        throw new Error("Please enter the PDF password.");
      }

      processingStage = "removing PDF password protection";
      const unlockedBytes = await toolkit.unlock(inputBytes, {
        password: item.password,
      });

      processingStage = "verifying the unlocked PDF";
      const unlockedIsEncrypted = await toolkit.isEncrypted(unlockedBytes);
      const unlockedRequiresPassword = await toolkit.requiresPassword(unlockedBytes);

      if (unlockedIsEncrypted || unlockedRequiresPassword) {
        throw new Error("The PDF is still encrypted after unlocking.");
      }

      processingStage = "loading the unlocked PDF";
      const pdfDocument = await PDFDocument.load(unlockedBytes);

      processingStage = "adding FoxiFile branding";
      const brandedBytes = await saveBrandedPdf(pdfDocument);

      processingStage = "verifying the branded PDF";
      const brandedIsEncrypted = await toolkit.isEncrypted(brandedBytes);
      const brandedRequiresPassword = await toolkit.requiresPassword(brandedBytes);

      if (brandedIsEncrypted || brandedRequiresPassword) {
        throw new Error("The branded PDF is unexpectedly encrypted.");
      }

      processingStage = "reading PDF information";
      const info = await toolkit.getInfo(brandedBytes);

      const outputBuffer = brandedBytes.buffer.slice(
        brandedBytes.byteOffset,
        brandedBytes.byteOffset + brandedBytes.byteLength,
      ) as ArrayBuffer;

      const outputBlob = new Blob([outputBuffer], {
        type: "application/pdf",
      });

      updateFile(id, {
        unlockedBlob: outputBlob,
        pageCount: info.pageCount,
        isProcessing: false,
        error: "",
      });
    } catch (cause) {
      const message =
        cause instanceof PdfPasswordError
          ? "The password is incorrect. Please check it and try again."
          : cause instanceof Error
            ? cause.message
            : "The PDF could not be unlocked. Please try another file.";

      updateFile(id, {
        isProcessing: false,
        error:
          cause instanceof PdfPasswordError
            ? message
            : `${processingStage}: ${message}`,
      });
    }
  }

  function downloadUnlockedFile(item: UnlockPdfItem) {
    if (!item.unlockedBlob) return;

    const url = URL.createObjectURL(item.unlockedBlob);
    const anchor = window.document.createElement("a");
    anchor.href = url;
    anchor.download = `${item.file.name.replace(/\.pdf$/i, "")}-unlocked.pdf`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }



return (
  <main
    className="protect-pdf-workspace"
    style={{
      width: "100%",
      maxWidth: "100%",
      boxSizing: "border-box",
      paddingBottom: "4rem",
    }}
  >
    <section
      className="tool-workspace remove-background-workspace"
      aria-label={t("unlockPdf.workspaceLabel")}
      style={{
        width: "100%",
        maxWidth: "100%",
        padding: "1.5rem 1rem",
        boxSizing: "border-box",
      }}
    >
      {!hasFiles && header}

      {!hasFiles && (
        <>
          <GlobalToolUploadArea
            inputRef={inputRef}
            onChange={handleFileChange}
            onFilesDrop={addFiles}
            disabled={false}
            showTrigger
            showHelper
            emptyState
            multiple
            accept="application/pdf,.pdf"
            instructionText={t("pdfToWord.dropInstruction")}
            triggerLabel={t("pdfToWord.uploadFiles")}
            helperText={t("pdfToWord.privacyNotice")}
            wrapperClassName="protect-pdf-upload-area clean-upload-area ff-global-upload-frame"
          />

          {uploadError && (
            <p className="protect-pdf-status-message" role="alert" style={{ color: "#dc2626" }}>
              {uploadError}
            </p>
          )}
        </>
      )}

      {hasFiles && (
        <>
          <GlobalToolUploadArea
            inputRef={inputRef}
            onChange={handleFileChange}
            onFilesDrop={addFiles}
            disabled={false}
            showTrigger={false}
            showHelper={false}
            multiple
            accept="application/pdf,.pdf" wrapperClassName="ff-global-upload-frame"
          />

          <div className="protect-pdf-multifile-layout">
            <div className="protect-pdf-file-panel">
              <h2 className="protect-pdf-panel-title">
                {t("unlockPdf.pdfFilesCount", { count: files.length })}
              </h2>

              {uploadError && (
                <p className="protect-pdf-status-message" role="alert" style={{ color: "#dc2626" }}>
                  {uploadError}
                </p>
              )}

              <div className="protect-pdf-file-list">
                {files.map((item) => (
                  <div className="protect-pdf-file-item" key={item.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedFileId(item.id)}
                      aria-pressed={selectedFileId === item.id}
                      className="protect-pdf-file-info"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        minWidth: 0,
                        border: 0,
                        padding: 0,
                        background: "transparent",
                        color: "inherit",
                        textAlign: "left",
                        cursor: "pointer",
                      }}
                    >
                      <span className="protect-pdf-file-icon" aria-hidden="true">
                        PDF
                      </span>
                      <span className="protect-pdf-file-info">
                        <span className="protect-pdf-file-name" title={item.file.name}>
                          <UploadedFileName value={item.file.name} focusable={false} />
                        </span>
                        <span className="protect-pdf-file-meta">
                          {formatFileSize(item.file.size)}
                        </span>
                      </span>
                    </button>

                    <span
                      className={`protect-pdf-file-status${item.unlockedBlob ? " is-protected" : ""}`}
                    >
                      {item.unlockedBlob
                        ? t("unlockPdf.unlocked")
                        : item.isProcessing
                          ? t("unlockPdf.unlocking")
                          : t("unlockPdf.ready")}
                    </span>

                    <button
                      type="button"
                      className="protect-pdf-remove"
                      onClick={() => removeFile(item.id)}
                      disabled={item.isProcessing}
                      aria-label={t("pdfToWord.removeFile") + ` ${item.file.name}`}
                    >
                      {t("pdfToWord.removeFile")}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="protect-pdf-settings-panel">
              {!selectedFile && (
                <div className="protect-pdf-empty-selection">
                  {t("unlockPdf.selectPdf")}
                </div>
              )}

              {selectedFile && (
                <>
                  <h2 className="protect-pdf-panel-title">
                    {t("unlockPdf.unlockSettings")}
                  </h2>

                  <p
                    className="protect-pdf-file-name"
                    title={selectedFile.file.name}
                    style={{ marginBottom: "18px" }}
                  >
                    <UploadedFileName value={selectedFile.file.name} focusable={false} />
                  </p>

                  <label
                    htmlFor={`unlock-pdf-password-${selectedFile.id}`}
                    style={{
                      display: "block",
                      fontSize: "13px",
                      fontWeight: 600,
                      marginBottom: "7px",
                    }}
                  >
                    {t("pdfToWord.pdfPassword")}
                  </label>

                  <div className="protect-pdf-password-field" style={{ display: "flex", gap: "8px" }}>
                    <input
                      id={`unlock-pdf-password-${selectedFile.id}`}
                      type={selectedFile.showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      value={selectedFile.password}
                      onChange={(event) =>
                        updateFile(selectedFile.id, {
                          password: event.target.value,
                          error: "",
                        })
                      }
                      placeholder={t("unlockPdf.passwordPlaceholder")}
                      disabled={selectedFile.isProcessing || !!selectedFile.unlockedBlob}
                      style={{
                        flex: 1,
                        width: "100%",
                        padding: "10px",
                        fontSize: "14px",
                      }}
                    />
                    <button
                      type="button"
                      className="protect-pdf-secondary-button"
                      onClick={() =>
                        updateFile(selectedFile.id, {
                          showPassword: !selectedFile.showPassword,
                        })
                      }
                      disabled={selectedFile.isProcessing || !!selectedFile.unlockedBlob}
                    >
                      {selectedFile.showPassword
                        ? t("unlockPdf.hidePassword")
                        : t("unlockPdf.showPassword")}
                    </button>
                  </div>

                  <p style={{ fontSize: "12px", opacity: 0.75, margin: "14px 0" }}>
                    {t("unlockPdf.passwordHelp")}
                  </p>

                  {selectedFile.error && (
                    <p className="protect-pdf-status-message" role="alert" style={{ color: "#dc2626" }}>
                      {selectedFile.error}
                    </p>
                  )}

                  {selectedFile.unlockedBlob ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                      <p className="protect-pdf-status-message" role="status" style={{ color: "#15803d" }}>
                        {t("unlockPdf.unlockSuccess", {
                          count: selectedFile.pageCount ?? 0,
                        })}
                      </p>
                      <button
                        type="button"
                        className="protect-pdf-primary-button"
                        onClick={() => downloadUnlockedFile(selectedFile)}
                      >
                        {t("unlockPdf.downloadUnlocked")}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="protect-pdf-primary-button"
                      style={{ width: "100%", marginTop: "12px" }}
                      onClick={() => void unlockPdf(selectedFile.id)}
                      disabled={selectedFile.isProcessing}
                    >
                      {selectedFile.isProcessing
                        ? t("unlockPdf.unlocking")
                        : t("unlockPdf.unlock")}
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </>
      )}
    </section>

    {toolContent && (
        <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/unlock-pdf-illustration.png"
            alt="Unlock a PDF document by removing its password protection"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />

    <RelatedToolsSection items={relatedTools} />
  </main>
);


}