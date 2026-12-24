
"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEventHandler } from "react";
import JSZip from "jszip";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import useLocalization from "../localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import styles from "./ExcelToCsvWorkspace.module.css";

type Workbook = import("xlsx").WorkBook;
type FileStatus = "pending" | "converting" | "ready" | "error";

type BatchFile = {
  id: number;
  file: File;
  workbook: Workbook | null;
  sheetNames: string[];
  selectedSheet: string;
  previewRows: string[][];
  status: FileStatus;
  error: string;
  isLoading: boolean;
  outputBlob: Blob | null;
  outputUrl: string | null;
  outputFilename: string;
  csvText: string;
};

const MAX_FILE_SIZE = 100 * 1024 * 1024;

const ACCEPTED_EXCEL_TYPES =
  ".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function sanitizeFilePart(value: string, fallback: string): string {
  const sanitized = value
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[.\s-]+|[.\s-]+$/g, "");

  return sanitized || fallback;
}

function createCsvFilename(fileName: string, sheetName: string): string {
  const baseName = fileName.replace(/\.(xlsx|xls)$/i, "");
  const safeBaseName = sanitizeFilePart(baseName, "spreadsheet");
  const safeSheetName = sanitizeFilePart(sheetName, "sheet");

  return `${safeBaseName}-${safeSheetName}.csv`;
}

