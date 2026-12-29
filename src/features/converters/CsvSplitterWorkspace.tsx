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
import styles from "./CsvSplitterWorkspace.module.css";

type CsvPart = {
  id: number;
  filename: string;
  rowCount: number;
  blob: Blob;
};

const MAX_FILE_SIZE = 100 * 1024 * 1024;
const ACCEPTED_CSV_TYPES = ".csv,text/csv,application/vnd.ms-excel";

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
    records.push(record);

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

function serializeCsvField(value: string): string {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }

  return value;
}

function serializeCsvRecord(record: string[]): string {
  return record.map(serializeCsvField).join(",");
}

function sanitizeFilePart(value: string): string {
  const sanitized = value
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[.\s-]+|[.\s-]+$/g, "");

  return sanitized || "data";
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

export default function CsvSplitterWorkspace() {
  const { t, direction, language } = useLocalization();
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();

  const relatedTools =
    getRelatedTools("csv-splitter", "converters", 12) ?? [];
  const toolContent = getToolContent(language, "csv-splitter");

  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [csvText, setCsvText] = useState("");
  const [splitMethod, setSplitMethod] = useState<"rows" | "size" | "column">("rows");
  const [rowsPerPart, setRowsPerPart] = useState("1000");
  const [maxPartSizeMb, setMaxPartSizeMb] = useState("5");
  const [selectedColumn, setSelectedColumn] = useState("0");
  const [parts, setParts] = useState<CsvPart[]>([]);
  const [isSplitting, setIsSplitting] = useState(false);
  const [isZipping, setIsZipping] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const isBusy = isSplitting || isZipping;

  const methodLabels = {
    en: {
      method: "Split method",
      rows: "By number of rows",
      size: "By file size",
      column: "By column value",
      sizeLabel: "Maximum size per file (MB)",
      sizeHint: "Each output file stays within the selected size where possible. Rows are never split.",
      columnLabel: "Column to split by",
      invalidSize: "Enter a valid maximum file size greater than zero.",
      headerTooLarge: "The CSV header alone exceeds the selected file size.",
      rowTooLarge: "A single data row exceeds the selected file size. Increase the limit.",
      invalidColumn: "Select a valid column.",
    },
    he: {
      method: "שיטת פיצול",
      rows: "לפי מספר שורות",
      size: "לפי גודל קובץ",
      column: "לפי ערכי עמודה",
      sizeLabel: "גודל מרבי לכל קובץ (MB)",
      sizeHint: "הקבצים יישארו בגבול הגודל שנבחר ככל האפשר. שורה לא תפוצל בין קבצים.",
      columnLabel: "העמודה שלפיה לפצל",
      invalidSize: "יש להזין גודל מרבי תקין הגדול מאפס.",
      headerTooLarge: "כותרת ה־CSV לבדה גדולה מהמגבלה שנבחרה.",
      rowTooLarge: "שורת נתונים בודדת גדולה מהמגבלה. יש להגדיל את הגודל המרבי.",
      invalidColumn: "יש לבחור עמודה תקינה.",
    },
    es: {
      method: "Método de división",
      rows: "Por número de filas",
      size: "Por tamaño de archivo",
      column: "Por valor de columna",
      sizeLabel: "Tamaño máximo por archivo (MB)",
      sizeHint: "Los archivos respetan el límite cuando es posible. Las filas nunca se dividen.",
      columnLabel: "Columna para dividir",
      invalidSize: "Introduce un tamaño máximo válido mayor que cero.",
      headerTooLarge: "La cabecera CSV supera por sí sola el tamaño seleccionado.",
      rowTooLarge: "Una fila supera el límite. Aumenta el tamaño máximo.",
      invalidColumn: "Selecciona una columna válida.",
    },
    fr: {
      method: "Méthode de division",
      rows: "Par nombre de lignes",
      size: "Par taille de fichier",
      column: "Par valeur de colonne",
      sizeLabel: "Taille maximale par fichier (Mo)",
      sizeHint: "La limite est respectée autant que possible. Les lignes ne sont jamais coupées.",
      columnLabel: "Colonne de division",
      invalidSize: "Saisissez une taille maximale valide supérieure à zéro.",
      headerTooLarge: "L'en-tête CSV dépasse à lui seul la taille sélectionnée.",
      rowTooLarge: "Une ligne dépasse la limite. Augmentez la taille maximale.",
      invalidColumn: "Sélectionnez une colonne valide.",
    },
    de: {
      method: "Aufteilungsmethode",
      rows: "Nach Zeilenanzahl",
      size: "Nach Dateigröße",
      column: "Nach Spaltenwert",
      sizeLabel: "Maximale Größe pro Datei (MB)",
      sizeHint: "Die Größenbegrenzung wird nach Möglichkeit eingehalten. Zeilen werden nicht geteilt.",
      columnLabel: "Spalte für die Aufteilung",
      invalidSize: "Geben Sie eine gültige maximale Dateigröße größer als null ein.",
      headerTooLarge: "Die CSV-Kopfzeile allein überschreitet die gewählte Dateigröße.",
      rowTooLarge: "Eine Datenzeile überschreitet das Limit. Erhöhen Sie die maximale Größe.",
      invalidColumn: "Wählen Sie eine gültige Spalte.",
    },
    it: {
      method: "Metodo di divisione",
      rows: "Per numero di righe",
      size: "Per dimensione del file",
      column: "Per valore della colonna",
      sizeLabel: "Dimensione massima per file (MB)",
      sizeHint: "Il limite viene rispettato quando possibile. Le righe non vengono mai divise.",
      columnLabel: "Colonna da usare",
      invalidSize: "Inserisci una dimensione massima valida maggiore di zero.",
      headerTooLarge: "L'intestazione CSV supera da sola la dimensione selezionata.",
      rowTooLarge: "Una riga supera il limite. Aumenta la dimensione massima.",
      invalidColumn: "Seleziona una colonna valida.",
    },
    pt: {
      method: "Método de divisão",
      rows: "Por número de linhas",
      size: "Por tamanho do ficheiro",
      column: "Por valor da coluna",
      sizeLabel: "Tamanho máximo por ficheiro (MB)",
      sizeHint: "O limite é respeitado sempre que possível. As linhas nunca são divididas.",
      columnLabel: "Coluna para dividir",
      invalidSize: "Introduza um tamanho máximo válido superior a zero.",
      headerTooLarge: "O cabeçalho CSV excede sozinho o tamanho selecionado.",
      rowTooLarge: "Uma linha excede o limite. Aumente o tamanho máximo.",
      invalidColumn: "Selecione uma coluna válida.",
    },
    ru: {
      method: "Способ разделения",
      rows: "По количеству строк",
      size: "По размеру файла",
      column: "По значению столбца",
      sizeLabel: "Максимальный размер файла (МБ)",
      sizeHint: "Ограничение размера соблюдается, насколько это возможно. Строки не разделяются.",
      columnLabel: "Столбец для разделения",
      invalidSize: "Укажите допустимый максимальный размер больше нуля.",
      headerTooLarge: "Одна только строка заголовка CSV превышает выбранный размер.",
      rowTooLarge: "Одна строка данных превышает ограничение. Увеличьте максимальный размер.",
      invalidColumn: "Выберите допустимый столбец.",
    },
  } as const;

  const uiText =
    methodLabels[language as keyof typeof methodLabels] ?? methodLabels.en;

  useEffect(() => {
    setHasFiles(Boolean(file));
  }, [file, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  function clearResults() {
    setParts([]);
    setError("");
    setMessage("");
  }

  async function addFile(selectedFiles: File[]) {
    const selected = selectedFiles[0];

    if (!selected || isBusy) return;

    clearResults();

    if (!selected.name.toLowerCase().endsWith(".csv")) {
      setError(t("csvSplitter.invalidFile"));
      return;
    }

    if (selected.size === 0) {
      setError(t("csvSplitter.emptyCsv"));
      return;
    }

    if (selected.size > MAX_FILE_SIZE) {
      setError(t("csvSplitter.fileTooLarge"));
      return;
    }

    try {
      const text = await selected.text();
      parseCsv(text);
      setFile(selected);
      setCsvText(text);
      setMessage("");
      setError("");
    } catch (caught) {
      setFile(null);
      setCsvText("");
      setError(
        caught instanceof Error && caught.message === "empty-csv"
          ? t("csvSplitter.emptyCsv")
          : t("csvSplitter.invalidCsv"),
      );
    }
  }

  const handleFileInputChange: ChangeEventHandler<HTMLInputElement> = (
    event,
  ) => {
    const selectedFiles = Array.from(event.target.files ?? []);
    event.target.value = "";
    void addFile(selectedFiles);
  };

  function handleClearFile() {
    if (isBusy) return;
    setFile(null);
    setCsvText("");
    setParts([]);
    setError("");
    setMessage("");
  }

  async function handleSplit() {
    if (!file || isBusy) return;

    setIsSplitting(true);
    setError("");
    setMessage("");
    setParts([]);

    try {
      const records = parseCsv(csvText);
      const headerRow = records[0];
      const dataRows = records.slice(1);

      if (dataRows.length === 0) {
        throw new Error("no-data-rows");
      }

      const baseName = sanitizeFilePart(file.name.replace(/\.csv$/i, ""));
      const generated: CsvPart[] = [];
      const encoder = new TextEncoder();
      const headerCsv = serializeCsvRecord(headerRow);

      function createPart(rows: string[][], suffix: string) {
        if (rows.length === 0) return;

        const csvOutput = [
          headerCsv,
          ...rows.map(serializeCsvRecord),
        ].join("\r\n");

        const blob = new Blob(["\uFEFF", csvOutput], {
          type: "text/csv;charset=utf-8",
        });

        const partNumber = generated.length + 1;
        const paddedNumber = String(partNumber).padStart(3, "0");

        generated.push({
          id: partNumber,
          filename: `${baseName}-${suffix}-${paddedNumber}.csv`,
          rowCount: rows.length,
          blob,
        });
      }

      if (splitMethod === "rows") {
        const rowLimit = Number(rowsPerPart);

        if (!Number.isSafeInteger(rowLimit) || rowLimit < 1) {
          throw new Error("invalid-row-limit");
        }

        for (let offset = 0; offset < dataRows.length; offset += rowLimit) {
          createPart(
            dataRows.slice(offset, offset + rowLimit),
            "part",
          );
        }
      } else if (splitMethod === "size") {
        const sizeMb = Number(maxPartSizeMb);

        if (!Number.isFinite(sizeMb) || sizeMb <= 0) {
          throw new Error("invalid-size-limit");
        }

        const maxBytes = Math.floor(sizeMb * 1024 * 1024);
        const headerBytes = encoder.encode(headerCsv).byteLength + 3;

        if (headerBytes > maxBytes) {
          throw new Error("header-exceeds-size");
        }

        let currentRows: string[][] = [];

        for (const row of dataRows) {
          const candidateRows = [...currentRows, row];
          const candidateCsv = [
            headerCsv,
            ...candidateRows.map(serializeCsvRecord),
          ].join("\r\n");

          const candidateBytes =
            encoder.encode(candidateCsv).byteLength + 3;

          if (candidateBytes <= maxBytes) {
            currentRows.push(row);
            continue;
          }

          if (currentRows.length === 0) {
            throw new Error("row-exceeds-size");
          }

          createPart(currentRows, "part");
          currentRows = [row];

          const singleRowCsv = [
            headerCsv,
            serializeCsvRecord(row),
          ].join("\r\n");

          if (encoder.encode(singleRowCsv).byteLength + 3 > maxBytes) {
            throw new Error("row-exceeds-size");
          }
        }

        if (currentRows.length > 0) {
          createPart(currentRows, "part");
        }
      } else {
        const columnIndex = Number(selectedColumn);

        if (
          !Number.isInteger(columnIndex) ||
          columnIndex < 0 ||
          columnIndex >= headerRow.length
        ) {
          throw new Error("invalid-column");
        }

        const groups = new Map<string, string[][]>();

        for (const row of dataRows) {
          const key = row[columnIndex] ?? "";

          if (!groups.has(key)) {
            groups.set(key, []);
          }

          groups.get(key)!.push(row);
        }

        let groupNumber = 0;

        for (const [value, rows] of groups) {
          groupNumber++;
          const safeValue = sanitizeFilePart(value || "blank");
          const safeColumn = sanitizeFilePart(
            headerRow[columnIndex] || "column",
          );

          createPart(
            rows,
            `${safeColumn}-${safeValue}-${String(groupNumber).padStart(3, "0")}`,
          );
        }
      }

      if (generated.length === 0) {
        throw new Error("no-generated-parts");
      }

      setParts(generated);
      setMessage(
        t("csvSplitter.splitSuccess", {
          parts: generated.length,
          rows: dataRows.length,
        }),
      );
    } catch (caught) {
      const reason =
        caught instanceof Error ? caught.message : "unknown";

      if (reason === "no-data-rows") {
        setError(t("csvSplitter.noDataRows"));
      } else if (reason === "invalid-csv") {
        setError(t("csvSplitter.invalidCsv"));
      } else if (reason === "empty-csv") {
        setError(t("csvSplitter.emptyCsv"));
      } else if (reason === "invalid-row-limit") {
        setError(t("csvSplitter.invalidRowLimit"));
      } else if (reason === "invalid-size-limit") {
        setError(uiText.invalidSize);
      } else if (reason === "header-exceeds-size") {
        setError(uiText.headerTooLarge);
      } else if (reason === "row-exceeds-size") {
        setError(uiText.rowTooLarge);
      } else if (reason === "invalid-column") {
        setError(uiText.invalidColumn);
      } else {
        setError(t("csvSplitter.splitFailed"));
      }

      setParts([]);
    } finally {
      setIsSplitting(false);
    }
  }
  async function handleDownloadZip() {
    if (parts.length === 0 || isBusy) return;

    setIsZipping(true);
    setError("");

    try {
      const zip = new JSZip();

      parts.forEach((part) => {
        zip.file(part.filename, part.blob);
      });

      const blob = await zip.generateAsync({
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: { level: 6 },
      });

      const baseName = sanitizeFilePart(
        file?.name.replace(/\.csv$/i, "") || "csv",
      );

      downloadBlob(blob, `${baseName}-parts.zip`);
    } catch {
      setError(t("csvSplitter.zipFailed"));
    } finally {
      setIsZipping(false);
    }
  }

  return (
    <main dir={direction} className={styles.page}>
      <section
        dir={direction}
        className={`tool-workspace remove-background-workspace csv-splitter-workspace ${styles.workspace}`}
        aria-label={t("csvSplitter.workspaceAriaLabel")}
      >
        {!file && <div className="tool-page-header">{header}</div>}

        <GlobalToolUploadArea
          inputRef={inputRef}
          onChange={handleFileInputChange}
          onFilesDrop={(droppedFiles) =>
            void addFile(Array.from(droppedFiles))
          }
          disabled={isBusy}
          showTrigger
          showHelper={!file}
          emptyState={!file}
          accept={ACCEPTED_CSV_TYPES}
          triggerLabel={t("csvSplitter.uploadCsv")}
          helperText={t("upload.privacy")}
          instructionText={t("csvSplitter.dragDropCsv")}
          wrapperClassName={
            file ? styles.uploadHidden : [styles.uploadEmpty, "ff-global-upload-frame"].join(" ")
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
                x="7"
                y="9"
                width="50"
                height="46"
                rx="5"
                stroke="#2563EB"
                strokeWidth="2.4"
              />
              <path
                d="M7 23H57M23 23V55M40 23V55M7 38H57"
                stroke="#8CC4FF"
                strokeWidth="2"
              />
              <path
                d="M15 16H20M27 16H32M44 16H49"
                stroke="#2563EB"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          }
        />

        {file && (
          <div className={styles.content}>
            <div className={styles.filePanel}>
              <div className="flip-image-file-panel" style={{ width: "100%", margin: 0 }}>
                <div className="flip-image-section-heading">
                  <span>{t("csvSplitter.selectedFile")}</span>
                  <span>CSV</span>
                </div>

                <div className="flip-image-file-row" style={{ padding: "0.75rem" }}>
                  <div className={styles.fileDetails}>
                    <div className={styles.fileTypeIcon}>CSV</div>
                    <div className={styles.fileName}>
                      <strong title={file.name}>
                        <UploadedFileName value={file.name} />
                      </strong>
                      <small>
                        {file.size < 1024 * 1024
                          ? `${(file.size / 1024).toFixed(1)} KB`
                          : `${(file.size / (1024 * 1024)).toFixed(1)} MB`}
                      </small>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="flip-image-remove-button"
                    onClick={handleClearFile}
                    disabled={isBusy}
                    aria-label={t("csvSplitter.removeFile")}
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className={styles.settingsPanel}>
                <label>{uiText.method}</label>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                    gap: "0.5rem",
                  }}
                >
                  {([
                    ["rows", uiText.rows],
                    ["size", uiText.size],
                    ["column", uiText.column],
                  ] as const).map(([method, label]) => (
                    <button
                      key={method}
                      type="button"
                      className={
                        splitMethod === method
                          ? "action-button pdf-action-button"
                          : "add-text-to-image-secondary-button"
                      }
                      aria-pressed={splitMethod === method}
                      onClick={() => {
                        setSplitMethod(method);
                        clearResults();
                      }}
                      disabled={isBusy}
                      style={{
                        minWidth: 0,
                        margin: 0,
                        padding: "0.65rem 0.4rem",
                        fontSize: "0.9rem",
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {splitMethod === "rows" && (
                  <>
                    <label htmlFor="csv-splitter-row-limit">
                      {t("csvSplitter.rowsPerFile")}
                    </label>

                    <input
                      id="csv-splitter-row-limit"
                      type="number"
                      min="1"
                      step="1"
                      inputMode="numeric"
                      value={rowsPerPart}
                      onChange={(event) => setRowsPerPart(event.target.value)}
                      disabled={isBusy}
                    />

                    <p>{t("csvSplitter.rowsPerFileHint")}</p>
                  </>
                )}

                {splitMethod === "size" && (
                  <>
                    <label htmlFor="csv-splitter-size-limit">
                      {uiText.sizeLabel}
                    </label>

                    <input
                      id="csv-splitter-size-limit"
                      type="number"
                      min="0.01"
                      step="0.1"
                      inputMode="decimal"
                      value={maxPartSizeMb}
                      onChange={(event) => setMaxPartSizeMb(event.target.value)}
                      disabled={isBusy}
                    />

                    <p>{uiText.sizeHint}</p>
                  </>
                )}

                {splitMethod === "column" && (
                  <>
                    <label htmlFor="csv-splitter-column">
                      {uiText.columnLabel}
                    </label>

                    <select
                      id="csv-splitter-column"
                      value={selectedColumn}
                      onChange={(event) => setSelectedColumn(event.target.value)}
                      disabled={isBusy}
                      style={{ width: "100%" }}
                    >
                      {parseCsv(csvText)[0].map((column, index) => (
                        <option key={index} value={String(index)}>
                          {column.trim() || `Column ${index + 1}`}
                        </option>
                      ))}
                    </select>
                  </>
                )}

                <button
                  type="button"
                  className="action-button pdf-action-button"
                  onClick={() => void handleSplit()}
                  disabled={isBusy}
                  style={{
                    width: "100%",
                    margin: 0,
                    padding: "0.75rem 1.5rem",
                  }}
                >
                  {isSplitting
                    ? t("csvSplitter.splitting")
                    : t("csvSplitter.splitCsv")}
                </button>
              </div>
            </div>

            {parts.length > 0 && (
              <div className={styles.resultsPanel}>
                <div className="flip-image-section-heading">
                  <span>{t("csvSplitter.outputParts")}</span>
                  <span>{parts.length}</span>
                </div>

                <div className={styles.partsList}>
                  {parts.map((part) => (
                    <div className={styles.partRow} key={part.id}>
                      <div className={styles.partDetails}>
                        <div className={styles.fileTypeIcon}>CSV</div>
                        <div className={styles.fileName}>
                          <strong title={part.filename}>{part.filename}</strong>
                          <small>
                            {t("csvSplitter.dataRows", {
                              count: part.rowCount,
                            })}
                          </small>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="add-text-to-image-secondary-button"
                        onClick={() => downloadBlob(part.blob, part.filename)}
                      >
                        {t("csvSplitter.download")}
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className="watermark-image-export-button"
                  onClick={() => void handleDownloadZip()}
                  disabled={isBusy}
                  style={{ width: "100%", marginTop: "1rem" }}
                >
                  {isZipping
                    ? t("csvSplitter.creatingZip")
                    : t("csvSplitter.downloadZip")}
                </button>
              </div>
            )}
          </div>
        )}

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        {message && (
          <p className={styles.message} role="status">
            {message}
          </p>
        )}
      </section>

      <div className="tool-explanatory-illustration">
        <img
          src="/images/explanatory-illustration/csv-splitter-illustration.png"
          alt="A CSV spreadsheet split into smaller files by row count, file size, or column values"
          loading="lazy"
        />
      </div>
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}