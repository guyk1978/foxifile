"use client";

import { useState } from "react";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import {
  compareTextLines,
  formatDiffResult,
  type DiffResult,
} from "./compareTextLines";
import styles from "./TextDiffCheckerWorkspace.module.css";

export default function TextDiffCheckerWorkspace() {
  const { t, direction, language } = useLocalization();
  const toolContent = getToolContent(language, "text-diff-checker");
  const [original, setOriginal] = useState("");
  const [modified, setModified] = useState("");
  const [ignoreWhitespace, setIgnoreWhitespace] = useState(true);
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [result, setResult] = useState<DiffResult | null>(null);
  const [status, setStatus] = useState("");

  const handleCompare = () => {
    try {
      const nextResult = compareTextLines(original, modified, {
        ignoreWhitespace,
        caseSensitive,
      });
      setResult(nextResult);
      setStatus(t("textDiffChecker.compareSuccess"));
    } catch {
      setResult(null);
      setStatus(t("textDiffChecker.tooLarge"));
    }
  };

  const handleCopy = async () => {
    if (!result) return;

    try {
      await navigator.clipboard.writeText(formatDiffResult(result));
      setStatus(t("textDiffChecker.copySuccess"));
    } catch {
      setStatus(t("textDiffChecker.copyError"));
    }
  };

  const handleDownload = () => {
    if (!result) return;

    const blob = new Blob([formatDiffResult(result)], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "text-diff.txt";
    link.click();
    URL.revokeObjectURL(url);
    setStatus(t("textDiffChecker.downloadSuccess"));
  };

  const handleClear = () => {
    setOriginal("");
    setModified("");
    setResult(null);
    setStatus(t("textDiffChecker.clearSuccess"));
  };

  return (
    <div className={styles.workspace} dir={direction}>

      <div className={styles.editorGrid}>
        <section className={styles.panel}>
          <label className={styles.panelTitle} htmlFor="text-diff-original">
            {t("textDiffChecker.originalLabel")}
          </label>
          <textarea
            id="text-diff-original"
            className={styles.textarea}
            value={original}
            onChange={(event) => setOriginal(event.target.value)}
            placeholder={t("textDiffChecker.originalPlaceholder")}
            spellCheck={false}
          />
        </section>

        <section className={styles.panel}>
          <label className={styles.panelTitle} htmlFor="text-diff-modified">
            {t("textDiffChecker.modifiedLabel")}
          </label>
          <textarea
            id="text-diff-modified"
            className={styles.textarea}
            value={modified}
            onChange={(event) => setModified(event.target.value)}
            placeholder={t("textDiffChecker.modifiedPlaceholder")}
            spellCheck={false}
          />
        </section>
      </div>

      <div className={styles.options}>
        <label className={styles.checkOption}>
          <input
            type="checkbox"
            checked={ignoreWhitespace}
            onChange={(event) => setIgnoreWhitespace(event.target.checked)}
          />
          {t("textDiffChecker.ignoreWhitespace")}
        </label>
        <label className={styles.checkOption}>
          <input
            type="checkbox"
            checked={caseSensitive}
            onChange={(event) => setCaseSensitive(event.target.checked)}
          />
          {t("textDiffChecker.caseSensitive")}
        </label>
      </div>

      <div className={styles.actions}>
        <button
          className={styles.primaryButton}
          onClick={handleCompare}
          disabled={!original && !modified}
        >
          {t("textDiffChecker.compare")}
        </button>
        <button
          className={styles.secondaryButton}
          onClick={handleCopy}
          disabled={!result}
        >
          {t("textDiffChecker.copy")}
        </button>
        <button
          className={styles.secondaryButton}
          onClick={handleDownload}
          disabled={!result}
        >
          {t("textDiffChecker.download")}
        </button>
        <button
          className={styles.secondaryButton}
          onClick={handleClear}
          disabled={!original && !modified && !result}
        >
          {t("textDiffChecker.clear")}
        </button>
      </div>

      {result && (
        <>
          <div className={styles.stats} aria-live="polite">
            <div className={styles.stat}>
              <span>{t("textDiffChecker.added")}</span>
              <strong>{result.added}</strong>
            </div>
            <div className={styles.stat}>
              <span>{t("textDiffChecker.removed")}</span>
              <strong>{result.removed}</strong>
            </div>
            <div className={styles.stat}>
              <span>{t("textDiffChecker.unchanged")}</span>
              <strong>{result.unchanged}</strong>
            </div>
          </div>

          <section className={styles.resultPanel}>
            <h3 className={styles.resultTitle}>
              {t("textDiffChecker.resultTitle")}
            </h3>
            <div className={styles.diffList}>
              {result.lines.map((line, index) => (
                <div
                  className={`${styles.diffLine} ${styles[line.type]}`}
                  key={`${line.type}-${index}`}
                >
                  <span className={styles.marker} aria-hidden="true">
                    {line.type === "added" ? "+" : line.type === "removed" ? "−" : " "}
                  </span>
                  <pre>{line.text || " "}</pre>
                </div>
              ))}
              {result.lines.length === 0 && (
                <p className={styles.emptyResult}>
                  {t("textDiffChecker.noChanges")}
                </p>
              )}
            </div>
          </section>
        </>
      )}

      {status && <p className={styles.status} role="status">{status}</p>}
      <div className="tool-explanatory-illustration">
  <img
    src="/images/explanatory-illustration/text-diff-checker-illustration.png"
    alt="Visual explanation of comparing original and modified text"
    loading="lazy"
    decoding="async"
  />
</div><ToolExplanation content={toolContent} />
    </div>
  );
}