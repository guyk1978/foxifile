"use client";

import styles from "./SpeedConverterWorkspace.module.css";
import { useEffect, useMemo, useRef, useState } from "react";
import useLocalization from "../localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import {
  SPEED_UNIT_CATEGORIES,
  SPEED_UNITS,
  convertSpeed,
  formatSpeedValue,
  getSpeedUnit,
  type SpeedUnitCategory,
} from "./speedUnits";
import {
  addRecentSpeedConversion,
  deleteSavedSpeedConversion,
  getRecentSpeedConversions,
  getSavedSpeedConversions,
  saveSpeedConversion,
  type RecentSpeedConversion,
  type SavedSpeedConversion,
} from "./speedConverterStorage";

const SAVE_COLORS = ["#FFB36B", "#F4D06F", "#A8D5BA", "#9CC7E8", "#C6B4E5", "#F0A6A6"];

const SPEED_STORAGE_ERROR_TRANSLATION_KEYS: Record<string, string> = {
  "IndexedDB is not available in this browser.": "speedConverter.storageIndexedDbUnavailable",
  "Could not open the speed converter database.": "speedConverter.storageOpenDatabase",
  "The speed converter database is blocked by another open connection.": "speedConverter.storageDatabaseBlocked",
  "Could not load saved conversions.": "speedConverter.storageLoadSaved",
  "Could not save the conversion.": "speedConverter.storageSaveSaved",
  "Saving the conversion was aborted.": "speedConverter.storageSaveAborted",
  "Could not delete the saved conversion.": "speedConverter.storageDeleteSaved",
  "Deleting the saved conversion was aborted.": "speedConverter.storageDeleteAborted",
  "Could not load recent conversions.": "speedConverter.storageLoadRecent",
  "Could not update recent conversions.": "speedConverter.storageUpdateRecent",
  "Updating recent conversions was aborted.": "speedConverter.storageUpdateRecentAborted",
};

