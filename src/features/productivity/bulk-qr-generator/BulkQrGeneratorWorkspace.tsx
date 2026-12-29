"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import styles from "./BulkQrGeneratorWorkspace.module.css";
import {
  buildBulkQrItems,
  downloadBulkQrBlob,
  generateBulkQrPreview,
  generateBulkQrZip,
  getBulkQrColumnOptions,
  readBulkQrWorkbook,
  type BulkQrItem,
  type BulkQrWorkbook,
} from "./bulkQrGenerator";
import type { QrExportOptions } from "../qr-code-generator/exportQrCode";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import useLocalization from "../../localization/useLocalization";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";

type InputMode = "paste" | "file";

const PREVIEW_LIMIT = 48;
const ACCEPTED_TYPES =
  ".csv,.xlsx,.xls,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel";

const DEFAULT_OPTIONS: QrExportOptions = {
  width: 512,
  margin: 4,
  errorCorrectionLevel: "M",
  foreground: "#000000",
  background: "#FFFFFF",
};

export default function BulkQrGeneratorWorkspace() {
  const { t, direction, language } = useLocalization();
  const { setHasFiles } = useToolFileState();
  const inputRef = useRef<HTMLInputElement>(null);

  const [mode, setMode] = useState<InputMode>("paste");
  const [textInput, setTextInput] = useState("");
  const [workbook, setWorkbook] = useState<BulkQrWorkbook | null>(null);
  const [selectedSheet, setSelectedSheet] = useState("");
  const [fileName, setFileName] = useState("");
  const [contentColumn, setContentColumn] = useState(0);
  const [labelColumn, setLabelColumn] = useState<number | null>(null);

  const [options, setOptions] = useState<QrExportOptions>(DEFAULT_OPTIONS);
  const [previews, setPreviews] = useState<Record<number, string>>({});
  const [previewErrors, setPreviewErrors] = useState<Record<number, boolean>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCreatingZip, setIsCreatingZip] = useState(false);
  const [progress, setProgress] = useState({ completed: 0, total: 0 });
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const toolContent = getToolContent(language, "bulk-qr-generator");
  const relatedTools =
    getRelatedTools("bulk-qr-generator", "productivity", 12) ?? [];

  const currentRows = useMemo(() => {
    if (mode === "paste") {
      const lines = textInput
        .replace(/^\uFEFF/, "")
        .split(/\r\n|\n|\r/)
        .filter((line) => line.trim().length > 0);

      return lines.length > 0
        ? [["Content"], ...lines.map((line) => [line])]
        : [];
    }

    if (!workbook || !selectedSheet) {
      return [];
    }

    return workbook.rowsBySheet[selectedSheet] ?? [];
  }, [mode, textInput, workbook, selectedSheet]);

  const columnOptions = useMemo(
    () => getBulkQrColumnOptions(currentRows),
    [currentRows]
  );

  const buildResult = useMemo(() => {
    if (currentRows.length < 2) {
      return { items: [] as BulkQrItem[], skippedRows: 0 };
    }

    return buildBulkQrItems(
      currentRows,
      contentColumn,
      mode === "paste" ? null : labelColumn
    );
  }, [currentRows, contentColumn, labelColumn, mode]);

  const filteredItems = useMemo(() => {
    const normalized = search.trim().toLocaleLowerCase();

    if (!normalized) {
      return buildResult.items;
    }

    return buildResult.items.filter((item) =>
      `${item.label} ${item.content}`
        .toLocaleLowerCase()
        .includes(normalized)
    );
  }, [buildResult.items, search]);

  useEffect(() => {
    setHasFiles(Boolean(fileName));
  }, [fileName, setHasFiles]);

  useEffect(() => {
    setPreviews({});
    setPreviewErrors({});
    setSuccess("");
  }, [currentRows, contentColumn, labelColumn, options]);

  async function loadFile(file: File) {
    setError("");
    setSuccess("");
    setPreviews({});
    setPreviewErrors({});

    const extension = file.name.split(".").pop()?.toLowerCase();

    if (!extension || !["csv", "xlsx", "xls"].includes(extension)) {
      setError(t("bulkQr.error.unsupportedFile"));
      return;
    }

    try {
      const parsed = await readBulkQrWorkbook(file);

      if (parsed.sheetNames.length === 0) {
        setError(t("bulkQr.error.emptyFile"));
        return;
      }

      const firstSheet = parsed.sheetNames[0];
      const rows = parsed.rowsBySheet[firstSheet] ?? [];

      if (rows.length < 2) {
        setError(t("bulkQr.error.noDataRows"));
        return;
      }

      setWorkbook(parsed);
      setSelectedSheet(firstSheet);
      setFileName(file.name);
      setContentColumn(0);
      setLabelColumn(null);
      setMode("file");
    } catch {
      setError(t("bulkQr.error.readFile"));
    }
  }

  function handleFileInputChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (file) {
      void loadFile(file);
    }

    event.target.value = "";
  }

  function clearFile() {
    setWorkbook(null);
    setSelectedSheet("");
    setFileName("");
    setContentColumn(0);
    setLabelColumn(null);
    setPreviews({});
    setPreviewErrors({});
    setError("");
    setSuccess("");
  }

  function changeMode(nextMode: InputMode) {
    setMode(nextMode);
    setError("");
    setSuccess("");
    setPreviews({});
    setPreviewErrors({});

    if (nextMode === "paste") {
      clearFile();
    }
  }

  async function generatePreviews() {
    if (buildResult.items.length === 0) {
      setError(t("bulkQr.error.noValidRows"));
      return;
    }

    setError("");
    setSuccess("");
    setIsGenerating(true);
    setPreviews({});
    setPreviewErrors({});

    const nextPreviews: Record<number, string> = {};
    const nextErrors: Record<number, boolean> = {};
    const items = buildResult.items.slice(0, PREVIEW_LIMIT);

    for (const item of items) {
      try {
        nextPreviews[item.id] = await generateBulkQrPreview(item, options);
      } catch {
        nextErrors[item.id] = true;
      }
    }

    setPreviews(nextPreviews);
    setPreviewErrors(nextErrors);
    setIsGenerating(false);

    setSuccess(
      t("bulkQr.previewCreated").replace(
        "{count}",
        String(buildResult.items.length)
      )
    );
  }

  async function downloadOne(item: BulkQrItem) {
    try {
      const dataUrl = await generateBulkQrPreview(item, options);
      const response = await fetch(dataUrl);
      const blob = await response.blob();
      downloadBulkQrBlob(blob, item.fileName);
    } catch {
      setError(t("bulkQr.error.singleDownload"));
    }
  }

  async function downloadZip() {
    if (buildResult.items.length === 0 || isCreatingZip) {
      return;
    }

    setError("");
    setSuccess("");
    setIsCreatingZip(true);
    setProgress({ completed: 0, total: buildResult.items.length });

    try {
      const blob = await generateBulkQrZip(
        buildResult.items,
        options,
        (nextProgress) => setProgress(nextProgress)
      );

      downloadBulkQrBlob(blob, "foxifile-bulk-qr-codes.zip");
      setSuccess(t("bulkQr.zipCreated"));
    } catch {
      setError(t("bulkQr.error.zip"));
    } finally {
      setIsCreatingZip(false);
    }
  }

  function printSheet() {
    if (buildResult.items.length === 0) {
      return;
    }

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      setError(t("bulkQr.error.print"));
      return;
    }

    const cards = buildResult.items
      .map((item) => {
        const image = previews[item.id];

        return `
          <article class="qr-card">
            ${
              image
                ? `<img src="${image}" alt="" />`
                : `<div class="qr-placeholder">${escapeHtml(item.content)}</div>`
            }
            <div class="qr-label">${escapeHtml(item.label)}</div>
          </article>
        `;
      })
      .join("");

    printWindow.document.write(`
      <!doctype html>
      <html lang="${language}" dir="${direction}">
      <head>
        <meta charset="utf-8" />
        <title>${escapeHtml(t("bulkQr.printTitle"))}</title>
        <style>
          * { box-sizing: border-box; }
          body { margin: 16px; font-family: Arial, sans-serif; color: #111; }
          h1 { font-size: 18px; margin: 0 0 16px; }
          .qr-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
          .qr-card { border: 1px solid #ddd; padding: 10px; text-align: center; break-inside: avoid; }
          .qr-card img { display: block; width: 100%; max-width: 180px; margin: 0 auto 8px; }
          .qr-label { font-size: 12px; overflow-wrap: anywhere; }
          .qr-placeholder { min-height: 150px; display: grid; place-items: center; overflow-wrap: anywhere; }
          @media print { body { margin: 8mm; } }
        </style>
      </head>
      <body>
        <h1>${escapeHtml(t("bulkQr.printTitle"))}</h1>
        <div class="qr-grid">${cards}</div>
        <script>
          window.onload = () => {
            window.print();
          };
        </script>
      </body>
      </html>
    `);

    printWindow.document.close();
  }

  function escapeHtml(value: string): string {
    return value.replace(/[&<>"']/g, (character) => {
      const entities: Record<string, string> = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };

      return entities[character];
    });
  }

  function updateOption<K extends keyof QrExportOptions>(
    key: K,
    value: QrExportOptions[K]
  ) {
    setOptions((current) => ({ ...current, [key]: value }));
  }

  const progressPercent =
    progress.total > 0
      ? Math.round((progress.completed / progress.total) * 100)
      : 0;

  return (
    <div className={styles.page} dir={direction}>
      <section className={styles.workspace} aria-label={t("bulkQr.workspaceAriaLabel")}>
        <div className={styles.sectionHeader}>
          <h2>{t("bulkQr.inputTitle")}</h2>
          <p>{t("bulkQr.inputDescription")}</p>
        </div>

        <div className={styles.modeTabs} role="tablist">
          <button
            type="button"
            className={mode === "paste" ? styles.activeTab : styles.tab}
            onClick={() => changeMode("paste")}
            role="tab"
            aria-selected={mode === "paste"}
          >
            {t("bulkQr.pasteTab")}
          </button>
          <button
            type="button"
            className={mode === "file" ? styles.activeTab : styles.tab}
            onClick={() => changeMode("file")}
            role="tab"
            aria-selected={mode === "file"}
          >
            {t("bulkQr.fileTab")}
          </button>
        </div>

        {mode === "paste" ? (
          <div className={styles.panel}>
            <label className={styles.fieldLabel} htmlFor="bulk-qr-input">
              {t("bulkQr.pasteLabel")}
            </label>
            <textarea
              id="bulk-qr-input"
              className={styles.textarea}
              value={textInput}
              onChange={(event) => setTextInput(event.target.value)}
              placeholder={t("bulkQr.pastePlaceholder")}
              rows={8}
              spellCheck={false}
            />
            <p className={styles.hint}>{t("bulkQr.pasteHint")}</p>
          </div>
        ) : (
          <div className={styles.panel}>
            {fileName ? (
              <div className={styles.fileInfo}>
                <span className={styles.fileName}>{fileName}</span>
                <button type="button" className={styles.textButton} onClick={clearFile}>
                  {t("bulkQr.removeFile")}
                </button>
              </div>
            ) : (
              <GlobalToolUploadArea
                inputRef={inputRef}
                onChange={handleFileInputChange}
                onFilesDrop={(files) => {
                  const file = files[0];
                  if (file) void loadFile(file);
                }}
                accept={ACCEPTED_TYPES}
                multiple={false}
                showTrigger
                showHelper
                triggerLabel={t("bulkQr.chooseFile")}
                helperText={t("bulkQr.fileTypes")}
                instructionText={t("bulkQr.dropFile")}
                wrapperClassName={styles.uploadArea}
              />
            )}

            {workbook && workbook.sheetNames.length > 1 && (
              <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor="bulk-qr-sheet">
                  {t("bulkQr.sheetLabel")}
                </label>
                <select
                  id="bulk-qr-sheet"
                  className={styles.select}
                  value={selectedSheet}
                  onChange={(event) => {
                    setSelectedSheet(event.target.value);
                    setContentColumn(0);
                    setLabelColumn(null);
                  }}
                >
                  {workbook.sheetNames.map((sheet) => (
                    <option key={sheet} value={sheet}>{sheet}</option>
                  ))}
                </select>
              </div>
            )}
          </div>
        )}

        {mode === "file" && currentRows.length > 0 && (
          <div className={styles.panel}>
            <div className={styles.sectionHeader}>
              <h3>{t("bulkQr.columnsTitle")}</h3>
              <p>{t("bulkQr.columnsDescription")}</p>
            </div>

            <div className={styles.columnsGrid}>
              <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor="bulk-qr-content-column">
                  {t("bulkQr.contentColumn")}
                </label>
                <select
                  id="bulk-qr-content-column"
                  className={styles.select}
                  value={contentColumn}
                  onChange={(event) => setContentColumn(Number(event.target.value))}
                >
                  {columnOptions.map((column) => (
                    <option key={column.value} value={column.value}>
                      {column.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor="bulk-qr-label-column">
                  {t("bulkQr.labelColumn")}
                </label>
                <select
                  id="bulk-qr-label-column"
                  className={styles.select}
                  value={labelColumn ?? ""}
                  onChange={(event) =>
                    setLabelColumn(
                      event.target.value === "" ? null : Number(event.target.value)
                    )
                  }
                >
                  <option value="">{t("bulkQr.noLabelColumn")}</option>
                  {columnOptions
                    .filter((column) => column.value !== contentColumn)
                    .map((column) => (
                      <option key={column.value} value={column.value}>
                        {column.label}
                      </option>
                    ))}
                </select>
              </div>
            </div>
          </div>
        )}

        <div className={styles.panel}>
          <div className={styles.sectionHeader}>
            <h3>{t("bulkQr.settingsTitle")}</h3>
            <p>{t("bulkQr.settingsDescription")}</p>
          </div>

          <div className={styles.settingsGrid}>
            <div className={styles.field}>
              <label className={styles.fieldLabel} htmlFor="bulk-qr-size">
                {t("bulkQr.sizeLabel")}
              </label>
              <select
                id="bulk-qr-size"
                className={styles.select}
                value={options.width}
                onChange={(event) => updateOption("width", Number(event.target.value))}
              >
                {[256, 512, 1024, 2048].map((size) => (
                  <option key={size} value={size}>{size} px</option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.fieldLabel} htmlFor="bulk-qr-margin">
                {t("bulkQr.marginLabel")}
              </label>
              <select
                id="bulk-qr-margin"
                className={styles.select}
                value={options.margin}
                onChange={(event) => updateOption("margin", Number(event.target.value))}
              >
                {[0, 1, 2, 4, 6, 8].map((margin) => (
                  <option key={margin} value={margin}>{margin}</option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.fieldLabel} htmlFor="bulk-qr-correction">
                {t("bulkQr.correctionLabel")}
              </label>
              <select
                id="bulk-qr-correction"
                className={styles.select}
                value={options.errorCorrectionLevel}
                onChange={(event) =>
                  updateOption(
                    "errorCorrectionLevel",
                    event.target.value as QrExportOptions["errorCorrectionLevel"]
                  )
                }
              >
                {(["L", "M", "Q", "H"] as const).map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.fieldLabel} htmlFor="bulk-qr-foreground">
                {t("bulkQr.foregroundLabel")}
              </label>
              <input
                id="bulk-qr-foreground"
                className={styles.colorInput}
                type="color"
                value={options.foreground}
                onChange={(event) => updateOption("foreground", event.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.fieldLabel} htmlFor="bulk-qr-background">
                {t("bulkQr.backgroundLabel")}
              </label>
              <input
                id="bulk-qr-background"
                className={styles.colorInput}
                type="color"
                value={options.background}
                onChange={(event) => updateOption("background", event.target.value)}
              />
            </div>
          </div>
        </div>

        <div className={styles.summaryRow}>
          <div>
            <strong>{buildResult.items.length}</strong>
            <span>{t("bulkQr.validRows")}</span>
          </div>
          <div>
            <strong>{buildResult.skippedRows}</strong>
            <span>{t("bulkQr.skippedRows")}</span>
          </div>
        </div>

        {error && <div className={styles.errorMessage} role="alert">{error}</div>}
        {success && <div className={styles.successMessage} role="status">{success}</div>}

        <button
          type="button"
          className={styles.primaryButton}
          onClick={() => void generatePreviews()}
          disabled={isGenerating || buildResult.items.length === 0}
        >
          {isGenerating ? t("bulkQr.generatingPreview") : t("bulkQr.generate")}
        </button>

        {buildResult.items.length > 0 && (
          <section className={styles.results} aria-live="polite">
            <div className={styles.resultsHeader}>
              <div>
                <h3>{t("bulkQr.resultsTitle")}</h3>
                <p>
                  {buildResult.items.length > PREVIEW_LIMIT
                    ? t("bulkQr.previewLimit").replace(
                        "{count}",
                        String(PREVIEW_LIMIT)
                      )
                    : t("bulkQr.resultsDescription")}
                </p>
              </div>
              <input
                className={styles.searchInput}
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t("bulkQr.searchPlaceholder")}
                aria-label={t("bulkQr.searchPlaceholder")}
              />
            </div>

            <div className={styles.resultsGrid}>
              {filteredItems.map((item) => (
                <article className={styles.qrCard} key={item.id}>
                  <div className={styles.qrPreview}>
                    {previews[item.id] ? (
                      <img src={previews[item.id]} alt={item.label} />
                    ) : previewErrors[item.id] ? (
                      <span>{t("bulkQr.previewError")}</span>
                    ) : (
                      <span>{t("bulkQr.previewPending")}</span>
                    )}
                  </div>
                  <strong className={styles.qrLabel}>{item.label}</strong>
                  <p className={styles.qrContent}>{item.content}</p>
                  <button
                    type="button"
                    className={styles.textButton}
                    onClick={() => void downloadOne(item)}
                  >
                    {t("bulkQr.downloadPng")}
                  </button>
                </article>
              ))}
            </div>

            <div className={styles.exportActions}>
              <button
                type="button"
                className={styles.primaryButton}
                onClick={() => void downloadZip()}
                disabled={isCreatingZip}
              >
                {isCreatingZip ? t("bulkQr.creatingZip") : t("bulkQr.downloadZip")}
              </button>
              <button
                type="button"
                className={styles.secondaryButton}
                onClick={printSheet}
              >
                {t("bulkQr.print")}
              </button>
            </div>

            {isCreatingZip && (
              <div className={styles.progressArea}>
                <div className={styles.progressText}>
                  <span>{t("bulkQr.zipProgress")}</span>
                  <span>{progress.completed} / {progress.total}</span>
                </div>
                <div
                  className={styles.progressTrack}
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={progress.total}
                  aria-valuenow={progress.completed}
                >
                  <div
                    className={styles.progressValue}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}
          </section>
        )}
      </section>

      <div className="tool-explanatory-illustration">
        <img
          src="/images/explanatory-illustration/bulk-qr-generator-illustration.png"
          alt="Multiple data entries transformed into individual QR codes, ready to download as PNG files or a ZIP archive"
          loading="lazy"
        />
      </div>
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </div>
  );
}