"use client";

import { useEffect, useRef, useState } from "react";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import UploadSourceMenu from "@/components/UploadSourceMenu";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import { getRelatedTools } from "@/config/tools";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";

type PageResult = {
  pageNumber: number;
  status: "changed" | "unchanged" | "unavailable" | "original-only" | "updated-only";
  added: string[];
  removed: string[];
  message?: string;
};

type ComparisonResult = {
  originalPages: number;
  updatedPages: number;
  pages: PageResult[];
  addedCount: number;
  removedCount: number;
  unavailableCount: number;
};

const MAX_FILE_SIZE = 100 * 1024 * 1024;
const MAX_PAGES = 250;
const MAX_DOCUMENT_CHARS = 2_000_000;
const MAX_PAGE_LINES = 20_000;

function isPdf(file: File) {
  return file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
}

function splitLines(value: string) {
  return value
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function compareLines(originalText: string, updatedText: string) {
  const originalLines = splitLines(originalText);
  const updatedLines = splitLines(updatedText);

  if (
    originalLines.length > MAX_PAGE_LINES ||
    updatedLines.length > MAX_PAGE_LINES
  ) {
    throw new Error("A page contains too much text to compare safely.");
  }

  const n = originalLines.length;
  const m = updatedLines.length;
  const maxDistance = Math.min(n + m, 2000);
  const offset = maxDistance + 1;
  const vector = new Int32Array(2 * maxDistance + 3);
  const trace: Int32Array[] = [];

  vector[offset + 1] = 0;

  let finalDistance = -1;

  for (let distance = 0; distance <= maxDistance; distance += 1) {
    const snapshot = new Int32Array(vector);

    for (
      let diagonal = -distance;
      diagonal <= distance;
      diagonal += 2
    ) {
      const index = offset + diagonal;

      let x: number;

      if (
        diagonal === -distance ||
        (diagonal !== distance &&
          vector[index - 1] < vector[index + 1])
      ) {
        x = vector[index + 1];
      } else {
        x = vector[index - 1] + 1;
      }

      let y = x - diagonal;

      while (
        x < n &&
        y < m &&
        originalLines[x] === updatedLines[y]
      ) {
        x += 1;
        y += 1;
      }

      vector[index] = x;

      if (x >= n && y >= m) {
        finalDistance = distance;
        break;
      }
    }

    trace.push(snapshot);

    if (finalDistance !== -1) {
      break;
    }
  }

  if (finalDistance === -1) {
    throw new Error(
      "These pages differ too much for a safe comparison. Try smaller or more similar documents."
    );
  }

  const added: string[] = [];
  const removed: string[] = [];

  let x = n;
  let y = m;

  for (let distance = finalDistance; distance > 0; distance -= 1) {
    const previous = trace[distance];
    const diagonal = x - y;
    const index = offset + diagonal;

    let previousDiagonal: number;

    if (
      diagonal === -distance ||
      (diagonal !== distance &&
        previous[index - 1] < previous[index + 1])
    ) {
      previousDiagonal = diagonal + 1;
    } else {
      previousDiagonal = diagonal - 1;
    }

    const previousX = previous[offset + previousDiagonal];
    const previousY = previousX - previousDiagonal;

    while (x > previousX && y > previousY) {
      x -= 1;
      y -= 1;
    }

    if (x === previousX) {
      added.push(updatedLines[y - 1]);
      y -= 1;
    } else {
      removed.push(originalLines[x - 1]);
      x -= 1;
    }
  }

  while (x > 0 && y > 0) {
    x -= 1;
    y -= 1;
  }

  while (x > 0) {
    removed.push(originalLines[x - 1]);
    x -= 1;
  }

  while (y > 0) {
    added.push(updatedLines[y - 1]);
    y -= 1;
  }

  added.reverse();
  removed.reverse();

  return { added, removed };
}
async function extractPdfText(file: File, onProgress: (message: string) => void) {
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

  const loadingTask = pdfjs.getDocument({
    data: new Uint8Array(await file.arrayBuffer()),
    disableWorkerRendering: true,
  });

  try {
    const document = await loadingTask.promise;

    if (document.numPages > MAX_PAGES) {
      throw new Error(
        `${file.name} contains ${document.numPages} pages. The current limit is ${MAX_PAGES} pages per PDF.`
      );
    }

    const pages: string[] = [];
    let totalCharacters = 0;

    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
      onProgress(`Reading ${file.name}: page ${pageNumber} of ${document.numPages}`);

      const page = await document.getPage(pageNumber);
      const textContent = await page.getTextContent();

      const pageText = textContent.items
        .filter((item): item is typeof item & { str: string; hasEOL?: boolean } =>
          "str" in item && typeof item.str === "string"
        )
        .map((item) => `${item.str}${item.hasEOL ? "\n" : " "}`)
        .join("")
        .trim();

      totalCharacters += pageText.length;

      if (totalCharacters > MAX_DOCUMENT_CHARS) {
        throw new Error(
          `${file.name} contains too much extractable text. The limit is ${MAX_DOCUMENT_CHARS.toLocaleString()} characters per PDF.`
        );
      }

      pages.push(pageText);
      page.cleanup();
    }

    return pages;
  } finally {
    await loadingTask.destroy();
  }
}

