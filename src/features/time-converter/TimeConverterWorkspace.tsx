"use client";

import styles from "./TimeConverterWorkspace.module.css";
import { useEffect, useMemo, useRef, useState } from "react";
import useLocalization from "../localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import {
  TIME_UNIT_CATEGORIES,
  TIME_UNITS,
  convertTime,
  formatTimeValue,
  getTimeUnit,
  type TimeUnitCategory,
} from "./timeUnits";
import {
  addRecentTimeConversion,
  deleteSavedTimeConversion,
  getRecentTimeConversions,
  getSavedTimeConversions,
  saveTimeConversion,
  type RecentTimeConversion,
  type SavedTimeConversion,
} from "./timeConverterStorage";

const SAVE_COLORS = ["#FFB36B", "#F4D06F", "#A8D5BA", "#9CC7E8", "#C6B4E5", "#F0A6A6"];

const TIME_STORAGE_ERROR_TRANSLATION_KEYS: Record<string, string> = {
  "IndexedDB is not available in this browser.": "timeConverter.storageIndexedDbUnavailable",
  "Could not open the time converter database.": "timeConverter.storageOpenDatabase",
  "The time converter database is blocked by another open connection.": "timeConverter.storageDatabaseBlocked",
  "Could not load saved conversions.": "timeConverter.storageLoadSaved",
  "Could not save the conversion.": "timeConverter.storageSaveSaved",
  "Saving the conversion was aborted.": "timeConverter.storageSaveAborted",
  "Could not delete the saved conversion.": "timeConverter.storageDeleteSaved",
  "Deleting the saved conversion was aborted.": "timeConverter.storageDeleteAborted",
  "Could not load recent conversions.": "timeConverter.storageLoadRecent",
  "Could not update recent conversions.": "timeConverter.storageUpdateRecent",
  "Updating recent conversions was aborted.": "timeConverter.storageUpdateRecentAborted",
};

function getLocalizedTimeErrorMessage(
  reason: unknown,
  fallbackKey: string,
  t: ReturnType<typeof useLocalization>["t"],
): string {
  if (reason instanceof Error) {
    const translationKey = TIME_STORAGE_ERROR_TRANSLATION_KEYS[reason.message];
    if (translationKey) return t(translationKey);
  }

  return t(fallbackKey);
}

type UnitPickerProps = {
  label: string;
  unitId: string;
  onChange: (unitId: string) => void;
};

