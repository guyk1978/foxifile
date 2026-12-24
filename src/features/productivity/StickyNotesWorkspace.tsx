
"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import styles from "./StickyNotesWorkspace.module.css";
import {
  deleteStickyNote,
  getStickyNotes,
  saveStickyNote,
} from "@/features/productivity/stickyNotesStorage";
import type { StickyNote } from "@/features/productivity/stickyNotesStorage";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";

type NoteDraft = {
  id: string;
  number: string;
  title: string;
  content: string;
  color: string;
  tags: string;
  image: Blob | null;
  createdAt: string;
  order: number;
  direction: "ltr" | "rtl";
};

const NOTE_COLORS = [
  "#F7D774",
  "#F4A989",
  "#E9A7C7",
  "#B8A6E3",
  "#9BC9E8",
  "#9BCFB5",
  "#D5D9DF",
  "#F1E8D8",
];

function createDraft(note?: StickyNote, order = 0): NoteDraft {
  return {
    id: note?.id ?? crypto.randomUUID(),
    number: String(note?.number ?? (order + 1)),
    title: note?.title ?? "",
    content: note?.content ?? "",
    color: note?.color ?? NOTE_COLORS[0],
    tags: note?.tags.join(", ") ?? "",
    image: note?.image ?? null,
    createdAt: note?.createdAt ?? new Date().toISOString(),
    order: note?.order ?? order,
    direction: note?.direction ?? "ltr",
  };
}

function draftToNote(draft: NoteDraft, updatedAt: string): StickyNote {
  return {
    id: draft.id,
    number: Math.max(1, Number.parseInt(draft.number, 10) || 1),
    title: draft.title.trim(),
    content: draft.content,
    color: draft.color,
    tags: [...new Set(
      draft.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
    )],
    image: draft.image,
    createdAt: draft.createdAt,
    updatedAt,
    order: draft.order,
    direction: draft.direction,
  };
}

