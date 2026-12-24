
"use client";

import { useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import styles from "./MarkdownEditorWorkspace.module.css";
import {
  createMarkdownInsertion,
  downloadMarkdown,
  markdownExample,
  prefixSelectedLines,
} from "./markdownUtils";

type ViewMode = "editor" | "preview";

export default function MarkdownEditorWorkspace() {
  const { t, direction, language } = useLocalization();
  const toolContent = getToolContent(language, "markdown-editor");
  const [markdown, setMarkdown] = useState(markdownExample);
  const [view, setView] = useState<ViewMode>("editor");
  const [status, setStatus] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function insertMarkup(
    before: string,
    after = "",
    placeholder = t("markdownEditor.placeholderText")
  ) {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const result = createMarkdownInsertion(
      markdown,
      textarea.selectionStart,
      textarea.selectionEnd,
      before,
      after,
      placeholder
    );

    setMarkdown(result.value);
    setStatus("");

    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(
        result.selectionStart,
        result.selectionEnd
      );
    });
  }

  function insertLinePrefix(prefix: string) {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const result = prefixSelectedLines(
      markdown,
      textarea.selectionStart,
      textarea.selectionEnd,
      prefix
    );

    setMarkdown(result.value);
    setStatus("");

    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(
        result.selectionStart,
        result.selectionEnd
      );
    });
  }

  async function copyMarkdown() {
    try {
      await navigator.clipboard.writeText(markdown);
      setStatus(t("markdownEditor.copySuccess"));
    } catch {
      setStatus(t("markdownEditor.copyError"));
    }
  }

  function clearDocument() {
    setMarkdown("");
    setStatus(t("markdownEditor.clearSuccess"));
    textareaRef.current?.focus();
  }

  function loadExample() {
    setMarkdown(markdownExample);
    setStatus(t("markdownEditor.exampleLoaded"));
    setView("editor");
  }

  const toolbarItems = [
    {
      label: "H1",
      action: () =>
        insertMarkup("# ", "", t("markdownEditor.headingPlaceholder")),
    },
    {
      label: "H2",
      action: () =>
        insertMarkup("## ", "", t("markdownEditor.headingPlaceholder")),
    },
    {
      label: "H3",
      action: () =>
        insertMarkup("### ", "", t("markdownEditor.headingPlaceholder")),
    },
    {
      label: "B",
      title: "markdownEditor.bold",
      action: () => insertMarkup("**", "**"),
    },
    {
      label: "I",
      title: "markdownEditor.italic",
      action: () => insertMarkup("*", "*"),
    },
    {
      label: "S",
      title: "markdownEditor.strikethrough",
      action: () => insertMarkup("~~", "~~"),
    },
    {
      label: "Link",
      title: "markdownEditor.link",
      action: () =>
        insertMarkup(
          "[",
          "](https://example.com)",
          t("markdownEditor.linkTextPlaceholder")
        ),
    },
    {
      label: "Image",
      title: "markdownEditor.image",
      action: () =>
        insertMarkup(
          "![",
          "](https://example.com/image.png)",
          t("markdownEditor.imageAltPlaceholder")
        ),
    },
    {
      label: "Code",
      title: "markdownEditor.inlineCode",
      action: () =>
        insertMarkup("`", "`", t("markdownEditor.codePlaceholder")),
    },
    {
      label: "Code block",
      title: "markdownEditor.codeBlock",
      action: () =>
        insertMarkup(
          "\n```\n",
          "\n```\n",
          t("markdownEditor.codePlaceholder")
        ),
    },
    {
      label: "Quote",
      title: "markdownEditor.blockquote",
      action: () => insertLinePrefix("> "),
    },
    {
      label: "• List",
      title: "markdownEditor.bulletList",
      action: () => insertLinePrefix("- "),
    },
    {
      label: "1. List",
      title: "markdownEditor.numberedList",
      action: () => insertLinePrefix("1. "),
    },
    {
      label: "Task",
      title: "markdownEditor.taskList",
      action: () => insertLinePrefix("- [ ] "),
    },
    {
      label: "—",
      title: "markdownEditor.horizontalRule",
      action: () => insertMarkup("\n---\n", "", ""),
    },
  ];

  return (
    <section className={styles.workspace} dir={direction}>
      <div className={styles.toolbar}>
        <div
          className={styles.formatActions}
          aria-label={t("markdownEditor.formatting")}
        >
          {toolbarItems.map((item, index) => (
            <button
              key={`${item.label}-${index}`}
              type="button"
              className={styles.formatButton}
              title={item.title ? t(item.title) : item.label}
              aria-label={item.title ? t(item.title) : item.label}
              onMouseDown={(event) => event.preventDefault()}
              onClick={item.action}
            >
              {item.title ? t(item.title) : item.label}
            </button>
          ))}
        </div>

        <div className={styles.documentActions}>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={loadExample}
          >
            {t("markdownEditor.loadExample")}
          </button>

          <button
            type="button"
            className={styles.secondaryButton}
            onClick={copyMarkdown}
          >
            {t("markdownEditor.copyMarkdown")}
          </button>

          <button
            type="button"
            className={styles.primaryButton}
            onClick={() => {
              downloadMarkdown(markdown);
              setStatus(t("markdownEditor.downloadSuccess"));
            }}
          >
            {t("markdownEditor.download")}
          </button>

          <button
            type="button"
            className={styles.secondaryButton}
            onClick={clearDocument}
          >
            {t("markdownEditor.clear")}
          </button>
        </div>
      </div>

      {status && (
        <p className={styles.status} role="status">
          {status}
        </p>
      )}

      <div className={styles.mobileTabs}>
        <button
          type="button"
          className={view === "editor" ? styles.activeTab : styles.tab}
          onClick={() => setView("editor")}
        >
          {t("markdownEditor.editor")}
        </button>

        <button
          type="button"
          className={view === "preview" ? styles.activeTab : styles.tab}
          onClick={() => setView("preview")}
        >
          {t("markdownEditor.preview")}
        </button>
      </div>

      <div className={styles.editorGrid}>
        <section
          className={`${styles.panel} ${
            view === "editor" ? styles.mobileVisible : styles.mobileHidden
          }`}
        >
          <div className={styles.panelHeader}>
            <h2>{t("markdownEditor.editor")}</h2>
            <span>{t("markdownEditor.markdownSource")}</span>
          </div>

          <textarea
            ref={textareaRef}
            className={styles.editor}
            value={markdown}
            onChange={(event) => {
              setMarkdown(event.target.value);
              setStatus("");
            }}
            placeholder={t("markdownEditor.placeholder")}
            spellCheck={false}
            dir="auto"
            aria-label={t("markdownEditor.editor")}
          />
        </section>

        <section
          className={`${styles.panel} ${
            view === "preview" ? styles.mobileVisible : styles.mobileHidden
          }`}
        >
          <div className={styles.panelHeader}>
            <h2>{t("markdownEditor.preview")}</h2>
            <span>{t("markdownEditor.livePreview")}</span>
          </div>

          <div className={styles.preview} dir="auto">
            {markdown.trim() ? (
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeSanitize]}
              >
                {markdown}
              </ReactMarkdown>
            ) : (
              <p className={styles.emptyState}>
                {t("markdownEditor.emptyPreview")}
              </p>
            )}
          </div>
        </section>
      </div>
    <div className="tool-explanatory-illustration">
  <img
    src="/images/explanatory-illustration/markdown-editor-illustration.png"
    alt="Visual explanation of writing Markdown and viewing its formatted preview"
    loading="lazy"
    decoding="async"
  />
</div><ToolExplanation content={toolContent} />
    </section>
  );
}