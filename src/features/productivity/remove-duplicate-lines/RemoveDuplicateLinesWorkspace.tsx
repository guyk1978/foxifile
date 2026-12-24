"use client";

import { useMemo, useState } from "react";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import { removeDuplicateLines } from "./removeDuplicateLines";
import styles from "./RemoveDuplicateLinesWorkspace.module.css";

export default function RemoveDuplicateLinesWorkspace() {
  const { t, direction, language } = useLocalization();
  const toolContent = getToolContent(language, "remove-duplicate-lines");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [keep, setKeep] = useState<"first" | "last">("first");
  const [ignoreWhitespace, setIgnoreWhitespace] = useState(true);
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [removeEmpty, setRemoveEmpty] = useState(false);
  const [status, setStatus] = useState("");

  const result = useMemo(
    () =>
      removeDuplicateLines(input, {
        keep,
        ignoreWhitespace,
        caseSensitive,
        removeEmpty,
      }),
    [input, keep, ignoreWhitespace, caseSensitive, removeEmpty]
  );

  const handleRemove = () => {
    setOutput(result.output);
    setStatus(t("removeDuplicateLines.success"));
  };

  const handleCopy = async () => {
    if (!output) return;

    try {
      await navigator.clipboard.writeText(output);
      setStatus(t("removeDuplicateLines.copySuccess"));
    } catch {
      setStatus(t("removeDuplicateLines.copyError"));
    }
  };

  const handleDownload = () => {
    if (!output) return;

    const blob = new Blob([output], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "duplicate-lines-removed.txt";
    link.click();
    URL.revokeObjectURL(url);
    setStatus(t("removeDuplicateLines.downloadSuccess"));
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setStatus(t("removeDuplicateLines.clearSuccess"));
  };

  return (
    <div className={styles.workspace} dir={direction}>

      <div className={styles.options}>
        <div className={styles.optionGroup}>
          <span className={styles.optionTitle}>{t("removeDuplicateLines.keepLabel")}</span>
          <label className={styles.radioOption}>
            <input
              type="radio"
              name="duplicate-keep"
              checked={keep === "first"}
              onChange={() => setKeep("first")}
            />
            {t("removeDuplicateLines.keepFirst")}
          </label>
          <label className={styles.radioOption}>
            <input
              type="radio"
              name="duplicate-keep"
              checked={keep === "last"}
              onChange={() => setKeep("last")}
            />
            {t("removeDuplicateLines.keepLast")}
          </label>
        </div>

        <div className={styles.checkOptions}>
          <label className={styles.checkOption}>
            <input
              type="checkbox"
              checked={ignoreWhitespace}
              onChange={(event) => setIgnoreWhitespace(event.target.checked)}
            />
            {t("removeDuplicateLines.ignoreWhitespace")}
          </label>
          <label className={styles.checkOption}>
            <input
              type="checkbox"
              checked={caseSensitive}
              onChange={(event) => setCaseSensitive(event.target.checked)}
            />
            {t("removeDuplicateLines.caseSensitive")}
          </label>
          <label className={styles.checkOption}>
            <input
              type="checkbox"
              checked={removeEmpty}
              onChange={(event) => setRemoveEmpty(event.target.checked)}
            />
            {t("removeDuplicateLines.removeEmpty")}
          </label>
        </div>
      </div>

      <div className={styles.editorGrid}>
        <section className={styles.panel}>
          <label className={styles.panelTitle} htmlFor="duplicate-lines-input">
            {t("removeDuplicateLines.inputLabel")}
          </label>
          <textarea
            id="duplicate-lines-input"
            className={styles.textarea}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={t("removeDuplicateLines.inputPlaceholder")}
            spellCheck={false}
          />
        </section>

        <section className={styles.panel}>
          <label className={styles.panelTitle} htmlFor="duplicate-lines-output">
            {t("removeDuplicateLines.outputLabel")}
          </label>
          <textarea
            id="duplicate-lines-output"
            className={styles.textarea}
            value={output}
            onChange={(event) => setOutput(event.target.value)}
            placeholder={t("removeDuplicateLines.outputPlaceholder")}
            spellCheck={false}
          />
        </section>
      </div>

      <div className={styles.actions}>
        <button className={styles.primaryButton} onClick={handleRemove} disabled={!input}>
          {t("removeDuplicateLines.removeButton")}
        </button>
        <button className={styles.secondaryButton} onClick={handleCopy} disabled={!output}>
          {t("removeDuplicateLines.copy")}
        </button>
        <button className={styles.secondaryButton} onClick={handleDownload} disabled={!output}>
          {t("removeDuplicateLines.download")}
        </button>
        <button className={styles.secondaryButton} onClick={handleClear} disabled={!input && !output}>
          {t("removeDuplicateLines.clear")}
        </button>
      </div>

      <div className={styles.stats} aria-live="polite">
        <div className={styles.stat}>
          <span>{t("removeDuplicateLines.originalLines")}</span>
          <strong>{result.originalLines}</strong>
        </div>
        <div className={styles.stat}>
          <span>{t("removeDuplicateLines.outputLines")}</span>
          <strong>{output ? output.split("\n").length : 0}</strong>
        </div>
        <div className={styles.stat}>
          <span>{t("removeDuplicateLines.duplicatesRemoved")}</span>
          <strong>{output ? result.duplicatesRemoved : 0}</strong>
        </div>
      </div>

      {status && <p className={styles.status} role="status">{status}</p>}
      <div className="tool-explanatory-illustration">
  <img
    src="/images/explanatory-illustration/remove-duplicate-lines-illustration.png"
    alt="Visual explanation of removing duplicate text lines"
    loading="lazy"
    decoding="async"
  />
</div>
<ToolExplanation content={toolContent} />
    </div>
  );
}