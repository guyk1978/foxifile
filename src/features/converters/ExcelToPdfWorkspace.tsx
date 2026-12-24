"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEventHandler } from "react";
import JSZip from "jszip";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import { getRelatedTools } from "@/config/tools";
import useLocalization from "../localization/useLocalization";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import { saveBrandedPdf } from "@/lib/branding/pdf-branding";
import styles from "./ExcelToPdfWorkspace.module.css";

type Workbook = import("xlsx").WorkBook;

type Entry = {
  id: number;
  file: File;
  workbook: Workbook;
  sheetNames: string[];
  selectedSheet: string;
  previewRows: string[][];
  status: "pending" | "converting" | "ready" | "error";
  error: string;
  outputBlob: Blob | null;
  outputUrl: string | null;
  outputFilename: string;
};

const MAX_FILE_SIZE = 100 * 1024 * 1024;
const ACCEPTED =
  ".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel";

function sizeLabel(size: number): string {
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function safeName(value: string): string {
  return (
    value
      .replace(/[<>:"/\\|?*\x00-\x1f]/g, "-")
      .replace(/\s+/g, " ")
      .trim() || "spreadsheet"
  );
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]!);
}

function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function ExcelToPdfWorkspace() {
  const { t, direction, language } = useLocalization();
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();

  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(1);
  const urls = useRef(new Set<string>());

  const [files, setFiles] = useState<Entry[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [adding, setAdding] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [zipping, setZipping] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const relatedTools = getRelatedTools("excel-to-pdf", "converter", 12) ?? [];
  const toolContent = getToolContent(language, "excel-to-pdf");
  const selected =
    files.find((item) => item.id === selectedId) ?? files[0] ?? null;
  const busy = adding || processing || zipping;
  const readyCount = files.filter(
    (item) => item.status === "ready" && item.outputBlob,
  ).length;

  useEffect(() => {
    setHasFiles(files.length > 0);
  }, [files.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  useEffect(
    () => () => {
      urls.current.forEach((url) => URL.revokeObjectURL(url));
      urls.current.clear();
    },
    [],
  );

  function makeUrl(blob: Blob): string {
    const url = URL.createObjectURL(blob);
    urls.current.add(url);
    return url;
  }

  function revokeUrl(url: string | null): void {
    if (url && urls.current.has(url)) {
      URL.revokeObjectURL(url);
      urls.current.delete(url);
    }
  }

  async function previewSheet(
    workbook: Workbook,
    sheetName: string,
  ): Promise<string[][]> {
    const XLSX = await import("xlsx");
    const sheet = workbook.Sheets[sheetName];
    if (!sheet) return [];

    const rows = XLSX.utils.sheet_to_json<unknown[]>(sheet, {
      header: 1,
      defval: "",
      blankrows: false,
      raw: false,
    });

    return rows.slice(0, 25).map((row) =>
      row.slice(0, 15).map((cell) => String(cell ?? "")),
    );
  }

  async function addFiles(incoming: File[]): Promise<void> {
    if (!incoming.length || busy) return;

    setAdding(true);
    setError("");
    setMessage("");

    const additions: Entry[] = [];

    try {
      const XLSX = await import("xlsx");

      for (const file of incoming) {
        const extension = file.name.toLowerCase().split(".").pop();

        if (extension !== "xlsx" && extension !== "xls") {
          setError(t("excelToPdf.unsupportedFileType"));
          continue;
        }

        if (!file.size) {
          setError(t("excelToPdf.emptyFile"));
          continue;
        }

        if (file.size > MAX_FILE_SIZE) {
          setError(t("excelToPdf.fileTooLarge"));
          continue;
        }

        try {
          const workbook = XLSX.read(await file.arrayBuffer(), {
            type: "array",
            cellDates: true,
          });
          const sheetNames = workbook.SheetNames ?? [];

          if (!sheetNames.length) throw new Error("No worksheets");

          const previewRows = await previewSheet(workbook, sheetNames[0]);

          additions.push({
            id: nextId.current++,
            file,
            workbook,
            sheetNames,
            selectedSheet: sheetNames[0],
            previewRows,
            status: "pending",
            error: "",
            outputBlob: null,
            outputUrl: null,
            outputFilename: "",
          });
        } catch {
          setError(t("excelToPdf.readError"));
        }
      }

      if (additions.length) {
        setFiles((current) => [...current, ...additions]);
        setSelectedId((current) => current ?? additions[0].id);
      }
    } finally {
      setAdding(false);
    }
  }

  const handleInputChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    const selectedFiles = Array.from(event.target.files ?? []);
    event.target.value = "";
    void addFiles(selectedFiles);
  };

  async function changeSheet(id: number, sheetName: string): Promise<void> {
    const entry = files.find((item) => item.id === id);
    if (!entry) return;

    const previewName =
      sheetName === "__ALL__" ? entry.sheetNames[0] : sheetName;
    const previewRows = await previewSheet(entry.workbook, previewName);

    revokeUrl(entry.outputUrl);

    setFiles((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              selectedSheet: sheetName,
              previewRows,
              status: "pending",
              outputBlob: null,
              outputUrl: null,
              outputFilename: "",
              error: "",
            }
          : item,
      ),
    );
  }

  async function buildPdf(
    entry: Entry,
  ): Promise<{ blob: Blob; filename: string }> {
    const XLSX = await import("xlsx");
    const allSheets = entry.selectedSheet === "__ALL__";
    const sheetNames = allSheets
      ? entry.sheetNames
      : [entry.selectedSheet];

    const sections = sheetNames
      .map((sheetName) => {
        const sheet = entry.workbook.Sheets[sheetName];
        if (!sheet) return "";

        const rows = XLSX.utils.sheet_to_json<unknown[]>(sheet, {
          header: 1,
          defval: "",
          blankrows: false,
          raw: false,
        });

        const cells = rows.map((row) =>
          row.map((cell) => String(cell ?? "")),
        );

        const maxColumns = Math.max(
          1,
          ...cells.map((row) => row.length),
        );

        const headerCells = cells[0] ?? [];
        const bodyRows = cells.slice(1);

        const headerHtml = `<thead><tr>${Array.from(
          { length: maxColumns },
          (_, col) =>
            `<th>${escapeHtml(headerCells[col] ?? "")}</th>`,
        ).join("")}</tr></thead>`;

        const bodyHtml = bodyRows
          .map(
            (row) =>
              `<tr>${Array.from(
                { length: maxColumns },
                (_, col) =>
                  `<td>${escapeHtml(row[col] ?? "")}</td>`,
              ).join("")}</tr>`,
          )
          .join("");

        return `<section class="sheet">
          <h2>${escapeHtml(sheetName)}</h2>
          <table>${headerHtml}<tbody>${
            bodyHtml || `<tr><td colspan="${maxColumns}"></td></tr>`
          }</tbody></table>
        </section>`;
      })
      .join("");

    const rtl = direction === "rtl";

    const html = `<!doctype html>
<html lang="${escapeHtml(language)}" dir="${rtl ? "rtl" : "ltr"}">
<head>
<meta charset="utf-8">
<style>
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:#fff}
body{font-family:Arial,"Noto Sans Hebrew",sans-serif;color:#111;font-size:10px;direction:${rtl ? "rtl" : "ltr"}}
.sheet{width:100%;page-break-after:always;break-after:page}
.sheet:last-child{page-break-after:auto;break-after:auto}
h2{font-size:16px;margin:0 0 12px;padding-bottom:6px;border-bottom:1px solid #bbb;direction:${rtl ? "rtl" : "ltr"}}
table{width:100%;border-collapse:collapse;table-layout:fixed;direction:${rtl ? "rtl" : "ltr"}}
thead{display:table-header-group}
tr{page-break-inside:avoid;break-inside:avoid}
th,td{border:1px solid #cbd5e1;padding:5px 4px;text-align:${rtl ? "right" : "left"};vertical-align:top;overflow-wrap:anywhere;white-space:pre-wrap}
th{background:#eef2f7;font-weight:bold}
</style>
</head>
<body>${sections}</body>
</html>`;

    const frame = document.createElement("iframe");
    frame.style.position = "fixed";
    frame.style.left = "-10000px";
    frame.style.top = "0";
    frame.style.width = "1100px";
    frame.style.height = "800px";
    frame.style.border = "0";
    document.body.appendChild(frame);

    try {
      const frameDoc = frame.contentDocument;
      if (!frameDoc) throw new Error("Print document unavailable");

      frameDoc.open();
      frameDoc.write(html);
      frameDoc.close();

      await new Promise<void>((resolve) => {
        if (frameDoc.readyState === "complete") {
          resolve();
        } else {
          frame.onload = () => resolve();
        }
      });

      await frameDoc.fonts?.ready;

      const { default: html2pdf } = await import("html2pdf.js");

      const rawBlob = (await html2pdf()
        .set({
          margin: [10, 8, 12, 8],
          image: { type: "jpeg", quality: 0.94 },
          html2canvas: {
            scale: 1.5,
            useCORS: false,
            allowTaint: false,
            backgroundColor: "#ffffff",
            logging: false,
            windowWidth: 1100,
          },
          jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "landscape",
          },
          pagebreak: {
            mode: ["css", "legacy"],
            avoid: ["tr"],
          },
        } as never)
        .from(frameDoc.body)
        .outputPdf("blob")) as Blob;

      const { PDFDocument } = await import("pdf-lib");
      const pdf = await PDFDocument.load(await rawBlob.arrayBuffer());
      const branded = await saveBrandedPdf(pdf);

      const brandedBuffer = branded.buffer.slice(
        branded.byteOffset,
        branded.byteOffset + branded.byteLength,
      ) as ArrayBuffer;

      const blob = new Blob([brandedBuffer], {
        type: "application/pdf",
      });

      const base = safeName(
        entry.file.name.replace(/\.(xlsx|xls)$/i, ""),
      );
      const suffix = allSheets
        ? "all-sheets"
        : safeName(entry.selectedSheet);

      return {
        blob,
        filename: `${base}-${suffix}.pdf`,
      };
    } finally {
      frame.remove();
    }
  }

  async function convertOne(id: number): Promise<void> {
    const entry = files.find((item) => item.id === id);
    if (!entry || busy) return;

    setProcessing(true);
    setError("");
    setMessage("");

    setFiles((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, status: "converting", error: "" }
          : item,
      ),
    );

    try {
      const result = await buildPdf(entry);
      const outputUrl = makeUrl(result.blob);

      revokeUrl(entry.outputUrl);

      setFiles((current) =>
        current.map((item) =>
          item.id === id
            ? {
                ...item,
                status: "ready",
                outputBlob: result.blob,
                outputUrl,
                outputFilename: result.filename,
                error: "",
              }
            : item,
        ),
      );

      setSelectedId(id);
      setMessage(t("excelToPdf.previewPdf"));
    } catch {
      setFiles((current) =>
        current.map((item) =>
          item.id === id
            ? {
                ...item,
                status: "error",
                error: t("excelToPdf.conversionError"),
              }
            : item,
        ),
      );
      setError(t("excelToPdf.conversionError"));
    } finally {
      setProcessing(false);
    }
  }

  async function convertAll(): Promise<void> {
    if (busy || !files.length) return;

    setProcessing(true);
    setError("");
    setMessage("");

    const results: Entry[] = [];

    try {
      for (const entry of files) {
        try {
          const result = await buildPdf(entry);
          results.push({
            ...entry,
            status: "ready",
            outputBlob: result.blob,
            outputUrl: makeUrl(result.blob),
            outputFilename: result.filename,
            error: "",
          });
        } catch {
          results.push({
            ...entry,
            status: "error",
            error: t("excelToPdf.conversionError"),
          });
        }
      }

      setFiles((current) =>
        current.map((item) => {
          const result = results.find(
            (candidate) => candidate.id === item.id,
          );
          if (!result) return item;

          if (item.outputUrl !== result.outputUrl) {
            revokeUrl(item.outputUrl);
          }

          return result;
        }),
      );

      const failures = results.filter(
        (item) => item.status === "error",
      ).length;

      setMessage(
        failures
          ? `${results.length - failures}/${results.length}`
          : t("excelToPdf.statusDone"),
      );
    } finally {
      setProcessing(false);
    }
  }

  async function downloadZip(): Promise<void> {
    const ready = files.filter(
      (item) => item.outputBlob && item.outputFilename,
    );

    if (!ready.length || zipping) return;

    setZipping(true);

    try {
      const zip = new JSZip();
      const used = new Set<string>();

      for (const entry of ready) {
        let name = entry.outputFilename;
        let index = 2;

        while (used.has(name.toLowerCase())) {
          name = `${entry.outputFilename.replace(/\.pdf$/i, "")}-${index++}.pdf`;
        }

        used.add(name.toLowerCase());
        zip.file(name, entry.outputBlob!);
      }

      downloadBlob(
        await zip.generateAsync({ type: "blob" }),
        "foxifile-excel-pdfs.zip",
      );
    } catch {
      setError(t("excelToPdf.zipCreationError"));
    } finally {
      setZipping(false);
    }
  }

  function removeFile(id: number): void {
    const entry = files.find((item) => item.id === id);
    if (!entry) return;

    revokeUrl(entry.outputUrl);

    const next = files.filter((item) => item.id !== id);
    setFiles(next);

    if (selectedId === id) {
      setSelectedId(next[0]?.id ?? null);
    }
  }

  function clearAll(): void {
    files.forEach((entry) => revokeUrl(entry.outputUrl));
    setFiles([]);
    setSelectedId(null);
    setError("");
    setMessage("");
  }

  return (
    <main dir={direction} className={styles.page}>
      <section
        className={`tool-workspace excel-to-pdf-workspace ${styles.workspace}`}
        aria-label={t("excelToPdf.workspace")}
      >
        {files.length === 0 && (
          <div className="tool-page-header">{header}</div>
        )}

        <GlobalToolUploadArea
          inputRef={inputRef}
          onChange={handleInputChange}
          onFilesDrop={(dropped) => void addFiles(Array.from(dropped))}
          disabled={busy}
          showTrigger
          showHelper={files.length === 0}
          emptyState={files.length === 0}
          accept={ACCEPTED}
          multiple
          triggerLabel={
            files.length
              ? t("excelToPdf.addMoreFiles")
              : t("excelToPdf.uploadFiles")
          }
          helperText={t("upload.privacy")}
          instructionText="Drag and drop your Excel files here"
          wrapperClassName={files.length === 0 ? [styles.uploadEmpty, "ff-global-upload-frame"].filter(Boolean).join(" ") : styles.uploadHidden}
          icon={<div className={styles.fileIcon}>XLS</div>}
        />

        {files.length > 0 && (
          <div className={styles.content}>
            <div className={styles.fileColumn}>
              <div
                className="flip-image-file-panel"
                style={{ width: "100%", margin: 0 }}
              >
                <div className="flip-image-section-heading">
                  <span>{t("excelToPdf.spreadsheets")}</span>
                  <span>{files.length}</span>
                </div>

                <div
                  className="flip-image-file-list"
                  style={{ maxHeight: 340, overflowY: "auto" }}
                >
                  {files.map((entry) => (
                    <div
                      key={entry.id}
                      className={`flip-image-file-row${
                        selected?.id === entry.id ? " is-selected" : ""
                      }`}
                    >
                      <button
                        type="button"
                        className="flip-image-file-select"
                        onClick={() => setSelectedId(entry.id)}
                        disabled={busy}
                        aria-pressed={selected?.id === entry.id}
                      >
                        <span className={styles.fileIcon}>XLS</span>
                        <span className={styles.fileDetails}>
                          <strong>
                            <UploadedFileName
                              value={entry.file.name}
                              focusable={false}
                            />
                          </strong>
                          <small>
                            {sizeLabel(entry.file.size)} ֲ·{" "}
                            {entry.status === "ready"
                              ? t("excelToPdf.statusDone")
                              : entry.status === "converting"
                                ? t("excelToPdf.statusConverting")
                                : entry.status === "error"
                                  ? t("excelToPdf.statusError")
                                  : entry.selectedSheet === "__ALL__"
                                    ? t("excelToPdf.allWorksheets")
                                    : entry.selectedSheet}
                          </small>
                        </span>
                      </button>

                      <div className={styles.fileActions}>
                        {entry.outputBlob && (
                          <button
                            type="button"
                            className="add-text-to-image-secondary-button"
                            onClick={() =>
                              downloadBlob(
                                entry.outputBlob!,
                                entry.outputFilename,
                              )
                            }
                          >
                            {t("excelToPdf.downloadPdf")}
                          </button>
                        )}

                        <button
                          type="button"
                          className="flip-image-remove-button"
                          onClick={() => removeFile(entry.id)}
                          disabled={busy}
                          aria-label={t("excelToPdf.removeFile", {
                            name: entry.file.name,
                          })}
                          title={t("excelToPdf.removeFileTitle")}
                        >
                          ֳ—
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {selected && (
                <div className="add-text-to-image-properties">
                  <label className="add-text-to-image-field">
                    <span>{t("excelToPdf.selectWorksheet")}</span>
                    <select
                      className={styles.sheetSelect}
                      value={selected.selectedSheet}
                      disabled={busy}
                      onChange={(event) =>
                        void changeSheet(selected.id, event.target.value)
                      }
                    >
                      <option value="__ALL__">
                        {t("excelToPdf.allWorksheets")}
                      </option>
                      {selected.sheetNames.map((name) => (
                        <option key={name} value={name}>
                          {name}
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
                  disabled={busy || !files.length}
                  onClick={() => void convertAll()}
                >
                  {processing
                    ? t("excelToPdf.converting")
                    : files.length > 1
                      ? t("excelToPdf.convertAll")
                      : t("excelToPdf.convertToPdf")}
                </button>

                <div className={styles.secondaryActions}>
                  {readyCount > 1 && (
                    <button
                      type="button"
                      className="add-text-to-image-secondary-button"
                      disabled={busy}
                      onClick={() => void downloadZip()}
                    >
                      {zipping
                        ? t("excelToPdf.creatingZip")
                        : t("excelToPdf.downloadAllZip")}
                    </button>
                  )}

                  <button
                    type="button"
                    className="add-text-to-image-secondary-button"
                    disabled={busy}
                    onClick={clearAll}
                  >
                    {t("excelToPdf.clearAll")}
                  </button>
                </div>
              </div>
            </div>

            <div className={styles.previewColumn}>
              {selected && (
                <div
                  className="flip-image-preview-panel"
                  style={{ width: "100%", margin: 0 }}
                >
                  <div className="flip-image-section-heading">
                    <span>{t("excelToPdf.worksheetPreview")}</span>
                    <span>{selected.sheetNames.length}</span>
                  </div>

                  {selected.previewRows.length ? (
                    <div className={styles.tableWrapper}>
                      <table
                        dir={direction}
                        className={styles.previewTable}
                      >
                        <tbody>
                          {selected.previewRows.map((row, rowIndex) => (
                            <tr key={rowIndex}>
                              {row.map((cell, cellIndex) => (
                                <td key={cellIndex}>{cell || " "}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className={styles.emptyPreview}>
                      {t("excelToPdf.noPreviewData")}
                    </div>
                  )}

                  {selected.outputUrl && selected.outputBlob && (
                    <div className={styles.outputPanel}>
                      <strong>{selected.outputFilename}</strong>
                      <iframe
                        className={styles.pdfPreview}
                        src={selected.outputUrl}
                        title={t("excelToPdf.previewPdf")}
                      />
                      <button
                        type="button"
                        className="watermark-image-export-button"
                        onClick={() =>
                          downloadBlob(
                            selected.outputBlob!,
                            selected.outputFilename,
                          )
                        }
                      >
                        {t("excelToPdf.downloadPdf")}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {error && (
          <p className="pdf-error" role="alert">
            {error}
          </p>
        )}
        {message && (
          <p className="pdf-success" role="status">
            {message}
          </p>
        )}
      </section>

      <div className="tool-explanatory-illustration">
          <img
            src="/images/explanatory-illustration/excel-to-pdf-illustration.png"
            alt="Excel spreadsheet converted into a PDF document"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}