export default function ComparePdfWorkspace() {
  const originalInputRef = useRef<HTMLInputElement>(null);
  const updatedInputRef = useRef<HTMLInputElement>(null);
  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();
  const { t, language } = useLocalization();
  const toolContent = getToolContent(language, "compare-pdf");

  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [updatedFile, setUpdatedFile] = useState<File | null>(null);
  const [replaceTarget, setReplaceTarget] = useState<"original" | "updated" | "choose" | null>(null);
  const [result, setResult] = useState<ComparisonResult | null>(null);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [isComparing, setIsComparing] = useState(false);
  const relatedTools = getRelatedTools("compare-pdf", "pdf", 12);

  useEffect(() => {
    setHasFiles(Boolean(originalFile || updatedFile));
  }, [originalFile, updatedFile, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => {
      if (!originalFile) originalInputRef.current?.click();
      else if (!updatedFile) updatedInputRef.current?.click();
      else setReplaceTarget("choose");
    });
    return () => setOpenFilePicker(null);
  }, [originalFile, updatedFile, setOpenFilePicker]);

  function selectFile(
    file: File | undefined,
    setFile: (file: File | null) => void
  ) {
    setResult(null);
    setError("");
    setStatus("");

    if (!file) {
      setFile(null);
      return;
    }

    if (!isPdf(file)) {
      setError("Please select a PDF file.");
      setFile(null);
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Each PDF must be smaller than 100 MB.");
      setFile(null);
      return;
    }

    setFile(file);
  }

  async function comparePdfs() {
    if (!originalFile || !updatedFile || isComparing) return;

    setIsComparing(true);
    setResult(null);
    setError("");
    setStatus("Preparing comparison...");

    try {
      const originalPages = await extractPdfText(originalFile, setStatus);
      const updatedPages = await extractPdfText(updatedFile, setStatus);

      const originalHasText = originalPages.some((page) => page.trim().length > 0);
      const updatedHasText = updatedPages.some((page) => page.trim().length > 0);

      if (!originalHasText || !updatedHasText) {
        throw new Error(
          "Meaningful text could not be extracted from one or both PDFs. They may be scanned or image-only documents. This tool does not perform OCR."
        );
      }

      const pageCount = Math.max(originalPages.length, updatedPages.length);
      const pages: PageResult[] = [];

      let addedCount = 0;
      let removedCount = 0;
      let unavailableCount = 0;

      for (let index = 0; index < pageCount; index += 1) {
        const originalExists = index < originalPages.length;
        const updatedExists = index < updatedPages.length;

        if (!originalExists) {
          pages.push({
            pageNumber: index + 1,
            status: "updated-only",
            added: splitLines(updatedPages[index]),
            removed: [],
            message: "This page exists only in the updated PDF.",
          });
          addedCount += splitLines(updatedPages[index]).length;
          continue;
        }

        if (!updatedExists) {
          pages.push({
            pageNumber: index + 1,
            status: "original-only",
            added: [],
            removed: splitLines(originalPages[index]),
            message: "This page exists only in the original PDF.",
          });
          removedCount += splitLines(originalPages[index]).length;
          continue;
        }

        const originalText = originalPages[index];
        const updatedText = updatedPages[index];

        if (!originalText.trim() || !updatedText.trim()) {
          unavailableCount += 1;
          pages.push({
            pageNumber: index + 1,
            status: "unavailable",
            added: [],
            removed: [],
            message: "Text could not be extracted from one or both versions of this page. It may be blank or scanned.",
          });
          continue;
        }

        const difference = compareLines(originalText, updatedText);
        addedCount += difference.added.length;
        removedCount += difference.removed.length;

        pages.push({
          pageNumber: index + 1,
          status:
            difference.added.length || difference.removed.length
              ? "changed"
              : "unchanged",
          added: difference.added,
          removed: difference.removed,
        });
      }

      setResult({
        originalPages: originalPages.length,
        updatedPages: updatedPages.length,
        pages,
        addedCount,
        removedCount,
        unavailableCount,
      });

      setStatus("");
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Something went wrong while comparing the PDFs."
      );
      setStatus("");
    } finally {
      setIsComparing(false);
    }
  }

  const changedPages =
    result?.pages.filter((page) => page.status === "changed").length ?? 0;

  

