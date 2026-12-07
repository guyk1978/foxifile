
"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEventHandler } from "react";
import JSZip from "jszip";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import useLocalization from "../localization/useLocalization";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import styles from "./CsvToJsonWorkspace.module.css";

type FileStatus = "pending" | "converting" | "ready" | "error";

type BatchFile = {
  id: number;
  file: File;
  canConvert: boolean;
  status: FileStatus;
  error: string;
  outputBlob: Blob | null;
  outputUrl: string | null;
  outputFilename: string;
  csvText: string;
  jsonText: string;
};

const MAX_FILE_SIZE = 100 * 1024 * 1024;
const ACCEPTED_CSV_TYPES = ".csv,text/csv,application/vnd.ms-excel";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function sanitizeFilePart(value: string): string {
  const sanitized = value
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[.\s-]+|[.\s-]+$/g, "");

  return sanitized || "data";
}

function createJsonFilename(fileName: string): string {
  const baseName = fileName.replace(/\.csv$/i, "");
  return `${sanitizeFilePart(baseName)}.json`;
}

function getUniqueFilename(filename: string, usedNames: Set<string>): string {
  if (!usedNames.has(filename.toLowerCase())) {
    usedNames.add(filename.toLowerCase());
    return filename;
  }

  const extensionIndex = filename.lastIndexOf(".");
  const base = filename.slice(0, extensionIndex);
  const extension = filename.slice(extensionIndex);

  let suffix = 2;
  let candidate = `${base}-${suffix}${extension}`;

  while (usedNames.has(candidate.toLowerCase())) {
    suffix += 1;
    candidate = `${base}-${suffix}${extension}`;
  }

  usedNames.add(candidate.toLowerCase());
  return candidate;
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function parseCsv(text: string): string[][] {
  const source = text.replace(/^\uFEFF/, "");

  if (!source.trim()) {
    throw new Error("empty-csv");
  }

  const records: string[][] = [];
  let record: string[] = [];
  let field = "";
  let insideQuotes = false;
  let afterClosingQuote = false;

  function finishField() {
    record.push(field);
    field = "";
    afterClosingQuote = false;
  }

  function finishRecord() {
    finishField();

    if (!(record.length === 1 && record[0] === "")) {
      records.push(record);
    }

    record = [];
  }

  for (let i = 0; i < source.length; i++) {
    const character = source[i];

    if (insideQuotes) {
      if (character === '"') {
        if (source[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          insideQuotes = false;
          afterClosingQuote = true;
        }
      } else {
        field += character;
      }

      continue;
    }

    if (afterClosingQuote) {
      if (character === ",") {
        finishField();
      } else if (character === "\r" || character === "\n") {
        finishRecord();

        if (character === "\r" && source[i + 1] === "\n") {
          i++;
        }
      } else if (character === " " || character === "\t") {
        // Ignore whitespace after a closing quote.
      } else {
        throw new Error("invalid-csv");
      }

      continue;
    }

    if (character === '"') {
      if (field.length !== 0) {
        throw new Error("invalid-csv");
      }

      insideQuotes = true;
    } else if (character === ",") {
      finishField();
    } else if (character === "\r" || character === "\n") {
      finishRecord();

      if (character === "\r" && source[i + 1] === "\n") {
        i++;
      }
    } else {
      field += character;
    }
  }

  if (insideQuotes) {
    throw new Error("invalid-csv");
  }

  if (field.length > 0 || record.length > 0 || afterClosingQuote) {
    finishRecord();
  }

  if (records.length === 0) {
    throw new Error("empty-csv");
  }

  return records;
}

function createUniqueHeaders(
  rawHeaders: string[],
  columnCount: number,
): string[] {
  const used = new Set<string>();
  const headers: string[] = [];

  for (let index = 0; index < columnCount; index++) {
    const original = (rawHeaders[index] ?? "").trim();
    const base = original || `Column ${index + 1}`;

    let candidate = base;
    let suffix = 2;

    while (used.has(candidate.toLowerCase())) {
      candidate = `${base}_${suffix}`;
      suffix++;
    }

    used.add(candidate.toLowerCase());
    headers.push(candidate);
  }

  return headers;
}

function convertCsvToJson(text: string): string {
  const records = parseCsv(text);
  const rawHeaders = records[0];
  const dataRows = records.slice(1);

  const columnCount = Math.max(
    rawHeaders.length,
    ...dataRows.map((row) => row.length),
  );

  const headers = createUniqueHeaders(rawHeaders, columnCount);

  const result = dataRows.map((row) => {
    const item: Record<string, string> = {};

    headers.forEach((header, index) => {
      item[header] = row[index] ?? "";
    });

    return item;
  });

  return JSON.stringify(result, null, 2);
}

export default function CsvToJsonWorkspace() {
  const { t, direction } = useLocalization();
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();

  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(1);
  const outputUrlsRef = useRef<Set<string>>(new Set());

  const [files, setFiles] = useState<BatchFile[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isZipping, setIsZipping] = useState(false);
  const [globalError, setGlobalError] = useState("");
  const [globalMessage, setGlobalMessage] = useState("");

  const relatedTools = getRelatedTools("csv-to-json", "converters", 12) ?? [];

  const selectedFile =
    files.find((item) => item.id === selectedId) ?? files[0] ?? null;

  useEffect(() => {
    setHasFiles(files.length > 0);
  }, [files.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());

    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  useEffect(() => {
    return () => {
      outputUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      outputUrlsRef.current.clear();
    };
  }, []);

  function createOutputUrl(blob: Blob): string {
    const url = URL.createObjectURL(blob);
    outputUrlsRef.current.add(url);
    return url;
  }

  function revokeOutputUrl(url: string | null): void {
    if (!url) return;

    if (outputUrlsRef.current.has(url)) {
      URL.revokeObjectURL(url);
      outputUrlsRef.current.delete(url);
    }
  }

  function updateFile(id: number, updater: (entry: BatchFile) => BatchFile) {
    setFiles((current) =>
      current.map((entry) => (entry.id === id ? updater(entry) : entry)),
    );
  }

  async function addFiles(selectedFiles: File[]): Promise<void> {
    if (selectedFiles.length === 0 || isAdding || isProcessing || isZipping) {
      return;
    }

    setGlobalError("");
    setGlobalMessage("");
    setIsAdding(true);

    const newEntries: BatchFile[] = [];

    for (const file of selectedFiles) {
      let error = "";
      let canConvert = true;

      if (!/\.csv$/i.test(file.name) && !file.type.includes("csv")) {
        error = "Unsupported file type. Please choose a .csv file.";
        canConvert = false;
      } else if (file.size === 0) {
        error = "This file is empty.";
        canConvert = false;
      } else if (file.size > MAX_FILE_SIZE) {
        error = "The maximum supported file size is 100 MB.";
        canConvert = false;
      }

      let csvText = "";

      if (canConvert) {
        try {
          csvText = await file.text();
        } catch {
          error = "Could not read file text.";
          canConvert = false;
        }
      }

      newEntries.push({
        id: nextIdRef.current++,
        file,
        canConvert,
        status: error ? "error" : "pending",
        error,
        outputBlob: null,
        outputUrl: null,
        outputFilename: "",
        csvText,
        jsonText: "",
      });
    }

    setFiles((current) => [...current, ...newEntries]);
    setSelectedId((current) => current ?? newEntries[0]?.id ?? null);
    setIsAdding(false);
  }

  const handleFileInputChange: ChangeEventHandler<HTMLInputElement> = (
    event,
  ) => {
    const selectedFiles = Array.from(event.currentTarget.files ?? []);
    event.currentTarget.value = "";
    void addFiles(selectedFiles);
  };

  async function convertEntry(
    entry: BatchFile,
  ): Promise<{ blob: Blob; filename: string } | null> {
    if (!entry.canConvert) return null;

    revokeOutputUrl(entry.outputUrl);

    updateFile(entry.id, (current) => ({
      ...current,
      status: "converting",
      error: "",
      outputBlob: null,
      outputUrl: null,
      outputFilename: "",
      jsonText: "",
    }));

    try {
      const jsonText = convertCsvToJson(entry.csvText);

      const blob = new Blob([jsonText], {
        type: "application/json;charset=utf-8",
      });

      const filename = createJsonFilename(entry.file.name);
      const url = createOutputUrl(blob);

      updateFile(entry.id, (current) => ({
        ...current,
        status: "ready",
        error: "",
        outputBlob: blob,
        outputUrl: url,
        outputFilename: filename,
        jsonText,
      }));

      return { blob, filename };
    } catch (conversionError) {
      let errorMessage =
        "We couldn't convert this CSV file. Please check its contents and try again.";

      if (
        conversionError instanceof Error &&
        conversionError.message === "empty-csv"
      ) {
        errorMessage = "This CSV file does not contain any data.";
      } else if (
        conversionError instanceof Error &&
        conversionError.message === "invalid-csv"
      ) {
        errorMessage =
          "This CSV file contains invalid quotation marks or formatting.";
      }

      updateFile(entry.id, (current) => ({
        ...current,
        status: "error",
        error: errorMessage,
        outputBlob: null,
        outputUrl: null,
        outputFilename: "",
        jsonText: "",
      }));

      return null;
    }
  }

  async function handleConvertOne(id: number): Promise<void> {
    if (isProcessing || isAdding || isZipping) return;

    const entry = files.find((item) => item.id === id);
    if (!entry?.canConvert) return;

    setGlobalError("");
    setGlobalMessage("");
    setIsProcessing(true);

    try {
      const res = await convertEntry(entry);

      if (res) {
        downloadBlob(res.blob, res.filename);
        setGlobalMessage(
          `Successfully converted "${entry.file.name}" to JSON.`,
        );
      }
    } finally {
      setIsProcessing(false);
    }
  }

  async function handleConvertAll(): Promise<void> {
    if (isProcessing || isAdding || isZipping || files.length === 0) return;

    setGlobalError("");
    setGlobalMessage("");
    setIsProcessing(true);

    const zip = files.length > 1 ? new JSZip() : null;
    const usedNames = new Set<string>();
    let successCount = 0;

    try {
      for (const entry of files) {
        if (!entry.canConvert) continue;

        if (
          entry.status === "ready" &&
          entry.outputBlob &&
          entry.outputFilename
        ) {
          const uniqueName = getUniqueFilename(
            entry.outputFilename,
            usedNames,
          );

          if (zip) {
            zip.file(uniqueName, entry.outputBlob);
          } else {
            downloadBlob(entry.outputBlob, uniqueName);
          }

          successCount++;
          continue;
        }

        const res = await convertEntry(entry);

        if (res) {
          const uniqueName = getUniqueFilename(res.filename, usedNames);

          if (zip) {
            zip.file(uniqueName, res.blob);
          } else {
            downloadBlob(res.blob, uniqueName);
          }

          successCount++;
        }
      }

      if (zip && successCount > 0) {
        const zipBlob = await zip.generateAsync({
          type: "blob",
          compression: "DEFLATE",
          compressionOptions: { level: 6 },
        });

        downloadBlob(zipBlob, "foxifile-json-files.zip");
      }

      if (successCount > 0) {
        setGlobalMessage(
          `Successfully converted ${successCount} CSV file(s) to JSON.`,
        );
      }
    } catch {
      setGlobalError(
        "We couldn't complete batch conversion. Please try downloading files individually.",
      );
    } finally {
      setIsProcessing(false);
    }
  }

  function handleRemoveFile(id: number): void {
    if (isProcessing || isAdding || isZipping) return;

    const entry = files.find((item) => item.id === id);
    if (entry) revokeOutputUrl(entry.outputUrl);

    const remaining = files.filter((item) => item.id !== id);
    setFiles(remaining);

    if (selectedId === id) {
      setSelectedId(remaining[0]?.id ?? null);
    }
  }

  function handleClearAll(): void {
    if (isProcessing || isAdding || isZipping) return;

    files.forEach((entry) => revokeOutputUrl(entry.outputUrl));
    setFiles([]);
    setSelectedId(null);
    setGlobalError("");
    setGlobalMessage("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  async function handleDownloadAllZip(): Promise<void> {
    if (isProcessing || isAdding || isZipping) return;

    const readyEntries = files.filter(
      (entry) => entry.status === "ready" && entry.outputBlob,
    );

    if (readyEntries.length === 0) return;

    setGlobalError("");
    setIsZipping(true);

    try {
      const zip = new JSZip();
      const usedNames = new Set<string>();

      readyEntries.forEach((entry) => {
        const filename = getUniqueFilename(
          entry.outputFilename,
          usedNames,
        );

        zip.file(filename, entry.outputBlob as Blob);
      });

      const zipBlob = await zip.generateAsync({
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: { level: 6 },
      });

      downloadBlob(zipBlob, "foxifile-json-files.zip");
    } catch {
      setGlobalError(
        "We couldn't create the ZIP archive. Please download the JSON files individually.",
      );
    } finally {
      setIsZipping(false);
    }
  }

  const readyCount = files.filter(
    (entry) => entry.status === "ready",
  ).length;

  const isBusy = isAdding || isProcessing || isZipping;

  return (
    <main dir={direction} className={styles.page}>
      <section
        dir={direction}
        className={`tool-workspace remove-background-workspace csv-to-json-workspace ${styles.workspace}`}
        aria-label="CSV to JSON workspace"
      >
        {files.length === 0 && (
          <div className="tool-page-header">{header}</div>
        )}

        <GlobalToolUploadArea
          inputRef={inputRef}
          onChange={handleFileInputChange}
          onFilesDrop={(droppedFiles) =>
            void addFiles(Array.from(droppedFiles))
          }
          disabled={isBusy}
          showTrigger
          showHelper={files.length === 0}
          emptyState={files.length === 0}
          accept={ACCEPTED_CSV_TYPES}
          multiple
          triggerLabel={
            files.length > 0 ? "Add more CSV files" : "Upload CSV files"
          }
          helperText={t("upload.privacy")}
          instructionText="Drag and drop your CSV files here"
          wrapperClassName={
            files.length === 0 ? styles.uploadEmpty : styles.uploadHidden
          }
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
                x="5"
                y="13"
                width="23"
                height="37"
                rx="3.5"
                stroke="#2563EB"
                strokeWidth="2.2"
              />
              <path
                d="M10 21H23M10 28H23M10 35H23M10 42H23M16.5 21V46"
                stroke="#8CC4FF"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M30 30H38M34 26L38 30L34 34"
                stroke="#2563EB"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="41"
                y="13"
                width="18"
                height="37"
                rx="3.5"
                fill="#25354D"
                stroke="#2563EB"
                strokeWidth="2.2"
              />
              <path
                d="M49 22C46 22 46 25 46 28V29C46 31 44 32 43 32C44 32 46 33 46 35V36C46 39 46 42 49 42"
                stroke="#8CC4FF"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M51 22C54 22 54 25 54 28V29C54 31 56 32 57 32C56 32 54 33 54 35V36C54 39 54 42 51 42"
                stroke="#8CC4FF"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          }
        />

        {files.length > 0 && (
          <div className={styles.content}>
            <div className={styles.fileColumn}>
              <div
                className="flip-image-file-panel"
                style={{ width: "100%", margin: 0 }}
              >
                <div className="flip-image-section-heading">
                  <span>CSV Files</span>
                  <span>{files.length}</span>
                </div>

                <div
                  className="flip-image-file-list"
                  style={{ maxHeight: "360px", overflowY: "auto" }}
                >
                  {files.map((entry) => (
                    <div
                      className={`flip-image-file-row${
                        selectedFile?.id === entry.id ? " is-selected" : ""
                      }`}
                      key={entry.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "0.75rem",
                        padding: "0.5rem",
                      }}
                    >
                      <button
                        type="button"
                        className="flip-image-file-select"
                        onClick={() => setSelectedId(entry.id)}
                        disabled={isBusy}
                        aria-pressed={selectedFile?.id === entry.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.75rem",
                          flex: 1,
                          minWidth: 0,
                          background: "none",
                          border: "none",
                          textAlign: "left",
                          cursor: "pointer",
                          color: "inherit",
                        }}
                      >
                        <div className={styles.fileTypeIcon}>CSV</div>

                        <span
                          className="flip-image-file-details"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            minWidth: 0,
                            flex: 1,
                          }}
                        >
                          <strong
                            title={entry.file.name}
                            style={{
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                              fontSize: "13px",
                            }}
                          >
                            <UploadedFileName
                              value={entry.file.name}
                              focusable={false}
                            />
                          </strong>

                          <small style={{ fontSize: "11px", opacity: 0.7 }}>
                            {formatFileSize(entry.file.size)}
                            {entry.status === "converting" && " · Converting..."}
                            {entry.status === "ready" && " · Done"}
                            {entry.status === "error" && " · Error"}
                          </small>
                        </span>
                      </button>

                      <div className={styles.fileActions}>
                        {entry.status === "ready" &&
                        entry.outputBlob &&
                        entry.outputFilename ? (
                          <button
                            type="button"
                            className="add-text-to-image-secondary-button"
                            onClick={() =>
                              downloadBlob(
                                entry.outputBlob!,
                                entry.outputFilename,
                              )
                            }
                            style={{
                              padding: "0.3rem 0.6rem",
                              fontSize: "12px",
                              whiteSpace: "nowrap",
                            }}
                            title="Download JSON"
                          >
                            Save
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="add-text-to-image-secondary-button"
                            onClick={() => void handleConvertOne(entry.id)}
                            disabled={isBusy || !entry.canConvert}
                            style={{
                              padding: "0.3rem 0.6rem",
                              fontSize: "12px",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {entry.status === "converting" ? "..." : "Convert"}
                          </button>
                        )}

                        <button
                          type="button"
                          className="flip-image-remove-button"
                          onClick={() => handleRemoveFile(entry.id)}
                          disabled={isBusy}
                          aria-label={`Remove ${entry.file.name}`}
                          title="Remove file"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.batchActions}>
                <button
                  className="action-button pdf-action-button"
                  type="button"
                  disabled={isBusy || files.length === 0}
                  onClick={() => void handleConvertAll()}
                  style={{
                    width: "100%",
                    margin: 0,
                    padding: "0.75rem 1.5rem",
                  }}
                >
                  {isProcessing
                    ? "Converting CSV files..."
                    : files.length > 1
                      ? `Convert all files to JSON (${files.length})`
                      : "Convert to JSON"}
                </button>

                <div className={styles.secondaryActions}>
                  {readyCount > 1 && (
                    <button
                      type="button"
                      className="add-text-to-image-secondary-button"
                      onClick={() => void handleDownloadAllZip()}
                      disabled={isBusy}
                      style={{
                        flex: 1,
                        padding: "0.6rem 1rem",
                        fontSize: "13px",
                      }}
                    >
                      {isZipping
                        ? "Creating ZIP..."
                        : `Download All ZIP (${readyCount})`}
                    </button>
                  )}

                  <button
                    type="button"
                    className="add-text-to-image-secondary-button"
                    onClick={handleClearAll}
                    disabled={isBusy}
                    style={{
                      flex: 1,
                      padding: "0.6rem 1rem",
                      fontSize: "13px",
                    }}
                  >
                    Clear All
                  </button>
                </div>
              </div>
            </div>

            <div className={styles.previewColumn}>
              {selectedFile && (
                <div
                  className="flip-image-preview-panel"
                  style={{ width: "100%", margin: 0 }}
                >
                  <div className="flip-image-section-heading">
                    <span>
                      File Preview (
                      <UploadedFileName value={selectedFile.file.name} />)
                    </span>
                    <span>{formatFileSize(selectedFile.file.size)}</span>
                  </div>

                  <div className={styles.previewContent}>
                    {selectedFile.error ? (
                      <div className={styles.fileError}>
                        {selectedFile.error}
                      </div>
                    ) : (
                      <>
                        <div className={styles.previewBlock}>
                          <span className={styles.previewLabel}>
                            CSV Source Preview:
                          </span>
                          <pre className={styles.sourcePreview}>
                            {selectedFile.csvText
                              ? selectedFile.csvText.slice(0, 1000) +
                                (selectedFile.csvText.length > 1000
                                  ? "\n..."
                                  : "")
                              : "Loading..."}
                          </pre>
                        </div>

                        {selectedFile.jsonText && (
                          <div className={styles.previewBlock}>
                            <span className={styles.previewLabel}>
                              Generated JSON Output:
                            </span>
                            <pre className={styles.jsonPreview}>
                              {selectedFile.jsonText.slice(0, 1500) +
                                (selectedFile.jsonText.length > 1500
                                  ? "\n..."
                                  : "")}
                            </pre>

                            <button
                              className="watermark-image-export-button"
                              type="button"
                              onClick={() => {
                                if (
                                  selectedFile.outputBlob &&
                                  selectedFile.outputFilename
                                ) {
                                  downloadBlob(
                                    selectedFile.outputBlob,
                                    selectedFile.outputFilename,
                                  );
                                }
                              }}
                              style={{ width: "100%", marginTop: "0.5rem" }}
                            >
                              Download JSON file
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {globalError && (
          <p
            className="csv-to-json-error"
            role="alert"
            style={{ marginTop: "1rem" }}
          >
            {globalError}
          </p>
        )}

        {globalMessage && (
          <p
            className="csv-to-json-status"
            role="status"
            style={{ marginTop: "1rem" }}
          >
            {globalMessage}
          </p>
        )}
      </section>

      <section style={{ padding: "3rem 1rem 1.5rem 1rem", maxWidth: "1600px", margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
  <RelatedToolsSection
    items={relatedTools}
    headingStyle={{
      marginBottom: "1.25rem",
      textAlign: "center",
    }}
    titleStyle={{
      fontSize: "1.75rem",
      fontWeight: 700,
      color: "inherit",
      letterSpacing: "-0.01em",
    }}
  />
</section>
    </main>
  );
}
