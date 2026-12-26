"use client";

import { useMemo, useState } from "react";
import styles from "./FindReplaceTextWorkspace.module.css";
import {
  findTextMatches,
  replaceText,
} from "./replaceText";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";

export default function FindReplaceTextWorkspace() {
  const { t, direction, language } = useLocalization();
  const toolContent = getToolContent(language, "find-replace-text");

  const [source, setSource] = useState("");
  const [query, setQuery] = useState("");
  const [replacement, setReplacement] = useState("");
  const [matchCase, setMatchCase] = useState(false);
  const [wholeWordsOnly, setWholeWordsOnly] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [status, setStatus] = useState("");

  const options = useMemo(
    () => ({ matchCase, wholeWordsOnly }),
    [matchCase, wholeWordsOnly],
  );

  const matchCount = useMemo(
    () => findTextMatches(source, query, options),
    [source, query, options],
  );

  function invalidateResult() {
    setResult(null);
    setStatus("");
  }

  function handleReplaceAll() {
    if (!query || matchCount === 0) return;

    const updated = replaceText(source, query, replacement, options);
    setResult(updated.text);
    setStatus(
      t("findReplace.replaceSuccess").replace(
        "{count}",
        String(updated.count),
      ),
    );
  }

  async function handleCopy() {
    if (result === null) return;

    try {
      await navigator.clipboard.writeText(result);
      setStatus(t("findReplace.copySuccess"));
    } catch {
      setStatus(t("findReplace.copyError"));
    }
  }

  function handleClear() {
    setSource("");
    setQuery("");
    setReplacement("");
    setMatchCase(false);
    setWholeWordsOnly(false);
    setResult(null);
    setStatus(t("findReplace.clearSuccess"));
  }

  return (
    <section className={styles.workspace} dir={direction}>
      <div className={styles.editor}>
        <label className={styles.field}>
          <span className={styles.label}>
            {t("findReplace.originalLabel")}
          </span>
          <textarea
            className={styles.textarea}
            value={source}
            onChange={(event) => {
              setSource(event.target.value);
              invalidateResult();
            }}
            placeholder={t("findReplace.originalPlaceholder")}
            spellCheck={false}
          />
        </label>

        <div className={styles.controls}>
          <label className={styles.field}>
            <span className={styles.label}>
              {t("findReplace.findLabel")}
            </span>
            <input
              className={styles.input}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                invalidateResult();
              }}
              placeholder={t("findReplace.findPlaceholder")}
              dir="auto"
            />
          </label>

          <label className={styles.field}>
            <span className={styles.label}>
              {t("findReplace.replaceLabel")}
            </span>
            <input
              className={styles.input}
              value={replacement}
              onChange={(event) => {
                setReplacement(event.target.value);
                invalidateResult();
              }}
              placeholder={t("findReplace.replacePlaceholder")}
              dir="auto"
            />
          </label>

          <div className={styles.options}>
            <label className={styles.checkbox}>
              <input
                type="checkbox"
                checked={matchCase}
                onChange={(event) => {
                  setMatchCase(event.target.checked);
                  invalidateResult();
                }}
              />
              <span>{t("findReplace.matchCase")}</span>
            </label>

            <label className={styles.checkbox}>
              <input
                type="checkbox"
                checked={wholeWordsOnly}
                onChange={(event) => {
                  setWholeWordsOnly(event.target.checked);
                  invalidateResult();
                }}
              />
              <span>{t("findReplace.wholeWordsOnly")}</span>
            </label>
          </div>

          <div className={styles.matchInfo} aria-live="polite">
            {t("findReplace.matches").replace(
              "{count}",
              String(matchCount),
            )}
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.primaryButton}
              onClick={handleReplaceAll}
              disabled={!query || matchCount === 0}
            >
              {t("findReplace.replaceAll")}
            </button>

            <button
              type="button"
              className={styles.secondaryButton}
              onClick={handleClear}
              disabled={!source && !query && !replacement}
            >
              {t("findReplace.clearAll")}
            </button>
          </div>
        </div>

        <label className={styles.field}>
          <span className={styles.label}>
            {t("findReplace.resultLabel")}
          </span>
          <textarea
            className={styles.textarea}
            value={result ?? ""}
            readOnly
            placeholder={t("findReplace.resultPlaceholder")}
            spellCheck={false}
          />
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={handleCopy}
            disabled={result === null}
          >
            {t("findReplace.copyResult")}
          </button>
        </label>
      </div>

      {status && (
        <p className={styles.status} role="status">
          {status}
        </p>
      )}

      <div className="tool-explanatory-illustration">
        <img
          src="/images/explanatory-illustration/find-replace-text-illustration.png"
          alt="Find and replace text example"
        />
      </div>

      <ToolExplanation content={toolContent} />
    </section>
  );
}