return (
  <section className="compare-pdf-workspace">
    {!originalFile && !updatedFile && (
      <div className="compare-pdf-initial-header">
        {header}
      </div>
    )}

    <div className="compare-pdf-upload-grid">
      <article className={`compare-pdf-file-card ${originalFile ? "has-file" : "is-empty"}`}>
        <div className="compare-pdf-file-card-heading">
          <span className="compare-pdf-file-step">01</span>
          <h3>{t("comparePdf.originalPdf")}</h3>
        </div>

        {originalFile ? (
          <div className="compare-pdf-selected-file">
            <p className="compare-pdf-file-name" title={originalFile.name}>
              {originalFile.name}
            </p>
            <p className="compare-pdf-file-size">
              {(originalFile.size / (1024 * 1024)).toFixed(2)} MB
            </p>
            <div className="compare-pdf-file-actions">
              <button
                type="button"
                className="compare-pdf-secondary-button"
                onClick={() => originalInputRef.current?.click()}
                disabled={isComparing}
              >
                {t("comparePdf.replace")}
              </button>
              <button
                type="button"
                className="compare-pdf-text-button"
                onClick={() => {
                  setOriginalFile(null);
                  setResult(null);
                  setError("");
                  setStatus("");
                  setReplaceTarget(null);
                }}
                disabled={isComparing}
              >
                {t("comparePdf.remove")}
              </button>
            </div>
          </div>
        ) : null}

        <div style={{ display: originalFile ? "none" : undefined }}>
          <GlobalToolUploadArea
            wrapperClassName="clean-upload-area ff-global-upload-frame"
            inputRef={originalInputRef}
            accept=".pdf,application/pdf"
            multiple={false}
            emptyState
            instructionText={t("comparePdf.uploadInstruction")}
            triggerLabel={t("comparePdf.uploadOriginal")}
            showTrigger
            showHelper={false}
            disabled={isComparing}
            onChange={(event) => {
              selectFile(event.currentTarget.files?.[0], setOriginalFile);
              event.currentTarget.value = "";
              setReplaceTarget(null);
            }}
            onFilesDrop={(files) => {
              if (files.length > 0) {
                selectFile(files[0], setOriginalFile);
                setReplaceTarget(null);
              }
            }}
          />
        </div>

        {originalFile && (
          <div style={{ display: "none" }}>
            <GlobalToolUploadArea
              inputRef={originalInputRef}
              accept=".pdf,application/pdf"
              multiple={false}
              showTrigger={false}
              showHelper={false}
              disabled={isComparing}
              onChange={(event) => {
                selectFile(event.currentTarget.files?.[0], setOriginalFile);
                event.currentTarget.value = "";
                setReplaceTarget(null);
              }}
              onFilesDrop={(files) => {
                if (files.length > 0) {
                  selectFile(files[0], setOriginalFile);
                  setReplaceTarget(null);
                }
              }} wrapperClassName="ff-global-upload-frame"
            />
          </div>
        )}
      </article>

      <article className={`compare-pdf-file-card ${updatedFile ? "has-file" : "is-empty"}`}>
        <div className="compare-pdf-file-card-heading">
          <span className="compare-pdf-file-step">02</span>
          <h3>{t("comparePdf.updatedPdf")}</h3>
        </div>

        {updatedFile ? (
          <div className="compare-pdf-selected-file">
            <p className="compare-pdf-file-name" title={updatedFile.name}>
              {updatedFile.name}
            </p>
            <p className="compare-pdf-file-size">
              {(updatedFile.size / (1024 * 1024)).toFixed(2)} MB
            </p>
            <div className="compare-pdf-file-actions">
              <button
                type="button"
                className="compare-pdf-secondary-button"
                onClick={() => updatedInputRef.current?.click()}
                disabled={isComparing}
              >
                {t("comparePdf.replace")}
              </button>
              <button
                type="button"
                className="compare-pdf-text-button"
                onClick={() => {
                  setUpdatedFile(null);
                  setResult(null);
                  setError("");
                  setStatus("");
                  setReplaceTarget(null);
                }}
                disabled={isComparing}
              >
                {t("comparePdf.remove")}
              </button>
            </div>
          </div>
        ) : null}

        <div style={{ display: updatedFile ? "none" : undefined }}>
          <GlobalToolUploadArea
            wrapperClassName="clean-upload-area ff-global-upload-frame"
            inputRef={updatedInputRef}
            accept=".pdf,application/pdf"
            multiple={false}
            emptyState
            instructionText={t("comparePdf.uploadInstruction")}
            triggerLabel={t("comparePdf.uploadUpdated")}
            showTrigger
             registerForGlobalHandoff={false}
            showHelper={false}
            disabled={isComparing}
            onChange={(event) => {
              selectFile(event.currentTarget.files?.[0], setUpdatedFile);
              event.currentTarget.value = "";
              setReplaceTarget(null);
            }}
            onFilesDrop={(files) => {
              if (files.length > 0) {
                selectFile(files[0], setUpdatedFile);
                setReplaceTarget(null);
              }
            }}
          />
        </div>

        {updatedFile && (
          <div style={{ display: "none" }}>
            <GlobalToolUploadArea
              inputRef={updatedInputRef}
              accept=".pdf,application/pdf"
              multiple={false}
              showTrigger={false}
              showHelper={false}
              disabled={isComparing}
              onChange={(event) => {
                selectFile(event.currentTarget.files?.[0], setUpdatedFile);
                event.currentTarget.value = "";
                setReplaceTarget(null);
              }}
              onFilesDrop={(files) => {
                if (files.length > 0) {
                  selectFile(files[0], setUpdatedFile);
                  setReplaceTarget(null);
                }
              }} wrapperClassName="ff-global-upload-frame"
            />
          </div>
        )}
      </article>
    </div>

    {replaceTarget === "choose" && originalFile && updatedFile && (
      <div
        className="compare-pdf-replace-choice"
        role="group"
        aria-label={t("comparePdf.chooseReplace")}
      >
        <span>{t("comparePdf.chooseReplace")}</span>
        <button
          type="button"
          className="compare-pdf-secondary-button"
          onClick={() => {
            setReplaceTarget(null);
            originalInputRef.current?.click();
          }}
          disabled={isComparing}
        >
          {t("comparePdf.originalPdf")}
        </button>
        <button
          type="button"
          className="compare-pdf-secondary-button"
          onClick={() => {
            setReplaceTarget(null);
            updatedInputRef.current?.click();
          }}
          disabled={isComparing}
        >
          {t("comparePdf.updatedPdf")}
        </button>
        <button
          type="button"
          className="compare-pdf-text-button"
          onClick={() => setReplaceTarget(null)}
        >
          {t("comparePdf.cancel")}
        </button>
      </div>
    )}

    <p className="compare-pdf-privacy-note">
      {t("comparePdf.privacyNotice")}
    </p>

    <div className="compare-pdf-action">
      <button
        type="button"
        className="compare-pdf-button"
        onClick={comparePdfs}
        disabled={!originalFile || !updatedFile || isComparing}
      >
        {isComparing
          ? t("comparePdf.comparing")
          : t("comparePdf.compare")}
      </button>
    </div>

    {status && (
      <p className="compare-pdf-status" role="status">
        {status}
      </p>
    )}

    {error && (
      <p className="compare-pdf-error" role="alert">
        {error}
      </p>
    )}

    {result && (
      <div className="compare-pdf-results" aria-live="polite">
        <h3>{t("comparePdf.results")}</h3>

        <div className="compare-pdf-summary">
          <div>
            <strong>{result.addedCount}</strong>
            <span>{t("comparePdf.addedLines")}</span>
          </div>
          <div>
            <strong>{result.removedCount}</strong>
            <span>{t("comparePdf.removedLines")}</span>
          </div>
          <div>
            <strong>{changedPages}</strong>
            <span>{t("comparePdf.changedPages")}</span>
          </div>
        </div>

        <p className="compare-pdf-page-count">
          {t("comparePdf.pageCount", {
            originalPages: result.originalPages,
            updatedPages: result.updatedPages,
          })}
        </p>

        {result.unavailableCount > 0 && (
          <p className="compare-pdf-warning">
            {t("comparePdf.unavailablePages", {
              unavailableCount: result.unavailableCount,
            })}
          </p>
        )}

        <div className="compare-pdf-page-list">
          {result.pages.map((page) => (
            <article className="compare-pdf-page-result" key={page.pageNumber}>
              <div className="compare-pdf-page-heading">
                <h4>
                  {t("comparePdf.pageLabel", {
                    pageNumber: page.pageNumber,
                  })}
                </h4>
                <span className={`compare-pdf-page-status is-${page.status}`}>
                  {page.status === "changed"
                    ? t("comparePdf.changesFound")
                    : page.status === "unchanged"
                      ? t("comparePdf.noChanges")
                      : page.status === "unavailable"
                        ? t("comparePdf.textUnavailable")
                        : page.status === "original-only"
                          ? t("comparePdf.originalOnly")
                          : t("comparePdf.updatedOnly")}
                </span>
              </div>

              {page.message && (
                <p className="compare-pdf-page-message">{page.message}</p>
              )}

              {page.removed.length > 0 && (
                <div className="compare-pdf-difference is-removed">
                  <h5>{t("comparePdf.removed")}</h5>
                  <ul>
                    {page.removed.map((line, index) => (
                      <li key={`${index}-${line}`}>{line}</li>
                    ))}
                  </ul>
                </div>
              )}

              {page.added.length > 0 && (
                <div className="compare-pdf-difference is-added">
                  <h5>{t("comparePdf.added")}</h5>
                  <ul>
                    {page.added.map((line, index) => (
                      <li key={`${index}-${line}`}>{line}</li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>

        <p className="compare-pdf-disclaimer">
          {t("comparePdf.disclaimer")}
        </p>
      </div>
    )}

    {toolContent && (
  <div className="tool-explanatory-illustration">
    <img
      src="/images/explanatory-illustration/compare-pdf-illustration.png"
      alt="Illustration showing two PDF documents being compared"
      loading="lazy"
    />
  </div>
)}
<ToolExplanation content={toolContent} />
    <RelatedToolsSection items={relatedTools} />
  </section>
);


}