function UnitPicker({ label, unitId, onChange }: UnitPickerProps) {
  const { t } = useLocalization();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<TimeUnitCategory | "All">("All");

  const selected = getTimeUnit(unitId);
  const unitNameKeys: Record<string, string> = {
    second: "timeConverter.unitSecond",
    minute: "timeConverter.unitMinute",
    hour: "timeConverter.unitHour",
    day: "timeConverter.unitDay",
    week: "timeConverter.unitWeek",
    month: "timeConverter.unitMonth",
    year: "timeConverter.unitYear",
    millisecond: "timeConverter.unitMillisecond",
    microsecond: "timeConverter.unitMicrosecond",
    decade: "timeConverter.unitDecade",
  };
  const categoryNameKeys: Record<TimeUnitCategory, string> = {
    Everyday: "timeConverter.categoryEveryday",
    Calendar: "timeConverter.categoryCalendar",
    "Small & Large": "timeConverter.categorySmallLarge",
  };
  const getUnitName = (id: string) => {
    const unit = getTimeUnit(id);
    return unit ? t(unitNameKeys[id] ?? "timeConverter.chooseUnit") : t("timeConverter.chooseUnit");
  };
  const getCategoryName = (value: TimeUnitCategory | "All") =>
    value === "All" ? t("timeConverter.allCategories") : t(categoryNameKeys[value]);

  const filteredUnits = useMemo(() => {
    const query = search.trim().toLowerCase();

    return TIME_UNITS.filter((unit) => {
      const matchesCategory = category === "All" || unit.category === category;
      const matchesSearch =
        !query ||
        getUnitName(unit.id).toLowerCase().includes(query) ||
        unit.name.toLowerCase().includes(query) ||
        unit.symbol.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [category, search, t]);

  return (
    <div className="weight-unit-picker">
      <span className="weight-field-label">{label}</span>
      <button
        type="button"
        className="weight-unit-trigger"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span>
          <strong>{selected?.symbol ?? t("timeConverter.selectUnit")}</strong>
          <small>{selected ? getUnitName(selected.id) : t("timeConverter.chooseUnit")}</small>
        </span>
        <span className="weight-chevron" aria-hidden="true">ג„</span>
      </button>

      {open && (
        <div className="weight-unit-menu">
          <input
            className="weight-unit-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t("timeConverter.searchUnits")}
            aria-label={t("timeConverter.searchDirection", { direction: label })}
            autoFocus
          />

          <div className="weight-unit-categories">
            <button
              type="button"
              className={category === "All" ? "is-active" : ""}
              onClick={() => setCategory("All")}
            >
              {t("timeConverter.allCategories")}
            </button>
            {TIME_UNIT_CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                className={category === item ? "is-active" : ""}
                onClick={() => setCategory(item)}
              >
                {getCategoryName(item)}
              </button>
            ))}
          </div>

          <div className="weight-unit-options">
            {filteredUnits.length === 0 ? (
              <p className="weight-no-units">{t("timeConverter.noMatchingUnits")}</p>
            ) : (
              filteredUnits.map((unit) => (
                <button
                  type="button"
                  key={unit.id}
                  className={unit.id === unitId ? "is-selected" : ""}
                  onClick={() => {
                    onChange(unit.id);
                    setOpen(false);
                    setSearch("");
                    setCategory("All");
                  }}
                >
                  <span>
                    <strong>{getUnitName(unit.id)}</strong>
                    <small>{getCategoryName(unit.category)}</small>
                  </span>
                  <b>{unit.symbol}</b>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function makeId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function parseTime(value: string): number | null {
  if (!value.trim()) return null;

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export default function TimeConverterWorkspace() {
  const { t, language, direction } = useLocalization();
  const toolContent = getToolContent(language, "time-converter");
  const localizationRef = useRef(t);
  useEffect(() => {
    localizationRef.current = t;
  }, [t]);

  const [fromUnitId, setFromUnitId] = useState("hour");
  const [toUnitId, setToUnitId] = useState("minute");
  const [fromValue, setFromValue] = useState("1");
  const [toValue, setToValue] = useState("60");
  const [activeSide, setActiveSide] = useState<"from" | "to">("from");

  const [saved, setSaved] = useState<SavedTimeConversion[]>([]);
  const [recent, setRecent] = useState<RecentTimeConversion[]>([]);
  const [saveName, setSaveName] = useState("");
  const [saveColor, setSaveColor] = useState(SAVE_COLORS[0]);
  const [showSaveForm, setShowSaveForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [historyEnabled, setHistoryEnabled] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fromUnit = getTimeUnit(fromUnitId);
  const toUnit = getTimeUnit(toUnitId);

  useEffect(() => {
    let mounted = true;

    Promise.all([
      getSavedTimeConversions(),
      getRecentTimeConversions(),
    ])
      .then(([savedItems, recentItems]) => {
        if (!mounted) return;
        setSaved(savedItems);
        setRecent(recentItems);
      })
      .catch((reason: unknown) => {
        if (mounted) {
          setError(getLocalizedTimeErrorMessage(reason, "timeConverter.errorLoadData", localizationRef.current));
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!historyEnabled || loading) return;

    const parsedFrom = parseTime(fromValue);
    const parsedTo = parseTime(toValue);

    if (parsedFrom === null || parsedTo === null) return;

        const timer = window.setTimeout(async () => {
      try {
        const existing = await getRecentTimeConversions();
        const latest = existing[0];

        if (
          latest &&
          latest.fromUnitId === fromUnitId &&
          latest.toUnitId === toUnitId &&
          latest.fromValue === fromValue &&
          latest.toValue === toValue
        ) {
          setRecent(existing);
          return;
        }

        const item: RecentTimeConversion = {
          id: makeId(),
          fromUnitId,
          toUnitId,
          fromValue,
          toValue,
          createdAt: new Date().toISOString(),
        };

        await addRecentTimeConversion(item);
        const items = await getRecentTimeConversions();
        setRecent(items);
      } catch (reason) {
        setError(getLocalizedTimeErrorMessage(reason, "timeConverter.errorSaveRecent", localizationRef.current));
      }
    }, 700);

    return () => window.clearTimeout(timer);
  }, [fromValue, toValue, fromUnitId, toUnitId, historyEnabled, loading]);

  function updateFromValue(value: string) {
    setFromValue(value);
    setActiveSide("from");
    setHistoryEnabled(true);

    const parsed = parseTime(value);
    setToValue(parsed === null ? "" : formatTimeValue(convertTime(parsed, fromUnitId, toUnitId)));
    setMessage("");
  }

  function updateToValue(value: string) {
    setToValue(value);
    setActiveSide("to");
    setHistoryEnabled(true);

    const parsed = parseTime(value);
    setFromValue(parsed === null ? "" : formatTimeValue(convertTime(parsed, toUnitId, fromUnitId)));
    setMessage("");
  }

  function recalculate(nextFromId: string, nextToId: string) {
    if (activeSide === "from") {
      const parsed = parseTime(fromValue);
      setToValue(parsed === null ? "" : formatTimeValue(convertTime(parsed, nextFromId, nextToId)));
    } else {
      const parsed = parseTime(toValue);
      setFromValue(parsed === null ? "" : formatTimeValue(convertTime(parsed, nextToId, nextFromId)));
    }
  }

  function changeFromUnit(unitId: string) {
    setFromUnitId(unitId);
    recalculate(unitId, toUnitId);
  }

  function changeToUnit(unitId: string) {
    setToUnitId(unitId);
    recalculate(fromUnitId, unitId);
  }

  function swapUnits() {
    setFromUnitId(toUnitId);
    setToUnitId(fromUnitId);
    setFromValue(toValue);
    setToValue(fromValue);
    setActiveSide((side) => side === "from" ? "to" : "from");
    setHistoryEnabled(true);
    setMessage("");
  }

  async function refreshLists() {
    const [savedItems, recentItems] = await Promise.all([
      getSavedTimeConversions(),
      getRecentTimeConversions(),
    ]);
    setSaved(savedItems);
    setRecent(recentItems);
  }

  async function handleSave() {
    const name = saveName.trim();
    if (!name) {
      setError(t("timeConverter.enterName"));
      return;
    }

    if (parseTime(fromValue) === null || parseTime(toValue) === null) {
      setError(t("timeConverter.enterValidValue"));
      return;
    }

    setBusy(true);
    setError("");
    try {
      const now = new Date().toISOString();
      const item: SavedTimeConversion = {
        id: makeId(),
        name,
        color: saveColor,
        fromUnitId,
        toUnitId,
        fromValue,
        createdAt: now,
        updatedAt: now,
      };

      await saveTimeConversion(item);
      await refreshLists();
      setSaveName("");
      setShowSaveForm(false);
      setMessage(t("timeConverter.conversionSaved"));
    } catch (reason) {
      setError(getLocalizedTimeErrorMessage(reason, "timeConverter.errorSave", t));
    } finally {
      setBusy(false);
    }
  }

  function loadSaved(item: SavedTimeConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(formatTimeValue(convertTime(Number(item.fromValue), item.fromUnitId, item.toUnitId)));
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("timeConverter.loadedSaved", { name: item.name }));
    setError("");
  }

  function loadRecent(item: RecentTimeConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(item.toValue);
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("timeConverter.recentLoaded"));
    setError("");
  }

  async function renameSaved(item: SavedTimeConversion) {
    const nextName = window.prompt(t("timeConverter.renamePrompt"), item.name);
    if (nextName === null || !nextName.trim()) return;

    setBusy(true);
    try {
      await saveTimeConversion({
        ...item,
        name: nextName.trim(),
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
      setMessage(t("timeConverter.savedRenamed"));
      setError("");
    } catch (reason) {
      setError(getLocalizedTimeErrorMessage(reason, "timeConverter.errorRename", t));
    } finally {
      setBusy(false);
    }
  }

  async function changeSavedColor(item: SavedTimeConversion) {
    const currentIndex = SAVE_COLORS.indexOf(item.color);
    const nextColor = SAVE_COLORS[(currentIndex + 1) % SAVE_COLORS.length];

    setBusy(true);
    try {
      await saveTimeConversion({
        ...item,
        color: nextColor,
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
    } catch (reason) {
      setError(getLocalizedTimeErrorMessage(reason, "timeConverter.errorUpdateColor", t));
    } finally {
      setBusy(false);
    }
  }

  async function removeSaved(item: SavedTimeConversion) {
    if (!window.confirm(t("timeConverter.deleteConfirm", { name: item.name }))) return;

    setBusy(true);
    try {
      await deleteSavedTimeConversion(item.id);
      await refreshLists();
      setMessage(t("timeConverter.savedDeleted"));
      setError("");
    } catch (reason) {
      setError(getLocalizedTimeErrorMessage(reason, "timeConverter.errorDelete", t));
    } finally {
      setBusy(false);
    }
  }

  async function copyText(value: string, successMessage: string) {
    try {
      await navigator.clipboard.writeText(value);
      setMessage(successMessage);
      setError("");
    } catch {
      setError(t("timeConverter.errorClipboard"));
    }
  }

  const conversionExpression = `${fromValue || "0"} ${fromUnit?.symbol ?? ""} = ${toValue || "0"} ${toUnit?.symbol ?? ""}`;

  return (
    <div className={styles.workspace} dir={direction}>
      <section className="weight-converter-panel" aria-label={t("timeConverter.panelLabel")}>
        <div className="weight-converter-heading">
  <div>
    <h2>{t("common.workspace")}</h2>
  </div>
  <span className="weight-live-indicator">
    <i /> {t("angle.liveConversion")}
  </span>
</div>

        <div className="weight-converter-fields">
          <div className="weight-value-card">
            <UnitPicker label={t("timeConverter.from")} unitId={fromUnitId} onChange={changeFromUnit} />
            <input
              className="weight-value-input"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={fromValue}
              onChange={(event) => updateFromValue(event.target.value)}
              aria-label={t("timeConverter.valueToConvertFrom")}
              placeholder={t("timeConverter.enterValue")}
            />
          </div>

          <button
            type="button"
            className="weight-swap-button"
            onClick={swapUnits}
            aria-label={t("timeConverter.swapUnits")}
            title={t("timeConverter.swapUnits")}
          >
            ג‡„
          </button>

          <div className="weight-value-card">
            <UnitPicker label={t("timeConverter.to")} unitId={toUnitId} onChange={changeToUnit} />
            <input
              className="weight-value-input"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={toValue}
              onChange={(event) => updateToValue(event.target.value)}
              aria-label={t("timeConverter.convertedValue")}
              placeholder={t("timeConverter.enterValue")}
            />
          </div>
        </div>

        <div className="weight-converter-actions">
          <button
            type="button"
            className="weight-primary-button"
            onClick={() => {
              setShowSaveForm((value) => !value);
              setError("");
            }}
            disabled={busy}
          >
            + {t("timeConverter.saveConversion")}
          </button>
          <button
            type="button"
            className="weight-secondary-button"
            onClick={() => void copyText(toValue, t("timeConverter.resultCopied"))}
            disabled={!toValue}
          >
            {t("timeConverter.copyResult")}
          </button>
          <button
            type="button"
            className="weight-secondary-button"
            onClick={() => void copyText(conversionExpression, t("timeConverter.conversionCopied"))}
            disabled={!fromValue || !toValue}
          >
            {t("timeConverter.copyConversion")}
          </button>
        </div>

        {showSaveForm && (
          <div className="weight-save-form">
            <label>
              {t("timeConverter.conversionName")}
              <input
                type="text"
                value={saveName}
                onChange={(event) => setSaveName(event.target.value)}
                placeholder={t("timeConverter.exampleName")}
                maxLength={60}
              />
            </label>
            <div className="weight-save-colors" aria-label={t("timeConverter.chooseColor")}>
              {SAVE_COLORS.map((color) => (
                <button
                  type="button"
                  key={color}
                  className={saveColor === color ? "is-selected" : ""}
                  style={{ backgroundColor: color }}
                  aria-label={t("timeConverter.chooseColorValue", { color })}
                  aria-pressed={saveColor === color}
                  onClick={() => setSaveColor(color)}
                />
              ))}
            </div>
            <div className="weight-save-form-actions">
              <button type="button" className="weight-secondary-button" onClick={() => setShowSaveForm(false)}>
                {t("timeConverter.cancel")}
              </button>
              <button type="button" className="weight-primary-button" onClick={() => void handleSave()} disabled={busy}>
                {busy ? t("timeConverter.saving") : t("timeConverter.save")}
              </button>
            </div>
          </div>
        )}
      </section>

      <div className="weight-library-layout">
      <section className="weight-library-panel" aria-label={t("timeConverter.savedConversions")}>
        <div className="weight-section-heading">
          <div>
            <h2>{t("timeConverter.savedConversions")}</h2>
            <p>{t("timeConverter.savedShortcuts")}</p>
          </div>
          <span>{saved.length}</span>
        </div>

        {loading ? (
          <p className="weight-empty-state">{t("timeConverter.loadingSaved")}</p>
        ) : saved.length === 0 ? (
          <p className="weight-empty-state">{t("timeConverter.emptySaved")}</p>
        ) : (
          <div className="weight-saved-grid">
            {saved.map((item) => (
              <article className="weight-saved-card" key={item.id} style={{ borderTopColor: item.color }}>
                <button
                  type="button"
                  className="weight-saved-load"
                  onClick={() => loadSaved(item)}
                  title={t("timeConverter.loadSaved", { name: item.name })}
                >
                  <strong>{item.name}</strong>
                  <span>{item.fromValue} {getTimeUnit(item.fromUnitId)?.symbol} ג†’ {getTimeUnit(item.toUnitId)?.symbol}</span>
                </button>
                <div className="weight-saved-tools">
                  <button type="button" onClick={() => void renameSaved(item)} disabled={busy} aria-label={t("timeConverter.renameSaved", { name: item.name })}>{t("timeConverter.rename")}</button>
                  <button type="button" onClick={() => void changeSavedColor(item)} disabled={busy} aria-label={t("timeConverter.changeSavedColor", { name: item.name })}>{t("timeConverter.color")}</button>
                  <button type="button" onClick={() => void removeSaved(item)} disabled={busy} aria-label={t("timeConverter.deleteSaved", { name: item.name })}>{t("timeConverter.delete")}</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="weight-library-panel weight-recent-panel" aria-label={t("timeConverter.recentConversions")}>
        <div className="weight-section-heading">
          <div>
            <h2>{t("timeConverter.recentConversions")}</h2>
            <p>{t("timeConverter.latestCalculations")}</p>
          </div>
          <span>{recent.length}</span>
        </div>

        {loading ? (
          <p className="weight-empty-state">{t("timeConverter.loadingHistory")}</p>
        ) : recent.length === 0 ? (
          <p className="weight-empty-state">{t("timeConverter.emptyRecent")}</p>
        ) : (
          <div className="weight-recent-list">
            {recent.slice(0, 10).map((item) => (
              <button
                type="button"
                className="weight-recent-item"
                key={item.id}
                onClick={() => loadRecent(item)}
              >
                <span>{item.fromValue} {getTimeUnit(item.fromUnitId)?.symbol}</span>
                <span className="weight-recent-arrow">ג†’</span>
                <strong>{item.toValue} {getTimeUnit(item.toUnitId)?.symbol}</strong>
                <time>{new Date(item.createdAt).toLocaleString(language)}</time>
              </button>
            ))}
          </div>
        )}
      </section>
      </div>

      {error && <p className="weight-feedback is-error" role="alert">{error}</p>}
      {message && <p className="weight-feedback" role="status">{message}</p>}
            <div className="tool-explanatory-illustration">
        <img
          src="/images/explanatory-illustration/time-converter-illustration.png"
          alt="Time conversion showing one hour equivalent to sixty minutes and three thousand six hundred seconds"
          loading="lazy"
        />
      </div>
<ToolExplanation content={toolContent} />
    </div>
  );
}
