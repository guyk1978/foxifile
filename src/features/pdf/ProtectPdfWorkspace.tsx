"use client";

import { useEffect, useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { saveBrandedPdf } from "@/lib/branding/pdf-branding";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import useLocalization from "@/features/localization/useLocalization";

type ProtectPdfItem = {
  id: string;
  file: File;
  password: string;
  confirmPassword: string;
  showPassword: boolean;
  showConfirmPassword: boolean;
  isProcessing: boolean;
  error: string;
  protectedBlob: Blob | null;
  pageCount: number | null;
};

function getPasswordStrength(password: string) {
  const checks = [
    password.length >= 8,
    /[a-z]/.test(password),
    /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;

  if (!password) return { label: "", level: "empty" };
  if (checks <= 2) return { label: "Weak", level: "weak" };
  if (checks <= 3) return { label: "Fair", level: "fair" };
  if (checks === 4) return { label: "Good", level: "good" };
  return { label: "Strong", level: "strong" };
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getFileKey(file: File) {
  return `${file.name}:${file.size}:${file.lastModified}`;
}

export default function ProtectPdfWorkspace() {
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();
  const { language } = useLocalization();
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(0);

  const [files, setFiles] = useState<ProtectPdfItem[]>([]);
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const relatedTools = getRelatedTools("protect-pdf", "pdf", 12);
  const toolContent = getToolContent(language, "protect-pdf");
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
    const accepted: ProtectPdfItem[] = [];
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
        id: `protect-pdf-${nextIdRef.current}`,
        file,
        password: "",
        confirmPassword: "",
        showPassword: false,
        showConfirmPassword: false,
        isProcessing: false,
        error: "",
        protectedBlob: null,
        pageCount: null,
      });
    }

    if (accepted.length > 0) {
      setFiles((current) => [...current, ...accepted]);
      setSelectedFileId((current) => current ?? accepted[0].id);
    }

    if (rejected.length > 0) {
      setFiles((current) =>
        current.map((item) =>
          item.id === selectedFileId
            ? { ...item, error: "Some selected files were not PDFs and were skipped." }
            : item,
        ),
      );
    }
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (event.target.files) addFiles(event.target.files);
    event.target.value = "";
  }

  function updateFile(id: string, changes: Partial<ProtectPdfItem>) {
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

  async function protectPdf(id: string) {
    const item = files.find((entry) => entry.id === id);
    if (!item || item.isProcessing || item.protectedBlob) return;

    if (item.password.length < 6) {
      updateFile(id, { error: "Please use a password with at least 6 characters." });
      return;
    }

    if (item.password !== item.confirmPassword) {
      updateFile(id, { error: "The passwords do not match." });
      return;
    }

    updateFile(id, { isProcessing: true, error: "" });

    let processingStage = "reading the source PDF";

    try {
      const inputBytes = new Uint8Array(await item.file.arrayBuffer());

      processingStage = "checking source PDF encryption";
      const { createPdfToolkit } = await import("pdfstudio");
      const toolkit = await createPdfToolkit({
        wasmUrl: "/qpdf.wasm",
      });

      const sourceRequiresPassword = await toolkit.requiresPassword(inputBytes);
      const sourceIsEncrypted = await toolkit.isEncrypted(inputBytes);

      if (sourceRequiresPassword || sourceIsEncrypted) {
        throw new Error(
          `Source PDF encryption detected (isEncrypted: ${sourceIsEncrypted}, requiresPassword: ${sourceRequiresPassword}). Please use an unprotected PDF.`,
        );
      }

      processingStage = "loading the source PDF";
      const pdfDocument = await PDFDocument.load(inputBytes);

      processingStage = "adding FoxiFile branding";
      const brandedBytes = await saveBrandedPdf(pdfDocument);

      processingStage = "checking the branded PDF";
      const brandedRequiresPassword = await toolkit.requiresPassword(brandedBytes);
      const brandedIsEncrypted = await toolkit.isEncrypted(brandedBytes);

      if (brandedRequiresPassword || brandedIsEncrypted) {
        throw new Error(
          `FoxiFile-branded PDF encryption detected (isEncrypted: ${brandedIsEncrypted}, requiresPassword: ${brandedRequiresPassword}).`,
        );
      }

      processingStage = "encrypting the PDF";
      const encryptedBytes = await toolkit.lock(brandedBytes, {
        userPassword: item.password,
        keyLength: 256,
      });

      const encrypted = await toolkit.isEncrypted(encryptedBytes);
      const info = await toolkit.getInfo(encryptedBytes, {
        password: item.password,
      });

      if (
        !encrypted ||
        !info.encryption ||
        info.encryption.bits !== 256 ||
        info.encryption.method !== "AESv3"
      ) {
        throw new Error("The encrypted PDF could not be verified.");
      }

      const outputBuffer = encryptedBytes.buffer.slice(
        encryptedBytes.byteOffset,
        encryptedBytes.byteOffset + encryptedBytes.byteLength,
      ) as ArrayBuffer;

      const outputBlob = new Blob([outputBuffer], {
        type: "application/pdf",
      });

      updateFile(id, {
        protectedBlob: outputBlob,
        pageCount: info.pageCount,
        isProcessing: false,
        error: "",
      });
    } catch (cause) {
      const message =
        cause instanceof Error
          ? cause.message
          : "The PDF could not be protected. Please try another file.";

      updateFile(id, {
        isProcessing: false,
        error: `${processingStage}: ${message}`,
      });
    }
  }

  function downloadProtectedFile(item: ProtectPdfItem) {
    if (!item.protectedBlob) return;

    const url = URL.createObjectURL(item.protectedBlob);
    const anchor = window.document.createElement("a");
    anchor.href = url;
    anchor.download = `${item.file.name.replace(/\.pdf$/i, "")}-protected.pdf`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const passwordStrength = selectedFile
    ? getPasswordStrength(selectedFile.password)
    : { label: "", level: "empty" };

  return (
    <main className="protect-pdf-workspace" style={{ width: "100%", maxWidth: "100%", boxSizing: "border-box", paddingBottom: "4rem" }}>
      <section
  className="tool-workspace remove-background-workspace"
  aria-label="Protect PDF workspace"
  style={{
    width: "100%",
    maxWidth: "100%",
    padding: "1.5rem 1rem",
    boxSizing: "border-box",
  }}
>
        {!hasFiles && header}

        {!hasFiles && (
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
    instructionText="Drag and drop your PDF files here"
    triggerLabel="Upload PDF files"
    helperText="Your files are processed locally in your browser and are not uploaded."
    wrapperClassName="protect-pdf-upload-area clean-upload-area ff-global-upload-frame"
  />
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
                  PDF files ({files.length})
                </h2>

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
                        className={`protect-pdf-file-status${item.protectedBlob ? " is-protected" : ""}`}
                      >
                        {item.protectedBlob
                          ? "Protected"
                          : item.isProcessing
                            ? "Processing..."
                            : "Ready"}
                      </span>

                      <button
                        type="button"
                        className="protect-pdf-remove"
                        onClick={() => removeFile(item.id)}
                        disabled={item.isProcessing}
                        aria-label={`Remove ${item.file.name}`}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="protect-pdf-settings-panel">
                {!selectedFile && (
                  <div className="protect-pdf-empty-selection">
                    Select a PDF file to configure its password.
                  </div>
                )}

                {selectedFile && (
                  <>
                    <h2 className="protect-pdf-panel-title">
                      Protection settings
                    </h2>

                    <p
                      className="protect-pdf-file-name"
                      title={selectedFile.file.name}
                      style={{ marginBottom: "18px" }}
                    >
                      <UploadedFileName value={selectedFile.file.name} focusable={false} />
                    </p>

                    <label
                      htmlFor={`protect-pdf-password-${selectedFile.id}`}
                      style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "7px" }}
                    >
                      Password
                    </label>

                    <div className="protect-pdf-password-field" style={{ display: "flex", gap: "8px" }}>
                      <input
                        id={`protect-pdf-password-${selectedFile.id}`}
                        type={selectedFile.showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        value={selectedFile.password}
                        onChange={(event) =>
                          updateFile(selectedFile.id, {
                            password: event.target.value,
                            error: "",
                          })
                        }
                        placeholder="Enter a password"
                        disabled={selectedFile.isProcessing || !!selectedFile.protectedBlob}
                        style={{ flex: 1, width: "100%", padding: "10px", fontSize: "14px" }}
                      />
                      <button
                        type="button"
                        className="protect-pdf-secondary-button"
                        onClick={() =>
                          updateFile(selectedFile.id, {
                            showPassword: !selectedFile.showPassword,
                          })
                        }
                        disabled={selectedFile.isProcessing || !!selectedFile.protectedBlob}
                      >
                        {selectedFile.showPassword ? "Hide" : "Show"}
                      </button>
                    </div>

                    {selectedFile.password && !selectedFile.protectedBlob && (
                      <div className="protect-pdf-strength" aria-live="polite" style={{ marginTop: "10px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "5px" }}>
                          <span>Password strength</span>
                          <strong>{passwordStrength.label}</strong>
                        </div>
                        <div
                          className="protect-pdf-strength-track"
                          aria-hidden="true"
                          style={{ width: "100%", height: "4px", background: "rgba(128,128,128,0.2)", overflow: "hidden" }}
                        >
                          <span
                            className={`protect-pdf-strength-fill ${passwordStrength.level}`}
                            style={{ display: "block", height: "100%" }}
                          />
                        </div>
                      </div>
                    )}

                    <label
                      htmlFor={`protect-pdf-confirm-${selectedFile.id}`}
                      style={{ display: "block", fontSize: "13px", fontWeight: 600, margin: "18px 0 7px" }}
                    >
                      Confirm password
                    </label>

                    <div className="protect-pdf-password-field" style={{ display: "flex", gap: "8px" }}>
                      <input
                        id={`protect-pdf-confirm-${selectedFile.id}`}
                        type={selectedFile.showConfirmPassword ? "text" : "password"}
                        autoComplete="new-password"
                        value={selectedFile.confirmPassword}
                        onChange={(event) =>
                          updateFile(selectedFile.id, {
                            confirmPassword: event.target.value,
                            error: "",
                          })
                        }
                        placeholder="Re-enter your password"
                        disabled={selectedFile.isProcessing || !!selectedFile.protectedBlob}
                        style={{ flex: 1, width: "100%", padding: "10px", fontSize: "14px" }}
                      />
                      <button
                        type="button"
                        className="protect-pdf-secondary-button"
                        onClick={() =>
                          updateFile(selectedFile.id, {
                            showConfirmPassword: !selectedFile.showConfirmPassword,
                          })
                        }
                        disabled={selectedFile.isProcessing || !!selectedFile.protectedBlob}
                      >
                        {selectedFile.showConfirmPassword ? "Hide" : "Show"}
                      </button>
                    </div>

                    <p style={{ fontSize: "12px", opacity: 0.75, margin: "14px 0" }}>
                      This PDF will use AES-256 encryption. You will need this password to open the protected file. Keep it somewhere safe.
                    </p>

                    {selectedFile.error && (
                      <p className="protect-pdf-status-message" role="alert" style={{ color: "#dc2626" }}>
                        {selectedFile.error}
                      </p>
                    )}

                    {selectedFile.protectedBlob ? (
                      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                        <p className="protect-pdf-status-message" role="status" style={{ color: "#15803d" }}>
                          Protected successfully with AES-256 encryption ({selectedFile.pageCount} pages).
                        </p>
                        <button
                          type="button"
                          className="protect-pdf-primary-button"
                          onClick={() => downloadProtectedFile(selectedFile)}
                        >
                          Download protected PDF
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="protect-pdf-primary-button"
                        style={{ width: "100%", marginTop: "12px" }}
                        onClick={() => void protectPdf(selectedFile.id)}
                        disabled={
                          selectedFile.isProcessing ||
                          selectedFile.password.length < 6 ||
                          !selectedFile.confirmPassword ||
                          selectedFile.password !== selectedFile.confirmPassword
                        }
                      >
                        {selectedFile.isProcessing ? "Protecting PDF..." : "Protect PDF"}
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
            src="/images/explanatory-illustration/protect-pdf-illustration.png"
            alt="Protect a PDF document with a password using a secure shield and padlock"
            loading="lazy"
          />
        </div>
      )}
      <ToolExplanation content={toolContent} />

  <RelatedToolsSection items={relatedTools} />

    </main>
  );
}