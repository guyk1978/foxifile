"use client";

import { useMemo, useState } from "react";
import styles from "./WordCounterWorkspace.module.css";
import { analyzeText } from "./analyzeText";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";

export default function WordCounterWorkspace() {
  const { t, direction, language } = useLocalization();
  const toolContent = getToolContent(language, "word-counter");
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");

  const analysis = useMemo(() => analyzeText(text), [text]);

  const handlePaste = async () => {
    setStatus("");

    try {
      if (!navigator.clipboard?.readText) {
        setStatus(t("wordCounter.clipboardUnavailable"));
        return;
      }

      const pastedText = await navigator.clipboard.readText();
      setText((current) => current + pastedText);
      setStatus(t("wordCounter.pasteSuccess"));
    } catch {
      setStatus(t("wordCounter.pasteError"));
    }
  };

  const handleCopy = async () => {
    setStatus("");

    try {
      if (!navigator.clipboard?.writeText) {
        setStatus(t("wordCounter.clipboardUnavailable"));
        return;
      }

      await navigator.clipboard.writeText(text);
      setStatus(t("wordCounter.copySuccess"));
    } catch {
      setStatus(t("wordCounter.copyError"));
    }
  };

  const handleClear = () => {
    setText("");
    setStatus(t("wordCounter.clearSuccess"));
  };

  const statistics = [
    { key: "words", label: t("wordCounter.words"), value: analysis.words },
    {
      key: "characters",
      label: t("wordCounter.characters"),
      value: analysis.characters,
    },
    {
      key: "charactersWithoutSpaces",
      label: t("wordCounter.charactersWithoutSpaces"),
      value: analysis.charactersWithoutSpaces,
    },
    {
      key: "sentences",
      label: t("wordCounter.sentences"),
      value: analysis.sentences,
    },
    {
      key: "paragraphs",
      label: t("wordCounter.paragraphs"),
      value: analysis.paragraphs,
    },
    { key: "lines", label: t("wordCounter.lines"), value: analysis.lines },
    {
      key: "readingTime",
      label: t("wordCounter.readingTime"),
      value: `${analysis.readingMinutes} ${t("wordCounter.minutes")}`,
    },
    {
      key: "speakingTime",
      label: t("wordCounter.speakingTime"),
      value: `${analysis.speakingMinutes} ${t("wordCounter.minutes")}`,
    },
    {
      key: "averageWords",
      label: t("wordCounter.averageWordsPerSentence"),
      value: analysis.averageWordsPerSentence,
    },
    {
      key: "averageLength",
      label: t("wordCounter.averageWordLength"),
      value: analysis.averageWordLength,
    },
  ];

  return (
    <div className={styles.workspace} dir={direction}>
      <div className={styles.intro}>
        <h2 className={styles.title}>{t("wordCounter.title")}</h2>
        <p className={styles.description}>
          {t("wordCounter.description")}
        </p>
      </div>

      <div className={styles.layout}>
        <section className={styles.editorPanel}>
          <div className={styles.editorHeader}>
            <label className={styles.sectionTitle} htmlFor="word-counter-editor">
              {t("wordCounter.editorLabel")}
            </label>
            <span className={styles.liveLabel}>
              {t("wordCounter.liveAnalysis")}
            </span>
          </div>

          <textarea
            id="word-counter-editor"
            className={styles.textarea}
            value={text}
            onChange={(event) => {
              setText(event.target.value);
              setStatus("");
            }}
            placeholder={t("wordCounter.placeholder")}
            dir="auto"
            spellCheck={false}
          />

          <div className={styles.editorFooter}>
            <span className={styles.characterSummary}>
              {analysis.words} {t("wordCounter.words").toLowerCase()}
            </span>

            <div className={styles.actions}>
              <button
                type="button"
                className={styles.secondaryButton}
                onClick={handlePaste}
              >
                {t("wordCounter.paste")}
              </button>
              <button
                type="button"
                className={styles.secondaryButton}
                onClick={handleCopy}
                disabled={!text}
              >
                {t("wordCounter.copy")}
              </button>
              <button
                type="button"
                className={styles.clearButton}
                onClick={handleClear}
                disabled={!text}
              >
                {t("wordCounter.clear")}
              </button>
            </div>
          </div>

          <p className={styles.status} role="status" aria-live="polite">
            {status}
          </p>
        </section>

        <section className={styles.statisticsPanel}>
          <div className={styles.statisticsHeader}>
            <h3 className={styles.sectionTitle}>
              {t("wordCounter.statistics")}
            </h3>
            <span className={styles.liveLabel}>
              {t("wordCounter.updatingLive")}
            </span>
          </div>

          <div className={styles.statisticsGrid}>
            {statistics.map((item) => (
              <div className={styles.statCard} key={item.key}>
                <span className={styles.statLabel}>{item.label}</span>
                <strong className={styles.statValue}>{item.value}</strong>
              </div>
            ))}
          </div>

          <p className={styles.note}>
            {t("wordCounter.timeEstimateNote")}
          </p>
        </section>
      </div>
      <div className="tool-explanatory-illustration">
        <img
          src="/images/explanatory-illustration/word-counter-illustration.png"
          alt="Word count, character, sentence and paragraph statistics"
        />
      </div>
      <ToolExplanation content={toolContent} />
    </div>
  );
}