function getLocalizedSpeedErrorMessage(
  reason: unknown,
  fallbackKey: string,
  t: ReturnType<typeof useLocalization>["t"],
): string {
  if (reason instanceof Error) {
    const translationKey = SPEED_STORAGE_ERROR_TRANSLATION_KEYS[reason.message];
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
  const [category, setCategory] = useState<SpeedUnitCategory | "All">("All");

  const selected = getSpeedUnit(unitId);
  const unitNameKeys: Record<string, string> = {
    "kilometer-per-hour": "speedConverter.unitKilometerPerHour",
    "meter-per-second": "speedConverter.unitMeterPerSecond",
    "mile-per-hour": "speedConverter.unitMilePerHour",
    "foot-per-second": "speedConverter.unitFootPerSecond",
    knot: "speedConverter.unitKnot",
    mach: "speedConverter.unitMach",
  };
  const categoryNameKeys: Record<SpeedUnitCategory, string> = {
    Metric: "speedConverter.categoryMetric",
    "Imperial & US": "speedConverter.categoryImperialUs",
    "Nautical & Specialized": "speedConverter.categoryNauticalSpecialized",
  };
  const getUnitName = (id: string) => {
    const unit = getSpeedUnit(id);
    return unit ? t(unitNameKeys[id] ?? unit.name) : t("speedConverter.chooseUnit");
  };
  const getCategoryName = (value: SpeedUnitCategory | "All") =>
    value === "All" ? t("speedConverter.allCategories") : t(categoryNameKeys[value]);

  const filteredUnits = useMemo(() => {
    const query = search.trim().toLowerCase();

    return SPEED_UNITS.filter((unit) => {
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
          <strong>{selected?.symbol ?? t("speedConverter.selectUnit")}</strong>
          <small>{selected ? getUnitName(selected.id) : t("speedConverter.chooseUnit")}</small>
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
            placeholder={t("speedConverter.searchUnits")}
            aria-label={t("speedConverter.searchDirection", { direction: label.toLowerCase() })}
            autoFocus
          />

          <div className="weight-unit-categories">
            <button
              type="button"
              className={category === "All" ? "is-active" : ""}
              onClick={() => setCategory("All")}
            >
              {getCategoryName("All")}
            </button>
            {SPEED_UNIT_CATEGORIES.map((item) => (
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
              <p className="weight-no-units">{t("speedConverter.noMatchingUnits")}</p>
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

function parseSpeed(value: string): number | null {
  if (!value.trim()) return null;

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export default function SpeedConverterWorkspace() {
  const { t, language, direction } = useLocalization();
  const toolContent = getToolContent(language, "speed-converter");
  const localizationRef = useRef(t);
  localizationRef.current = t;

  const [fromUnitId, setFromUnitId] = useState("kilometer-per-hour");
  const [toUnitId, setToUnitId] = useState("mile-per-hour");
  const [fromValue, setFromValue] = useState("100");
  const [toValue, setToValue] = useState("62.137119");
  const [activeSide, setActiveSide] = useState<"from" | "to">("from");

  const [saved, setSaved] = useState<SavedSpeedConversion[]>([]);
  const [recent, setRecent] = useState<RecentSpeedConversion[]>([]);
  const [saveName, setSaveName] = useState("");
  const [saveColor, setSaveColor] = useState(SAVE_COLORS[0]);
  const [showSaveForm, setShowSaveForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [historyEnabled, setHistoryEnabled] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fromUnit = getSpeedUnit(fromUnitId);
  const toUnit = getSpeedUnit(toUnitId);

  useEffect(() => {
    let mounted = true;

    Promise.all([
      getSavedSpeedConversions(),
      getRecentSpeedConversions(),
    ])
      .then(([savedItems, recentItems]) => {
        if (!mounted) return;
        setSaved(savedItems);
        setRecent(recentItems);
      })
      .catch((reason: unknown) => {
        if (mounted) {
          setError(getLocalizedSpeedErrorMessage(reason, "speedConverter.errorLoadData", localizationRef.current));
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

    const parsedFrom = parseSpeed(fromValue);
    const parsedTo = parseSpeed(toValue);

    if (parsedFrom === null || parsedTo === null) return;

        const timer = window.setTimeout(async () => {
      try {
        const existing = await getRecentSpeedConversions();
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

        const item: RecentSpeedConversion = {
          id: makeId(),
          fromUnitId,
          toUnitId,
          fromValue,
          toValue,
          createdAt: new Date().toISOString(),
        };

        await addRecentSpeedConversion(item);
        const items = await getRecentSpeedConversions();
        setRecent(items);
      } catch (reason) {
        setError(getLocalizedSpeedErrorMessage(reason, "speedConverter.errorSaveRecent", localizationRef.current));
      }
    }, 700);

    return () => window.clearTimeout(timer);
  }, [fromValue, toValue, fromUnitId, toUnitId, historyEnabled, loading]);

  function updateFromValue(value: string) {
    setFromValue(value);
    setActiveSide("from");
    setHistoryEnabled(true);

    const parsed = parseSpeed(value);
    setToValue(parsed === null ? "" : formatSpeedValue(convertSpeed(parsed, fromUnitId, toUnitId)));
    setMessage("");
  }

  function updateToValue(value: string) {
    setToValue(value);
    setActiveSide("to");
    setHistoryEnabled(true);

    const parsed = parseSpeed(value);
    setFromValue(parsed === null ? "" : formatSpeedValue(convertSpeed(parsed, toUnitId, fromUnitId)));
    setMessage("");
  }

  function recalculate(nextFromId: string, nextToId: string) {
    if (activeSide === "from") {
      const parsed = parseSpeed(fromValue);
      setToValue(parsed === null ? "" : formatSpeedValue(convertSpeed(parsed, nextFromId, nextToId)));
    } else {
      const parsed = parseSpeed(toValue);
      setFromValue(parsed === null ? "" : formatSpeedValue(convertSpeed(parsed, nextToId, nextFromId)));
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
      getSavedSpeedConversions(),
      getRecentSpeedConversions(),
    ]);
    setSaved(savedItems);
    setRecent(recentItems);
  }

  async function handleSave() {
    const name = saveName.trim();
    if (!name) {
      setError(t("speedConverter.enterName"));
      return;
    }

    if (parseSpeed(fromValue) === null || parseSpeed(toValue) === null) {
      setError(t("speedConverter.enterValidValue"));
      return;
    }

    setBusy(true);
    setError("");
    try {
      const now = new Date().toISOString();
      const item: SavedSpeedConversion = {
        id: makeId(),
        name,
        color: saveColor,
        fromUnitId,
        toUnitId,
        fromValue,
        createdAt: now,
        updatedAt: now,
      };

      await saveSpeedConversion(item);
      await refreshLists();
      setSaveName("");
      setShowSaveForm(false);
      setMessage(t("speedConverter.conversionSaved"));
    } catch (reason) {
      setError(getLocalizedSpeedErrorMessage(reason, "speedConverter.errorSave", t));
    } finally {
      setBusy(false);
    }
  }

  function loadSaved(item: SavedSpeedConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(formatSpeedValue(convertSpeed(Number(item.fromValue), item.fromUnitId, item.toUnitId)));
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("speedConverter.loadedSaved", { name: item.name }));
    setError("");
  }

  function loadRecent(item: RecentSpeedConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(item.toValue);
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("speedConverter.recentLoaded"));
    setError("");
  }

  async function renameSaved(item: SavedSpeedConversion) {
    const nextName = window.prompt(t("speedConverter.renamePrompt"), item.name);
    if (nextName === null || !nextName.trim()) return;

    setBusy(true);
    try {
      await saveSpeedConversion({
        ...item,
        name: nextName.trim(),
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
      setMessage(t("speedConverter.savedRenamed"));
      setError("");
    } catch (reason) {
      setError(getLocalizedSpeedErrorMessage(reason, "speedConverter.errorRename", t));
    } finally {
      setBusy(false);
    }
  }

  async function changeSavedColor(item: SavedSpeedConversion) {
    const currentIndex = SAVE_COLORS.indexOf(item.color);
    const nextColor = SAVE_COLORS[(currentIndex + 1) % SAVE_COLORS.length];

    setBusy(true);
    try {
      await saveSpeedConversion({
        ...item,
        color: nextColor,
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
    } catch (reason) {
      setError(getLocalizedSpeedErrorMessage(reason, "speedConverter.errorUpdateColor", t));
    } finally {
      setBusy(false);
    }
  }

  async function removeSaved(item: SavedSpeedConversion) {
    if (!window.confirm(t("speedConverter.deleteConfirm", { name: item.name }))) return;

    setBusy(true);
    try {
      await deleteSavedSpeedConversion(item.id);
      await refreshLists();
      setMessage(t("speedConverter.savedDeleted"));
      setError("");
    } catch (reason) {
      setError(getLocalizedSpeedErrorMessage(reason, "speedConverter.errorDelete", t));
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
      setError(t("speedConverter.errorClipboard"));
    }
  }

  const conversionExpression = `${fromValue || "0"} ${fromUnit?.symbol ?? ""} = ${toValue || "0"} ${toUnit?.symbol ?? ""}`;

  return (
    <div className={styles.workspace} dir={direction}>
      <section className="weight-converter-panel" aria-label={t("speedConverter.panelLabel")}>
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
            <UnitPicker label={t("speedConverter.from")} unitId={fromUnitId} onChange={changeFromUnit} />
            <input
              className="weight-value-input"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={fromValue}
              onChange={(event) => updateFromValue(event.target.value)}
              aria-label={t("speedConverter.valueToConvertFrom")}
              placeholder={t("speedConverter.enterValue")}
            />
          </div>

          <button
            type="button"
            className="weight-swap-button"
            onClick={swapUnits}
            aria-label={t("speedConverter.swapUnits")}
            title={t("speedConverter.swapUnits")}
          >
            ג‡„
          </button>

          <div className="weight-value-card">
            <UnitPicker label={t("speedConverter.to")} unitId={toUnitId} onChange={changeToUnit} />
            <input
              className="weight-value-input"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={toValue}
              onChange={(event) => updateToValue(event.target.value)}
              aria-label={t("speedConverter.convertedValue")}
              placeholder={t("speedConverter.enterValue")}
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
            + {t("speedConverter.saveConversion")}
          </button>
          <button
            type="button"
            className="weight-secondary-button"
            onClick={() => void copyText(toValue, t("speedConverter.resultCopied"))}
            disabled={!toValue}
          >
            {t("speedConverter.copyResult")}
          </button>
          <button
            type="button"
            className="weight-secondary-button"
            onClick={() => void copyText(conversionExpression, t("speedConverter.conversionCopied"))}
            disabled={!fromValue || !toValue}
          >
            {t("speedConverter.copyConversion")}
          </button>
        </div>

        {showSaveForm && (
          <div className="weight-save-form">
            <label>
              {t("speedConverter.conversionName")}
              <input
                type="text"
                value={saveName}
                onChange={(event) => setSaveName(event.target.value)}
                placeholder={t("speedConverter.exampleName")}
                maxLength={60}
              />
            </label>
            <div className="weight-save-colors" aria-label={t("speedConverter.chooseColor")}>
              {SAVE_COLORS.map((color) => (
                <button
                  type="button"
                  key={color}
                  className={saveColor === color ? "is-selected" : ""}
                  style={{ backgroundColor: color }}
                  aria-label={t("speedConverter.chooseColorValue", { color })}
                  aria-pressed={saveColor === color}
                  onClick={() => setSaveColor(color)}
                />
              ))}
            </div>
            <div className="weight-save-form-actions">
              <button type="button" className="weight-secondary-button" onClick={() => setShowSaveForm(false)}>
                {t("speedConverter.cancel")}
              </button>
              <button type="button" className="weight-primary-button" onClick={() => void handleSave()} disabled={busy}>
                {busy ? t("speedConverter.saving") : t("speedConverter.save")}
              </button>
            </div>
          </div>
        )}
      </section>

      <div className="weight-library-layout">
        <section className="weight-library-panel" aria-label={t("speedConverter.savedConversions")}>
          <div className="weight-section-heading">
            <div>
              <h2>{t("speedConverter.savedConversions")}</h2>
              <p>{t("speedConverter.savedShortcuts")}</p>
            </div>
            <span>{saved.length}</span>
          </div>

          {loading ? (
            <p className="weight-empty-state">{t("speedConverter.loadingSaved")}</p>
          ) : saved.length === 0 ? (
            <p className="weight-empty-state">{t("speedConverter.emptySaved")}</p>
          ) : (
            <div className="weight-saved-grid">
              {saved.map((item) => (
                <article className="weight-saved-card" key={item.id} style={{ borderTopColor: item.color }}>
                  <button
                    type="button"
                    className="weight-saved-load"
                    onClick={() => loadSaved(item)}
                    title={t("speedConverter.loadSaved", { name: item.name })}
                  >
                    <strong>{item.name}</strong>
                    <span>{item.fromValue} {getSpeedUnit(item.fromUnitId)?.symbol} ג†’ {getSpeedUnit(item.toUnitId)?.symbol}</span>
                  </button>
                  <div className="weight-saved-tools">
                    <button type="button" onClick={() => void renameSaved(item)} disabled={busy} aria-label={t("speedConverter.renameSaved", { name: item.name })}>{t("speedConverter.rename")}</button>
                    <button type="button" onClick={() => void changeSavedColor(item)} disabled={busy} aria-label={t("speedConverter.changeSavedColor", { name: item.name })}>{t("speedConverter.color")}</button>
                    <button type="button" onClick={() => void removeSaved(item)} disabled={busy} aria-label={t("speedConverter.deleteSaved", { name: item.name })}>{t("speedConverter.delete")}</button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="weight-library-panel weight-recent-panel" aria-label={t("speedConverter.recentConversions")}>
          <div className="weight-section-heading">
            <div>
              <h2>{t("speedConverter.recentConversions")}</h2>
              <p>{t("speedConverter.latestCalculations")}</p>
            </div>
            <span>{recent.length}</span>
          </div>

          {loading ? (
            <p className="weight-empty-state">{t("speedConverter.loadingHistory")}</p>
          ) : recent.length === 0 ? (
            <p className="weight-empty-state">{t("speedConverter.emptyRecent")}</p>
          ) : (
            <div className="weight-recent-list">
              {recent.slice(0, 10).map((item) => (
                <button
                  type="button"
                  className="weight-recent-item"
                  key={item.id}
                  onClick={() => loadRecent(item)}
                >
                  <span>{item.fromValue} {getSpeedUnit(item.fromUnitId)?.symbol}</span>
                  <span className="weight-recent-arrow">ג†’</span>
                  <strong>{item.toValue} {getSpeedUnit(item.toUnitId)?.symbol}</strong>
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
          src="/images/explanatory-illustration/speed-converter-illustration.png"
          alt="Speed conversion showing equivalent values in kilometers per hour and miles per hour"
          loading="lazy"
        />
      </div>
      <ToolExplanation content={toolContent} />
    </div>
  );
}