function getUniqueFilename(filename: string, usedNames: Set<string>): string {
  if (!usedNames.has(filename.toLowerCase())) {
    usedNames.add(filename.toLowerCase());
    return filename;
  }

  const extensionIndex = filename.lastIndexOf(".");
  const base =
    extensionIndex > -1 ? filename.slice(0, extensionIndex) : filename;
  const extension =
    extensionIndex > -1 ? filename.slice(extensionIndex) : "";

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

export default function ExcelToCsvWorkspace() {
  const { t, direction, language } = useLocalization();
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(1);
  const outputUrlsRef = useRef<Set<string>>(new Set());

  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();

  const [files, setFiles] = useState<BatchFile[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isZipping, setIsZipping] = useState(false);
  const [globalError, setGlobalError] = useState("");
  const [globalMessage, setGlobalMessage] = useState("");

  const relatedTools =
    getRelatedTools("excel-to-csv", "converters", 12) ?? [];
  const toolContent = getToolContent(language, "excel-to-csv");

  const selectedFile =
    files.find((item) => item.id === selectedId) ?? files[0] ?? null;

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

  function updateFile(
    id: number,
    updater: (entry: BatchFile) => BatchFile
  ) {
    setFiles((current) =>
      current.map((entry) => (entry.id === id ? updater(entry) : entry))
    );
  }

  async function extractPreviewRows(
    workbook: Workbook,
    sheetName: string
  ): Promise<string[][]> {
    const worksheet = workbook.Sheets[sheetName];
    if (!worksheet) return [];

    const XLSX = await import("xlsx");
    const rows = XLSX.utils.sheet_to_json<unknown[]>(worksheet, {
      header: 1,
      defval: "",
      blankrows: false,
    });

    return rows.slice(0, 25).map((row) =>
      Array.isArray(row)
        ? row.slice(0, 15).map((cell) => String(cell ?? ""))
        : []
    );
  }

  async function addFiles(selectedFiles: File[]): Promise<void> {
    if (
      selectedFiles.length === 0 ||
      isAdding ||
      isProcessing ||
      isZipping
    ) {
      return;
    }

    setGlobalError("");
    setGlobalMessage("");
    setIsAdding(true);

    const newEntries: BatchFile[] = selectedFiles.map((file) => {
      const id = nextIdRef.current++;
      let error = "";

      if (!/\.(xlsx|xls)$/i.test(file.name)) {
        error = t("excelToCsv.unsupportedFileType");
      } else if (file.size === 0) {
        error = t("excelToCsv.emptyFile");
      } else if (file.size > MAX_FILE_SIZE) {
        error = t("excelToCsv.maxFileSize");
      }

      return {
        id,
        file,
        workbook: null,
        sheetNames: [],
        selectedSheet: "",
        previewRows: [],
        status: error ? "error" : "pending",
        error,
        isLoading: false,
        outputBlob: null,
        outputUrl: null,
        outputFilename: "",
        csvText: "",
      };
    });

    setFiles((current) => [...current, ...newEntries]);
    setSelectedId((current) => current ?? newEntries[0]?.id ?? null);

    try {
      for (const entry of newEntries) {
        if (entry.error) continue;

        updateFile(entry.id, (current) => ({
          ...current,
          isLoading: true,
        }));

        try {
          const XLSX = await import("xlsx");
          const arrayBuffer = await entry.file.arrayBuffer();
          const workbook = XLSX.read(arrayBuffer, { type: "array" });

          if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
            throw new Error("no-worksheets");
          }

          const firstSheet = workbook.SheetNames[0];
          const previewRows = await extractPreviewRows(
            workbook,
            firstSheet
          );

          updateFile(entry.id, (current) => ({
            ...current,
            workbook,
            sheetNames: workbook.SheetNames,
            selectedSheet: firstSheet,
            previewRows,
            status: "pending",
            error: "",
            isLoading: false,
          }));
        } catch {
          updateFile(entry.id, (current) => ({
            ...current,
            workbook: null,
            sheetNames: [],
            selectedSheet: "",
            previewRows: [],
            status: "error",
            error: t("excelToCsv.readSpreadsheetError"),
            isLoading: false,
          }));
        }
      }
    } finally {
      setIsAdding(false);
    }
  }

  const handleFileInputChange: ChangeEventHandler<HTMLInputElement> = (
    event
  ) => {
    const selectedFiles = Array.from(event.currentTarget.files ?? []);
    event.currentTarget.value = "";
    void addFiles(selectedFiles);
  };

  async function handleSheetChange(
    id: number,
    selectedSheet: string
  ): Promise<void> {
    if (isProcessing || isAdding || isZipping) return;

    const entry = files.find((item) => item.id === id);
    if (!entry) return;

    revokeOutputUrl(entry.outputUrl);

    const previewRows = entry.workbook
      ? await extractPreviewRows(entry.workbook, selectedSheet)
      : [];

    setFiles((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              selectedSheet,
              previewRows,
              status: "pending",
              error: "",
              outputBlob: null,
              outputUrl: null,
              outputFilename: "",
              csvText: "",
            }
          : item
      )
    );
  }

  async function convertEntry(
    entry: BatchFile
  ): Promise<{ blob: Blob; filename: string } | null> {
    if (!entry.workbook || !entry.selectedSheet || entry.isLoading) {
      return null;
    }

    revokeOutputUrl(entry.outputUrl);

    updateFile(entry.id, (current) => ({
      ...current,
      status: "converting",
      error: "",
      outputBlob: null,
      outputUrl: null,
      outputFilename: "",
      csvText: "",
    }));

    try {
      const worksheet = entry.workbook.Sheets[entry.selectedSheet];

      if (!worksheet) {
        throw new Error("missing-worksheet");
      }

      const XLSX = await import("xlsx");
      const csv = XLSX.utils.sheet_to_csv(worksheet, { FS: "," });

      if (!csv.trim()) {
        throw new Error("empty-worksheet");
      }

      const blob = new Blob(["\uFEFF", csv], {
        type: "text/csv;charset=utf-8;",
      });

      const filename = createCsvFilename(
        entry.file.name,
        entry.selectedSheet
      );
      const url = createOutputUrl(blob);

      updateFile(entry.id, (current) => ({
        ...current,
        status: "ready",
        error: "",
        outputBlob: blob,
        outputUrl: url,
        outputFilename: filename,
        csvText: csv,
      }));

      return { blob, filename };
    } catch (conversionError) {
      const errorMessage =
        conversionError instanceof Error &&
        conversionError.message === "empty-worksheet"
          ? t("excelToCsv.emptyWorksheet")
          : t("excelToCsv.convertWorksheetError");

      updateFile(entry.id, (current) => ({
        ...current,
        status: "error",
        error: errorMessage,
        outputBlob: null,
        outputUrl: null,
        outputFilename: "",
        csvText: "",
      }));

      return null;
    }
  }

  async function handleConvertOne(id: number): Promise<void> {
    if (isProcessing || isAdding || isZipping) return;

    const entry = files.find((item) => item.id === id);
    if (!entry?.workbook || !entry.selectedSheet) return;

    setGlobalError("");
    setGlobalMessage("");
    setIsProcessing(true);

    try {
      const res = await convertEntry(entry);

      if (res) {
        downloadBlob(res.blob, res.filename);
        setGlobalMessage(
          t("excelToCsv.successSingle", {
            name: entry.file.name,
            sheet: entry.selectedSheet,
          })
        );
      }
    } finally {
      setIsProcessing(false);
    }
  }

  async function handleConvertAll(): Promise<void> {
    if (isProcessing || isAdding || isZipping || files.length === 0) {
      return;
    }

    setGlobalError("");
    setGlobalMessage("");
    setIsProcessing(true);

    const zip = files.length > 1 ? new JSZip() : null;
    const usedNames = new Set<string>();
    let successCount = 0;

    try {
      for (const entry of files) {
        if (!entry.workbook || !entry.selectedSheet || entry.isLoading) {
          continue;
        }

        if (
          entry.status === "ready" &&
          entry.outputBlob &&
          entry.outputFilename
        ) {
          const uniqueName = getUniqueFilename(
            entry.outputFilename,
            usedNames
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

        downloadBlob(zipBlob, "foxifile-csv-files.zip");
      }

      if (successCount > 0) {
        setGlobalMessage(
          t("excelToCsv.successBatch", { count: successCount })
        );
      }
    } catch {
      setGlobalError(t("excelToCsv.batchConversionError"));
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
      (entry) => entry.status === "ready" && entry.outputBlob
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
          usedNames
        );

        zip.file(filename, entry.outputBlob as Blob);
      });

      const zipBlob = await zip.generateAsync({
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: { level: 6 },
      });

      downloadBlob(zipBlob, "foxifile-csv-files.zip");
    } catch {
      setGlobalError(t("excelToCsv.zipCreationError"));
    } finally {
      setIsZipping(false);
    }
  }

  const readyCount = files.filter(
    (entry) => entry.status === "ready"
  ).length;

  const isBusy = isAdding || isProcessing || isZipping;

  return (
    <main dir={direction} className={styles.page}>
      <section
        dir={direction}
        className={`tool-workspace remove-background-workspace excel-to-csv-workspace ${styles.workspace}`}
        aria-label={t("excelToCsv.workspace")}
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
          accept={ACCEPTED_EXCEL_TYPES}
          multiple
          triggerLabel={
            files.length > 0
              ? t("excelToCsv.addMoreFiles")
              : t("excelToCsv.uploadFiles")
          }
          helperText={t("upload.privacy")}
          instructionText="Drag and drop your Excel files here"
          wrapperClassName={files.length === 0 ? [styles.uploadEmpty, "ff-global-upload-frame"].filter(Boolean).join(" ") : styles.uploadHidden}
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
                y="12"
                width="25"
                height="38"
                rx="3.5"
                stroke="#2563EB"
                strokeWidth="2.2"
              />
              <rect
                x="10"
                y="18"
                width="15"
                height="7"
                rx="1"
                fill="#DBEAFE"
                stroke="#2563EB"
                strokeWidth="1"
              />
              <path
                d="M10 29H25M10 35H25M10 41H25M15 29V46M20 29V46"
                stroke="#64748B"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <path
                d="M32 30H40M36 26L40 30L36 34"
                stroke="#2563EB"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="42"
                y="12"
                width="17"
                height="38"
                rx="3.5"
                fill="#EFF6FF"
                stroke="#2563EB"
                strokeWidth="2.2"
              />
              <path
                d="M46 21H55M46 27H55M46 33H55M46 39H55"
                stroke="#64748B"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <circle cx="48" cy="45" r="1.2" fill="#2563EB" />
              <circle cx="52" cy="45" r="1.2" fill="#2563EB" />
              <circle cx="56" cy="45" r="1.2" fill="#2563EB" />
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
                  <span>{t("excelToCsv.spreadsheets")}</span>
                  <span>{files.length}</span>
                </div>

                <div
                  className="flip-image-file-list"
                  style={{ maxHeight: "340px", overflowY: "auto" }}
                >
                  {files.map((entry) => (
                    <div
                      className={`flip-image-file-row${selectedFile?.id === entry.id ? " is-selected" : ""}`}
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
                          textAlign: direction === "rtl" ? "right" : "left",
                          cursor: "pointer",
                          color: "inherit",
                        }}
                      >
                        <div className={styles.fileIcon}>XLS</div>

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

                          <small
                            style={{ fontSize: "11px", opacity: 0.7 }}
                          >
                            {formatFileSize(entry.file.size)}
                            {entry.selectedSheet &&
                              ` ֲ· ${entry.selectedSheet}`}
                            {entry.status === "converting" &&
                              ` ֲ· ${t("excelToCsv.statusConverting")}`}
                            {entry.status === "ready" &&
                              ` ֲ· ${t("excelToCsv.statusDone")}`}
                            {entry.status === "error" &&
                              ` ֲ· ${t("excelToCsv.statusError")}`}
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
                                entry.outputFilename
                              )
                            }
                            style={{
                              padding: "0.3rem 0.6rem",
                              fontSize: "12px",
                              whiteSpace: "nowrap",
                            }}
                            title={t("excelToCsv.downloadCsv")}
                          >
                            {t("excelToCsv.save")}
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="add-text-to-image-secondary-button"
                            onClick={() =>
                              void handleConvertOne(entry.id)
                            }
                            disabled={
                              isBusy ||
                              entry.isLoading ||
                              !entry.workbook
                            }
                            style={{
                              padding: "0.3rem 0.6rem",
                              fontSize: "12px",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {entry.status === "converting"
                              ? "..."
                              : t("excelToCsv.convert")}
                          </button>
                        )}

                        <button
                          type="button"
                          className="flip-image-remove-button"
                          onClick={() => handleRemoveFile(entry.id)}
                          disabled={isBusy}
                          aria-label={t("excelToCsv.removeFile", {
                            name: entry.file.name,
                          })}
                          title={t("excelToCsv.removeFileTitle")}
                        >
                          ֳ—
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {selectedFile && selectedFile.sheetNames.length > 0 && (
                <div
                  className="add-text-to-image-properties"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.75rem",
                    width: "100%",
                  }}
                >
                  <h2
                    style={{
                      fontSize: "15px",
                      fontWeight: "600",
                      margin: 0,
                    }}
                  >
                    {t("excelToCsv.worksheetSettings", {
                      name: selectedFile.file.name,
                    })}
                  </h2>

                  <label
                    className="add-text-to-image-field"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.35rem",
                    }}
                  >
                    <span style={{ fontSize: "13px", opacity: 0.8 }}>
                      {t("excelToCsv.selectWorksheet")}
                    </span>

                    <select
                      value={selectedFile.selectedSheet}
                      onChange={(event) =>
                        void handleSheetChange(
                          selectedFile.id,
                          event.target.value
                        )
                      }
                      disabled={isBusy}
                      className={styles.sheetSelect}
                    >
                      {selectedFile.sheetNames.map((sheetName) => (
                        <option key={sheetName} value={sheetName}>
                          {sheetName}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              )}

              <div className={styles.groupActions}>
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
                    ? t("excelToCsv.convertingSpreadsheets")
                    : files.length > 1
                      ? t("excelToCsv.convertAll", {
                          count: files.length,
                        })
                      : t("excelToCsv.convertToCsv")}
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
                        ? t("excelToCsv.creatingZip")
                        : t("excelToCsv.downloadAllZip", {
                            count: readyCount,
                          })}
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
                    {t("excelToCsv.clearAll")}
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
                      {t("excelToCsv.worksheetPreview", {
                        sheet:
                          selectedFile.selectedSheet ||
                          t("excelToCsv.loading"),
                      })}
                    </span>
                    <span>{formatFileSize(selectedFile.file.size)}</span>
                  </div>

                  {selectedFile.isLoading ? (
                    <div className={styles.emptyPreview}>
                      {t("excelToCsv.readingSpreadsheet")}
                    </div>
                  ) : selectedFile.error ? (
                    <div className={styles.fileError}>
                      {selectedFile.error}
                    </div>
                  ) : selectedFile.previewRows.length > 0 ? (
                    <div className={styles.tableWrapper}>
                      <table
                        dir={direction}
                        className={styles.previewTable}
                        style={{
                          textAlign:
                            direction === "rtl" ? "right" : "left",
                        }}
                      >
                        <tbody>
                          {selectedFile.previewRows.map(
                            (row, rowIndex) => (
                              <tr
                                key={rowIndex}
                                className={
                                  rowIndex === 0
                                    ? styles.previewHeaderRow
                                    : undefined
                                }
                              >
                                {row.map((cell, cellIndex) => (
                                  <td
                                    key={cellIndex}
                                    className={styles.previewCell}
                                    title={cell}
                                  >
                                    {cell || " "}
                                  </td>
                                ))}
                              </tr>
                            )
                          )}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className={styles.emptyPreview}>
                      {t("excelToCsv.noPreviewData")}
                    </div>
                  )}

                  {selectedFile.status === "ready" &&
                    selectedFile.outputBlob &&
                    selectedFile.outputFilename && (
                      <div className={styles.outputPanel}>
                        <div className={styles.outputHeader}>
                          <span className={styles.outputTitle}>
                            {t("excelToCsv.generatedCsvOutput")}
                          </span>
                          <span className={styles.outputFilename}>
                            {selectedFile.outputFilename}
                          </span>
                        </div>

                        <button
                          className="watermark-image-export-button"
                          type="button"
                          onClick={() =>
                            downloadBlob(
                              selectedFile.outputBlob!,
                              selectedFile.outputFilename
                            )
                          }
                          style={{ width: "100%", margin: 0 }}
                        >
                          {t("excelToCsv.downloadCsvFile")}
                        </button>
                      </div>
                    )}
                </div>
              )}
            </div>
          </div>
        )}

        {globalError && (
          <p
            className="pdf-error"
            role="alert"
            style={{ marginTop: "1rem" }}
          >
            {globalError}
          </p>
        )}

        {globalMessage && (
          <p
            className="pdf-success"
            role="status"
            style={{ marginTop: "1rem" }}
          >
            {globalMessage}
          </p>
        )}
      </section>

      <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/excel-to-csv-illustration.png"
            alt="Excel spreadsheet converted into a CSV text document"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}
