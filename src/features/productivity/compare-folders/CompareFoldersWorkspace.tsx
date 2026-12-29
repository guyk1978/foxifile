"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getToolContent } from "@/features/localization/tool-content";
import { getRelatedTools } from "@/config/tools";

type FolderFile = {
  file: File;
  path: string;
  key: string;
};

type SelectedFolder = {
  name: string;
  files: FolderFile[];
};

type ComparisonStatus = "added" | "missing" | "changed" | "identical";

type ComparisonRow = {
  path: string;
  status: ComparisonStatus;
  firstSize: number | null;
  secondSize: number | null;
  firstHash: string;
  secondHash: string;
};

type StatusFilter = "all" | ComparisonStatus;

const STATUS_ORDER: ComparisonStatus[] = [
  "added",
  "missing",
  "changed",
  "identical",
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function getFolderFiles(fileList: FileList): SelectedFolder {
  const files = Array.from(fileList);
  const firstRelativePath = (
    files[0] as File & { webkitRelativePath?: string }
  )?.webkitRelativePath || files[0]?.name || "";

  const rootName = firstRelativePath.split("/")[0] || "Folder";

  const entries: FolderFile[] = files.map((file) => {
    const relativePath =
      (file as File & { webkitRelativePath?: string }).webkitRelativePath ||
      file.name;

    const segments = relativePath.replace(/\\/g, "/").split("/");
    const path = segments.length > 1
      ? segments.slice(1).join("/")
      : file.name;

    return {
      file,
      path,
      key: path.toLowerCase(),
    };
  });

  return {
    name: rootName,
    files: entries,
  };
}

function buildFileMap(folder: SelectedFolder): Map<string, FolderFile> {
  const result = new Map<string, FolderFile>();

  for (const entry of folder.files) {
    if (result.has(entry.key)) {
      throw new Error("duplicate-path");
    }

    result.set(entry.key, entry);
  }

  return result;
}

async function sha256(file: File): Promise<string> {
  if (!globalThis.crypto?.subtle) {
    throw new Error("crypto-unavailable");
  }

  const buffer = await file.arrayBuffer();
  const digest = await globalThis.crypto.subtle.digest("SHA-256", buffer);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function csvCell(value: string | number): string {
  let text = String(value);

  if (/^[=+\-@\t\r]/.test(text)) {
    text = `'${text}`;
  }

  return `"${text.replace(/"/g, '""')}"`;
}

function downloadCsv(rows: ComparisonRow[], t: (key: string) => string) {
  const headers = [
    t("compareFolders.csvPath"),
    t("compareFolders.csvStatus"),
    t("compareFolders.csvFirstSize"),
    t("compareFolders.csvSecondSize"),
    t("compareFolders.csvFirstHash"),
    t("compareFolders.csvSecondHash"),
  ];

  const records = rows.map((row) => [
    row.path,
    t(`compareFolders.status.${row.status}`),
    row.firstSize === null ? "" : String(row.firstSize),
    row.secondSize === null ? "" : String(row.secondSize),
    row.firstHash,
    row.secondHash,
  ]);

  const csv = [
    headers,
    ...records,
  ].map((record) => record.map(csvCell).join(",")).join("\r\n");

  const blob = new Blob(["\uFEFF", csv], {
    type: "text/csv;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = "compare-folders-report.csv";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function CompareFoldersWorkspace() {
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "compare-folders");
  const relatedTools = getRelatedTools("compare-folders", "productivity", 12);
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();

  const firstInputRef = useRef<HTMLInputElement>(null);
  const secondInputRef = useRef<HTMLInputElement>(null);
  const operationIdRef = useRef(0);

  const [firstFolder, setFirstFolder] = useState<SelectedFolder | null>(null);
  const [secondFolder, setSecondFolder] = useState<SelectedFolder | null>(null);
  const [replaceChoice, setReplaceChoice] = useState(false);
  const [rows, setRows] = useState<ComparisonRow[]>([]);
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [isComparing, setIsComparing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressTotal, setProgressTotal] = useState(0);
  const [error, setError] = useState("");

  const hasAnyFolder = Boolean(firstFolder || secondFolder);
  const canCompare = Boolean(firstFolder && secondFolder && !isComparing);

  useEffect(() => {
    setHasFiles(hasAnyFolder);
  }, [hasAnyFolder, setHasFiles]);

  const openNextPicker = useCallback(() => {
    if (!firstFolder) {
      firstInputRef.current?.click();
      return;
    }

    if (!secondFolder) {
      secondInputRef.current?.click();
      return;
    }

    setReplaceChoice(true);
  }, [firstFolder, secondFolder]);

  useEffect(() => {
    setOpenFilePicker(() => openNextPicker);

    return () => {
      setOpenFilePicker(null);
    };
  }, [openNextPicker, setOpenFilePicker]);

  const handleFolderSelection = useCallback((
    event: React.ChangeEvent<HTMLInputElement>,
    folderNumber: 1 | 2,
  ) => {
    const selected = event.currentTarget.files;

    if (!selected) return;

    try {
      const folder = getFolderFiles(selected);

      if (folderNumber === 1) {
        setFirstFolder(folder);
      } else {
        setSecondFolder(folder);
      }

      setRows([]);
      setError("");
      setFilter("all");
    } catch {
      setError(t("compareFolders.errorReadingFolder"));
    }

    event.currentTarget.value = "";
  }, [t]);

  const compareFolders = useCallback(async () => {
    if (!firstFolder || !secondFolder || isComparing) return;

    const operationId = ++operationIdRef.current;

    setIsComparing(true);
    setRows([]);
    setError("");
    setProgress(0);

    try {
      const firstMap = buildFileMap(firstFolder);
      const secondMap = buildFileMap(secondFolder);

      const allEntries = [
        ...firstMap.values(),
        ...secondMap.values(),
      ];

      const total = allEntries.length;
      setProgressTotal(total);

      const hashes = new Map<File, string>();
      let completed = 0;

      for (const entry of allEntries) {
        if (operationIdRef.current !== operationId) return;

        if (!hashes.has(entry.file)) {
          const hash = await sha256(entry.file);
          hashes.set(entry.file, hash);
          completed += 1;
          setProgress(completed);
        }

        // Yield to the browser so progress can be rendered.
        await new Promise<void>((resolve) => window.setTimeout(resolve, 0));
      }

      const allKeys = new Set([
        ...firstMap.keys(),
        ...secondMap.keys(),
      ]);

      const result: ComparisonRow[] = [];

      for (const key of allKeys) {
        const first = firstMap.get(key);
        const second = secondMap.get(key);

        if (!first && second) {
          result.push({
            path: second.path,
            status: "added",
            firstSize: null,
            secondSize: second.file.size,
            firstHash: "",
            secondHash: hashes.get(second.file) || "",
          });
          continue;
        }

        if (first && !second) {
          result.push({
            path: first.path,
            status: "missing",
            firstSize: first.file.size,
            secondSize: null,
            firstHash: hashes.get(first.file) || "",
            secondHash: "",
          });
          continue;
        }

        if (first && second) {
          const firstHash = hashes.get(first.file) || "";
          const secondHash = hashes.get(second.file) || "";

          result.push({
            path: first.path,
            status: firstHash === secondHash ? "identical" : "changed",
            firstSize: first.file.size,
            secondSize: second.file.size,
            firstHash,
            secondHash,
          });
        }
      }

      result.sort((a, b) => a.path.localeCompare(b.path));

      if (operationIdRef.current === operationId) {
        setRows(result);
        setFilter("all");
      }
    } catch (comparisonError) {
      if (operationIdRef.current !== operationId) return;

      const message = comparisonError instanceof Error
        ? comparisonError.message
        : "";

      if (message === "duplicate-path") {
        setError(t("compareFolders.errorDuplicatePaths"));
      } else if (message === "crypto-unavailable") {
        setError(t("compareFolders.errorCryptoUnavailable"));
      } else {
        setError(t("compareFolders.errorComparison"));
      }
    } finally {
      if (operationIdRef.current === operationId) {
        setIsComparing(false);
      }
    }
  }, [firstFolder, secondFolder, isComparing, t]);

  const counts = useMemo(() => {
    const result: Record<ComparisonStatus, number> = {
      added: 0,
      missing: 0,
      changed: 0,
      identical: 0,
    };

    for (const row of rows) {
      result[row.status] += 1;
    }

    return result;
  }, [rows]);

  const visibleRows = useMemo(
    () => filter === "all"
      ? rows
      : rows.filter((row) => row.status === filter),
    [rows, filter],
  );

  const clearFolders = useCallback(() => {
    operationIdRef.current += 1;
    setFirstFolder(null);
    setSecondFolder(null);
    setRows([]);
    setError("");
    setProgress(0);
    setProgressTotal(0);
    setReplaceChoice(false);
    setIsComparing(false);
    setHasFiles(false);
  }, [setHasFiles]);

  const removeFolder = useCallback((folderNumber: 1 | 2) => {
    operationIdRef.current += 1;
    if (folderNumber === 1) {
      setFirstFolder(null);
    } else {
      setSecondFolder(null);
    }
    setRows([]);
    setError("");
    setFilter("all");
    setProgress(0);
    setProgressTotal(0);
    setReplaceChoice(false);
    setIsComparing(false);
  }, []);

  const statusLabel = (status: ComparisonStatus) =>
    t(`compareFolders.status.${status}`);

  return (
    <div className="compare-folders-workspace">
      {!hasAnyFolder && header}


      <div className="compare-folders-hidden-inputs" aria-hidden="true">
        <input
          ref={firstInputRef}
          type="file"
          multiple
          onChange={(event) => handleFolderSelection(event, 1)}
          {...({ webkitdirectory: "", directory: "" } as Record<string, string>)}
        />
        <input
          ref={secondInputRef}
          type="file"
          multiple
          onChange={(event) => handleFolderSelection(event, 2)}
          {...({ webkitdirectory: "", directory: "" } as Record<string, string>)}
        />
      </div>

      <div className="compare-folders-selection-grid">
        <section className="compare-folders-card">
          <div className="compare-folders-card-heading">
            <span className="compare-folders-step">1</span>
            <h3>{t("compareFolders.firstFolder")}</h3>
          </div>

          {firstFolder ? (
            <div className="compare-folders-selected">
              <strong>{firstFolder.name}</strong>
              <span>{t("compareFolders.fileCount", {
                count: firstFolder.files.length,
              })}</span>
            </div>
          ) : (
            <p>{t("compareFolders.firstFolderDescription")}</p>
          )}

          <button
            type="button"
            className="compare-folders-select-button"
            onClick={() => firstInputRef.current?.click()}
            disabled={isComparing}
          >
            {firstFolder
              ? t("compareFolders.replaceFolder")
              : t("compareFolders.chooseFolder")}
          </button>
          {firstFolder && (
            <button
              type="button"
              className="compare-folders-secondary"
              onClick={() => removeFolder(1)}
              disabled={isComparing}
            >
              {t("compareFolders.removeFolder")}
            </button>
          )}
        </section>

        <section className="compare-folders-card">
          <div className="compare-folders-card-heading">
            <span className="compare-folders-step">2</span>
            <h3>{t("compareFolders.secondFolder")}</h3>
          </div>

          {secondFolder ? (
            <div className="compare-folders-selected">
              <strong>{secondFolder.name}</strong>
              <span>{t("compareFolders.fileCount", {
                count: secondFolder.files.length,
              })}</span>
            </div>
          ) : (
            <p>{t("compareFolders.secondFolderDescription")}</p>
          )}

          <button
            type="button"
            className="compare-folders-select-button"
            onClick={() => secondInputRef.current?.click()}
            disabled={isComparing}
          >
            {secondFolder
              ? t("compareFolders.replaceFolder")
              : t("compareFolders.chooseFolder")}
          </button>
          {secondFolder && (
            <button
              type="button"
              className="compare-folders-secondary"
              onClick={() => removeFolder(2)}
              disabled={isComparing}
            >
              {t("compareFolders.removeFolder")}
            </button>
          )}
        </section>
      </div>

      {replaceChoice && (
        <div className="compare-folders-replace-choice" role="group">
          <span>{t("compareFolders.chooseFolderToReplace")}</span>
          <button type="button" onClick={() => {
            setReplaceChoice(false);
            firstInputRef.current?.click();
          }}>
            {t("compareFolders.firstFolder")}
          </button>
          <button type="button" onClick={() => {
            setReplaceChoice(false);
            secondInputRef.current?.click();
          }}>
            {t("compareFolders.secondFolder")}
          </button>
          <button type="button" onClick={() => setReplaceChoice(false)}>
            {t("compareFolders.cancel")}
          </button>
        </div>
      )}

      <p className="compare-folders-privacy">
        {t("compareFolders.privacyNotice")}
      </p>

      {error && (
        <div className="compare-folders-error" role="alert">
          {error}
        </div>
      )}

      <div className="compare-folders-actions">
        <button
          type="button"
          className="compare-folders-primary"
          onClick={compareFolders}
          disabled={!canCompare}
        >
          {isComparing
            ? t("compareFolders.comparing")
            : t("compareFolders.compare")}
        </button>

        {hasAnyFolder && (
          <button
            type="button"
            className="compare-folders-secondary"
            onClick={clearFolders}
            disabled={isComparing}
          >
            {t("compareFolders.clear")}
          </button>
        )}
      </div>

      {isComparing && (
        <div className="compare-folders-progress" aria-live="polite">
          <p>
            {t("compareFolders.hashingProgress", {
              current: progress,
              total: progressTotal,
            })}
          </p>
          <progress
            value={progress}
            max={Math.max(progressTotal, 1)}
          />
        </div>
      )}

      {rows.length > 0 && (
        <section className="compare-folders-results">
          <div className="compare-folders-results-heading">
            <h3>{t("compareFolders.results")}</h3>
            <button
              type="button"
              className="compare-folders-secondary"
              onClick={() => downloadCsv(rows, t)}
            >
              {t("compareFolders.downloadCsv")}
            </button>
          </div>

          <div className="compare-folders-summary">
            {STATUS_ORDER.map((status) => (
              <button
                type="button"
                key={status}
                className={`compare-folders-summary-item is-${status}`}
                onClick={() => setFilter(
                  filter === status ? "all" : status
                )}
                aria-pressed={filter === status}
              >
                <strong>{counts[status]}</strong>
                <span>{statusLabel(status)}</span>
              </button>
            ))}
          </div>

          <div className="compare-folders-filter">
            <label htmlFor="compare-folders-filter">
              {t("compareFolders.filterResults")}
            </label>
            <select
              id="compare-folders-filter"
              value={filter}
              onChange={(event) =>
                setFilter(event.target.value as StatusFilter)
              }
            >
              <option value="all">{t("compareFolders.allStatuses")}</option>
              {STATUS_ORDER.map((status) => (
                <option value={status} key={status}>
                  {statusLabel(status)}
                </option>
              ))}
            </select>
          </div>

          <div className="compare-folders-table-wrap">
            <table className="compare-folders-table">
              <thead>
                <tr>
                  <th>{t("compareFolders.columnPath")}</th>
                  <th>{t("compareFolders.columnStatus")}</th>
                  <th>{t("compareFolders.columnFirstSize")}</th>
                  <th>{t("compareFolders.columnSecondSize")}</th>
                </tr>
              </thead>
              <tbody>
                {visibleRows.map((row) => (
                  <tr key={`${row.path}:${row.status}`}>
                    <td className="compare-folders-path" title={row.path}>
                      {row.path}
                    </td>
                    <td>
                      <span className={`compare-folders-status is-${row.status}`}>
                        {statusLabel(row.status)}
                      </span>
                    </td>
                    <td>{row.firstSize === null ? "—" : formatBytes(row.firstSize)}</td>
                    <td>{row.secondSize === null ? "—" : formatBytes(row.secondSize)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {visibleRows.length === 0 && (
            <p className="compare-folders-empty">
              {t("compareFolders.noFilteredResults")}
            </p>
          )}

          <p className="compare-folders-result-count">
            {t("compareFolders.showingResults", {
              count: visibleRows.length,
              total: rows.length,
            })}
          </p>
        </section>
      )}

      {rows.length === 0 && !isComparing && firstFolder && secondFolder && !error && (
        <p className="compare-folders-empty">
          {t("compareFolders.noResultsYet")}
        </p>
      )}
      <div className="tool-explanatory-illustration">
        <img
          src="/images/explanatory-illustration/compare-folders-illustration.png"
          alt="Two folders being compared, with matching, different, and missing files identified"
          loading="lazy"
        />
      </div>
      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </div>
  );
}