function formatDate(value: string, language: string) {
  return new Intl.DateTimeFormat(language, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export default function StickyNotesWorkspace() {
  const { language, t } = useLocalization();
  const direction = language === "he" ? "rtl" : "ltr";
  const toolContent = getToolContent(language, "sticky-notes");
  const [notes, setNotes] = useState<StickyNote[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draft, setDraft] = useState<NoteDraft | null>(null);
  const [newDraft, setNewDraft] = useState<NoteDraft | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const newImageInputRef = useRef<HTMLInputElement>(null);

  function localizeError(
    reason: unknown,
    fallback:
      | "errorLoadNotes"
      | "errorSaveNote"
      | "errorDeleteNote"
      | "errorSaveOrder",
  ) {
    const reasonMessage = reason instanceof Error ? reason.message : "";

    switch (reasonMessage) {
      case "IndexedDB is not available in this browser.":
        return t("stickyNotes.storageIndexedDbUnavailable");
      case "Could not open the notes database.":
        return t("stickyNotes.storageOpenDatabase");
      case "The notes database is blocked by another open connection.":
        return t("stickyNotes.storageDatabaseBlocked");
      case "Could not load sticky notes.":
        return t("stickyNotes.storageLoadNotes");
      case "Could not save the sticky note.":
        return t("stickyNotes.storageSaveNote");
      case "Saving the sticky note was aborted.":
        return t("stickyNotes.storageSaveNoteAborted");
      case "Could not delete the sticky note.":
        return t("stickyNotes.storageDeleteNote");
      case "Deleting the sticky note was aborted.":
        return t("stickyNotes.storageDeleteNoteAborted");
      default:
        return t(`stickyNotes.${fallback}`);
    }
  }

  useEffect(() => {
    let active = true;

    getStickyNotes()
      .then((items) => {
        if (active) setNotes(items);
      })
      .catch((reason: unknown) => {
        if (active) setError(localizeError(reason, "errorLoadNotes"));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const selectedNote = notes.find((note) => note.id === selectedId) ?? null;
  const activeImage = draft?.image ?? newDraft?.image ?? null;
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!activeImage) {
      setImagePreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(activeImage);
    setImagePreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [activeImage]);

  function openNote(note: StickyNote) {
    if (busy) return;
    setError("");
    setMessage("");
    setSelectedId(note.id);
    setDraft(createDraft(note));
    setNewDraft(null);
  }

  function startNewNote() {
    if (busy) return;
    setError("");
    setMessage("");
    setSelectedId(null);
    setDraft(null);
    setNewDraft(createDraft(undefined, notes.length));
  }

  function updateDraft(
    setter: React.Dispatch<React.SetStateAction<NoteDraft | null>>,
    field: keyof NoteDraft,
    value: string | Blob | null,
  ) {
    setter((current) => current ? { ...current, [field]: value } : current);
  }

  async function saveDraft(isNew: boolean) {
    const current = isNew ? newDraft : draft;
    if (!current || busy) return;

    if (!current.title.trim()) {
      setError(t("stickyNotes.validationTitle"));
      return;
    }

    setBusy(true);
    setError("");
    setMessage("");

    try {
      const saved = draftToNote(current, new Date().toISOString());
      await saveStickyNote(saved);

      setNotes((existing) => {
        const withoutCurrent = existing.filter((note) => note.id !== saved.id);
        return [...withoutCurrent, saved].sort((a, b) => a.order - b.order);
      });

      if (isNew) {
        setNewDraft(null);
        setSelectedId(saved.id);
        setDraft(createDraft(saved));
      } else {
        setDraft(createDraft(saved));
      }

      setMessage(t("stickyNotes.noteSaved"));
    } catch (reason) {
      setError(localizeError(reason, "errorSaveNote"));
    } finally {
      setBusy(false);
    }
  }

  async function removeNote() {
    if (!selectedNote || busy) return;
    if (!window.confirm(t("stickyNotes.confirmDelete"))) return;

    setBusy(true);
    setError("");

    try {
      await deleteStickyNote(selectedNote.id);
      setNotes((existing) => existing.filter((note) => note.id !== selectedNote.id));
      setSelectedId(null);
      setDraft(null);
      setMessage(t("stickyNotes.noteDeleted"));
    } catch (reason) {
      setError(localizeError(reason, "errorDeleteNote"));
    } finally {
      setBusy(false);
    }
  }

  async function handleImageChange(
    event: ChangeEvent<HTMLInputElement>,
    isNew: boolean,
  ) {
    const file = event.target.files?.[0] ?? null;
    event.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError(t("stickyNotes.validationImage"));
      return;
    }

    const setter = isNew ? setNewDraft : setDraft;
    setter((current) => current ? { ...current, image: file } : current);
    setError("");
  }

  async function copyNote() {
    if (!draft) return;
    const text = [draft.title, draft.content].filter(Boolean).join("\n\n");

    try {
      await navigator.clipboard.writeText(text);
      setMessage(t("stickyNotes.noteCopied"));
    } catch {
      setError(t("stickyNotes.clipboardUnavailable"));
    }
  }

  async function reorderNotes(targetId: string) {
    if (!draggedId || draggedId === targetId || busy) return;

    const reordered = [...notes];
    const from = reordered.findIndex((note) => note.id === draggedId);
    const to = reordered.findIndex((note) => note.id === targetId);
    if (from < 0 || to < 0) return;

    const [moved] = reordered.splice(from, 1);
    reordered.splice(to, 0, moved);

    const updated = reordered.map((note, index) => ({
      ...note,
      order: index,
    }));

    setNotes(updated);
    setDraggedId(null);

    try {
      await Promise.all(updated.map((note) => saveStickyNote(note)));
    } catch (reason) {
      setError(localizeError(reason, "errorSaveOrder"));
      getStickyNotes().then(setNotes).catch(() => undefined);
    }
  }

  function handleDragStart(event: DragEvent<HTMLButtonElement>, id: string) {
    setDraggedId(id);
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", id);
  }

  function handleDrop(event: DragEvent<HTMLButtonElement>, targetId: string) {
    event.preventDefault();
    void reorderNotes(targetId);
  }

  function renderEditor(current: NoteDraft, isNew: boolean) {
    const setter = isNew ? setNewDraft : setDraft;
    const imageInput = isNew ? newImageInputRef : imageInputRef;

    return (
      <section
        className={styles.editor}
        aria-label={t(isNew ? "stickyNotes.newEditor" : "stickyNotes.editor")}
      >
        <div className={styles.toolbar}>
          <button
            type="button"
            onClick={() =>
              updateDraft(
                setter,
                "direction",
                current.direction === "ltr" ? "rtl" : "ltr",
              )
            }
            disabled={busy}
          >
            {t("stickyNotes.textDirection", {
              direction: current.direction.toUpperCase(),
            })}
          </button>

          {!isNew && (
            <>
              <button type="button" onClick={() => void copyNote()} disabled={busy}>
                {t("stickyNotes.copyText")}
              </button>
              <button
                type="button"
                onClick={() => imageInput.current?.click()}
                disabled={busy}
              >
                {t("stickyNotes.addImage")}
              </button>
              <button
                type="button"
                onClick={() =>
                  setter((value) =>
                    value
                      ? {
                          ...value,
                          color:
                            NOTE_COLORS[
                              (NOTE_COLORS.indexOf(value.color) + 1) %
                                NOTE_COLORS.length
                            ],
                        }
                      : value,
                  )
                }
                disabled={busy}
              >
                {t("stickyNotes.changeColor")}
              </button>
              <label className={styles.number}>
                {t("stickyNotes.noteNumber")}
                <input
                  type="number"
                  min="1"
                  value={current.number}
                  onChange={(event) =>
                    updateDraft(setter, "number", event.target.value)
                  }
                />
              </label>
            </>
          )}

          {isNew && (
            <>
              <button
                type="button"
                onClick={() => imageInput.current?.click()}
              >
                {t("stickyNotes.addImage")}
              </button>
              <label className={styles.number}>
                {t("stickyNotes.noteNumber")}
                <input
                  type="number"
                  min="1"
                  value={current.number}
                  onChange={(event) =>
                    updateDraft(setter, "number", event.target.value)
                  }
                />
              </label>
            </>
          )}
        </div>

        <input
          ref={imageInput}
          className={styles.hiddenInput}
          type="file"
          accept="image/*"
          onChange={(event) => void handleImageChange(event, isNew)}
        />

        <label className={styles.fieldLabel}>
          {t("stickyNotes.titleLabel")}
          <input
            className={styles.titleInput}
            dir={current.direction}
            type="text"
            value={current.title}
            onChange={(event) =>
              updateDraft(setter, "title", event.target.value)
            }
            placeholder={t("stickyNotes.titlePlaceholder")}
            maxLength={200}
          />
        </label>

        <label className={styles.fieldLabel}>
          {t("stickyNotes.noteLabel")}
          <textarea
            className={styles.contentInput}
            dir={current.direction}
            value={current.content}
            onChange={(event) =>
              updateDraft(setter, "content", event.target.value)
            }
            placeholder={t("stickyNotes.contentPlaceholder")}
          />
        </label>

        {current.image && (
          <div className={styles.imagePreview}>
            <img
              src={imagePreviewUrl ?? undefined}
              alt={t("stickyNotes.attachmentAlt")}
            />
            <button
              type="button"
              onClick={() => updateDraft(setter, "image", null)}
            >
              {t("stickyNotes.removeImage")}
            </button>
          </div>
        )}

        <label className={styles.fieldLabel}>
          {t("stickyNotes.tagsLabel")}
          <input
            type="text"
            value={current.tags}
            onChange={(event) =>
              updateDraft(setter, "tags", event.target.value)
            }
            placeholder={t("stickyNotes.tagsPlaceholder")}
          />
          <span className={styles.hint}>{t("stickyNotes.tagsHint")}</span>
        </label>

        <div
          className={styles.colorPicker}
          aria-label={t("stickyNotes.noteColor")}
        >
          {NOTE_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              className={
                current.color === color ? styles.isSelected : undefined
              }
              style={{ backgroundColor: color }}
              aria-label={t("stickyNotes.chooseColor", { color })}
              aria-pressed={current.color === color}
              onClick={() => updateDraft(setter, "color", color)}
            />
          ))}
        </div>

        {!isNew && (
          <p className={styles.created}>
            {t("stickyNotes.created", {
              date: formatDate(current.createdAt, language),
            })}
          </p>
        )}

        <div className={styles.editorActions}>
          {isNew ? (
            <>
              <button
                type="button"
                className={styles.secondary}
                onClick={() => setNewDraft(null)}
                disabled={busy}
              >
                {t("stickyNotes.cancel")}
              </button>
              <button
                type="button"
                onClick={() => void saveDraft(true)}
                disabled={busy}
              >
                {busy ? t("stickyNotes.saving") : t("stickyNotes.saveNote")}
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className={styles.danger}
                onClick={() => void removeNote()}
                disabled={busy}
              >
                {t("stickyNotes.deleteNote")}
              </button>
              <button
                type="button"
                onClick={() => void saveDraft(false)}
                disabled={busy}
              >
                {busy ? t("stickyNotes.saving") : t("stickyNotes.saveChanges")}
              </button>
            </>
          )}
        </div>
      </section>
    );
  }

  return (
    <div className={styles.workspace} dir={direction}>
      <div className={styles.layout}>
        <section
          className={styles.board}
          aria-label={t("stickyNotes.notesHeading")}
        >
          <div className={styles.sectionHeading}>
            <h2>{t("stickyNotes.notesHeading")}</h2>
            <span>{notes.length}</span>
          </div>

          {loading ? (
            <p className={styles.empty}>
              {t("stickyNotes.loadingNotes")}
            </p>
          ) : notes.length === 0 ? (
            <p className={styles.empty}>
              {t("stickyNotes.emptyNotes")}
            </p>
          ) : (
            <div className={styles.notesGrid}>
              {notes.map((note) => (
                <button
                  key={note.id}
                  type="button"
                  className={`${styles.noteCard}${
                    selectedId === note.id
                      ? ` ${styles.noteCardActive}`
                      : ""
                  }`}
                  style={{ backgroundColor: note.color }}
                  draggable
                  onDragStart={(event) => handleDragStart(event, note.id)}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => handleDrop(event, note.id)}
                  onDragEnd={() => setDraggedId(null)}
                  onClick={() => openNote(note)}
                  title={note.title}
                >
                  <span>
                    {note.title.length > 27
                      ? `${note.title.slice(0, 24)}...`
                      : note.title}
                  </span>
                </button>
              ))}
            </div>
          )}

          {selectedNote && draft && renderEditor(draft, false)}
        </section>

        <aside className={styles.createPanel}>
          <button
            type="button"
            className={styles.createButton}
            onClick={startNewNote}
            disabled={busy}
          >
            <span aria-hidden="true">+</span>
            {t("stickyNotes.createNote")}
          </button>
          {newDraft && renderEditor(newDraft, true)}
        </aside>
      </div>

      {error && (
        <p
          className={`${styles.feedback} ${styles.feedbackError}`}
          role="alert"
        >
          {error}
        </p>
      )}
      {message && (
        <p className={styles.feedback} role="status">
          {message}
        </p>
      )}
            <div className="tool-explanatory-illustration">
        <img
          src="/images/explanatory-illustration/sticky-notes-illustration.png"
          alt="Organize digital sticky notes, reminders, ideas and checklists"
        />
      </div>
<ToolExplanation content={toolContent} />
    </div>
  );
}
