"use client";

import styles from "./VolumeConverterWorkspace.module.css";
import { useEffect, useMemo, useRef, useState } from "react";
import useLocalization from "../localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import {
  VOLUME_UNIT_CATEGORIES,
  VOLUME_UNITS,
  convertVolume,
  formatVolumeValue,
  getVolumeUnit,
  type VolumeUnitCategory,
} from "./volumeUnits";
import {
  addRecentVolumeConversion,
  deleteSavedVolumeConversion,
  getRecentVolumeConversions,
  getSavedVolumeConversions,
  saveVolumeConversion,
  type RecentVolumeConversion,
  type SavedVolumeConversion,
} from "./volumeConverterStorage";

const SAVE_COLORS = ["#FFB36B", "#F4D06F", "#A8D5BA", "#9CC7E8", "#C6B4E5", "#F0A6A6"];

const VOLUME_STORAGE_ERROR_TRANSLATION_KEYS: Record<string, string> = {
  "IndexedDB is not available in this browser.": "volumeConverter.storageIndexedDbUnavailable",
  "Could not open the volume converter database.": "volumeConverter.storageOpenDatabase",
  "The volume converter database is blocked by another open connection.": "volumeConverter.storageDatabaseBlocked",
  "Could not load saved conversions.": "volumeConverter.storageLoadSaved",
  "Could not save the conversion.": "volumeConverter.storageSaveSaved",
  "Saving the conversion was aborted.": "volumeConverter.storageSaveAborted",
  "Could not delete the saved conversion.": "volumeConverter.storageDeleteSaved",
  "Deleting the saved conversion was aborted.": "volumeConverter.storageDeleteAborted",
  "Could not load recent conversions.": "volumeConverter.storageLoadRecent",
  "Could not update recent conversions.": "volumeConverter.storageUpdateRecent",
  "Updating recent conversions was aborted.": "volumeConverter.storageUpdateRecentAborted",
};

function getLocalizedVolumeErrorMessage(
  reason: unknown,
  fallbackKey: string,
  t: ReturnType<typeof useLocalization>["t"],
): string {
  if (reason instanceof Error) {
    const translationKey = VOLUME_STORAGE_ERROR_TRANSLATION_KEYS[reason.message];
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
  const [category, setCategory] = useState<VolumeUnitCategory | "All">("All");

  const selected = getVolumeUnit(unitId);
  const unitNameKeys: Record<string, string> = {
    milliliter: "volumeConverter.unitMilliliter",
    liter: "volumeConverter.unitLiter",
    "cubic-meter": "volumeConverter.unitCubicMeter",
    "us-teaspoon": "volumeConverter.unitUsTeaspoon",
    "us-tablespoon": "volumeConverter.unitUsTablespoon",
    "us-fluid-ounce": "volumeConverter.unitUsFluidOunce",
    "us-cup": "volumeConverter.unitUsCup",
    "us-pint": "volumeConverter.unitUsPint",
    "us-quart": "volumeConverter.unitUsQuart",
    "us-gallon": "volumeConverter.unitUsGallon",
    "imperial-fluid-ounce": "volumeConverter.unitImperialFluidOunce",
    "imperial-pint": "volumeConverter.unitImperialPint",
    "imperial-gallon": "volumeConverter.unitImperialGallon",
  };
  const categoryNameKeys: Record<VolumeUnitCategory, string> = {
    Metric: "volumeConverter.categoryMetric",
    US: "volumeConverter.categoryUs",
    Imperial: "volumeConverter.categoryImperial",
  };
  const getUnitName = (id: string) => {
    const unit = getVolumeUnit(id);
    return unit ? t(unitNameKeys[id] ?? unit.name) : t("volumeConverter.chooseUnit");
  };
  const getCategoryName = (value: VolumeUnitCategory | "All") =>
    value === "All" ? t("volumeConverter.allCategories") : t(categoryNameKeys[value]);

  const filteredUnits = useMemo(() => {
    const query = search.trim().toLowerCase();

    return VOLUME_UNITS.filter((unit) => {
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
    <div className="volume-unit-picker">
      <span className="volume-field-label">{label}</span>
      <button
        type="button"
        className="volume-unit-trigger"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span>
          <strong>{selected?.symbol ?? t("volumeConverter.selectUnit")}</strong>
          <small>{selected ? getUnitName(selected.id) : t("volumeConverter.chooseUnit")}</small>
        </span>
        <span className="volume-chevron" aria-hidden="true">ג„</span>
      </button>

      {open && (
        <div className="volume-unit-menu">
          <input
            className="volume-unit-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t("volumeConverter.searchUnits")}
            aria-label={t("volumeConverter.searchDirection", { direction: label.toLowerCase() })}
            autoFocus
          />

          <div className="volume-unit-categories">
            <button
              type="button"
              className={category === "All" ? "is-active" : ""}
              onClick={() => setCategory("All")}
            >
              {getCategoryName("All")}
            </button>
            {VOLUME_UNIT_CATEGORIES.map((item) => (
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

          <div className="volume-unit-options">
            {filteredUnits.length === 0 ? (
              <p className="volume-no-units">{t("volumeConverter.noMatchingUnits")}</p>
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

function parseVolume(value: string): number | null {
  if (!value.trim()) return null;

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export default function VolumeConverterWorkspace() {
  const { t, language, direction } = useLocalization();
  const toolContent = getToolContent(language, "volume-converter");
  const localizationRef = useRef(t);
  useEffect(() => {
    localizationRef.current = t;
  }, [t]);

  const [fromUnitId, setFromUnitId] = useState("liter");
  const [toUnitId, setToUnitId] = useState("us-gallon");
  const [fromValue, setFromValue] = useState("1");
  const [toValue, setToValue] = useState("0.264172");
  const [activeSide, setActiveSide] = useState<"from" | "to">("from");

  const [saved, setSaved] = useState<SavedVolumeConversion[]>([]);
  const [recent, setRecent] = useState<RecentVolumeConversion[]>([]);
  const [saveName, setSaveName] = useState("");
  const [saveColor, setSaveColor] = useState(SAVE_COLORS[0]);
  const [showSaveForm, setShowSaveForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [historyEnabled, setHistoryEnabled] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fromUnit = getVolumeUnit(fromUnitId);
  const toUnit = getVolumeUnit(toUnitId);

  useEffect(() => {
    let mounted = true;

    Promise.all([
      getSavedVolumeConversions(),
      getRecentVolumeConversions(),
    ])
      .then(([savedItems, recentItems]) => {
        if (!mounted) return;
        setSaved(savedItems);
        setRecent(recentItems);
      })
      .catch((reason: unknown) => {
        if (mounted) {
          setError(getLocalizedVolumeErrorMessage(reason, "volumeConverter.errorLoadData", localizationRef.current));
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

    const parsedFrom = parseVolume(fromValue);
    const parsedTo = parseVolume(toValue);

    if (parsedFrom === null || parsedTo === null) return;

        const timer = window.setTimeout(async () => {
      try {
        const existing = await getRecentVolumeConversions();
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

        const item: RecentVolumeConversion = {
          id: makeId(),
          fromUnitId,
          toUnitId,
          fromValue,
          toValue,
          createdAt: new Date().toISOString(),
        };

        await addRecentVolumeConversion(item);
        const items = await getRecentVolumeConversions();
        setRecent(items);
      } catch (reason) {
        setError(getLocalizedVolumeErrorMessage(reason, "volumeConverter.errorSaveRecent", localizationRef.current));
      }
    }, 700);

    return () => window.clearTimeout(timer);
  }, [fromValue, toValue, fromUnitId, toUnitId, historyEnabled, loading]);

  function updateFromValue(value: string) {
    setFromValue(value);
    setActiveSide("from");
    setHistoryEnabled(true);

    const parsed = parseVolume(value);
    setToValue(parsed === null ? "" : formatVolumeValue(convertVolume(parsed, fromUnitId, toUnitId)));
    setMessage("");
  }

  function updateToValue(value: string) {
    setToValue(value);
    setActiveSide("to");
    setHistoryEnabled(true);

    const parsed = parseVolume(value);
    setFromValue(parsed === null ? "" : formatVolumeValue(convertVolume(parsed, toUnitId, fromUnitId)));
    setMessage("");
  }

  function recalculate(nextFromId: string, nextToId: string) {
    if (activeSide === "from") {
      const parsed = parseVolume(fromValue);
      setToValue(parsed === null ? "" : formatVolumeValue(convertVolume(parsed, nextFromId, nextToId)));
    } else {
      const parsed = parseVolume(toValue);
      setFromValue(parsed === null ? "" : formatVolumeValue(convertVolume(parsed, nextToId, nextFromId)));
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
      getSavedVolumeConversions(),
      getRecentVolumeConversions(),
    ]);
    setSaved(savedItems);
    setRecent(recentItems);
  }

  async function handleSave() {
    const name = saveName.trim();
    if (!name) {
      setError(t("volumeConverter.enterName"));
      return;
    }

    if (parseVolume(fromValue) === null || parseVolume(toValue) === null) {
      setError(t("volumeConverter.enterValidValue"));
      return;
    }

    setBusy(true);
    setError("");
    try {
      const now = new Date().toISOString();
      const item: SavedVolumeConversion = {
        id: makeId(),
        name,
        color: saveColor,
        fromUnitId,
        toUnitId,
        fromValue,
        createdAt: now,
        updatedAt: now,
      };

      await saveVolumeConversion(item);
      await refreshLists();
      setSaveName("");
      setShowSaveForm(false);
      setMessage(t("volumeConverter.conversionSaved"));
    } catch (reason) {
      setError(getLocalizedVolumeErrorMessage(reason, "volumeConverter.errorSave", t));
    } finally {
      setBusy(false);
    }
  }

  function loadSaved(item: SavedVolumeConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(formatVolumeValue(convertVolume(Number(item.fromValue), item.fromUnitId, item.toUnitId)));
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("volumeConverter.loadedSaved", { name: item.name }));
    setError("");
  }

  function loadRecent(item: RecentVolumeConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(item.toValue);
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("volumeConverter.recentLoaded"));
    setError("");
  }

  async function renameSaved(item: SavedVolumeConversion) {
    const nextName = window.prompt(t("volumeConverter.renamePrompt"), item.name);
    if (nextName === null || !nextName.trim()) return;

    setBusy(true);
    try {
      await saveVolumeConversion({
        ...item,
        name: nextName.trim(),
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
      setMessage(t("volumeConverter.savedRenamed"));
      setError("");
    } catch (reason) {
      setError(getLocalizedVolumeErrorMessage(reason, "volumeConverter.errorRename", t));
    } finally {
      setBusy(false);
    }
  }

  async function changeSavedColor(item: SavedVolumeConversion) {
    const currentIndex = SAVE_COLORS.indexOf(item.color);
    const nextColor = SAVE_COLORS[(currentIndex + 1) % SAVE_COLORS.length];

    setBusy(true);
    try {
      await saveVolumeConversion({
        ...item,
        color: nextColor,
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
    } catch (reason) {
      setError(getLocalizedVolumeErrorMessage(reason, "volumeConverter.errorUpdateColor", t));
    } finally {
      setBusy(false);
    }
  }

  async function removeSaved(item: SavedVolumeConversion) {
    if (!window.confirm(t("volumeConverter.deleteConfirm", { name: item.name }))) return;

    setBusy(true);
    try {
      await deleteSavedVolumeConversion(item.id);
      await refreshLists();
      setMessage(t("volumeConverter.savedDeleted"));
      setError("");
    } catch (reason) {
      setError(getLocalizedVolumeErrorMessage(reason, "volumeConverter.errorDelete", t));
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
      setError(t("volumeConverter.errorClipboard"));
    }
  }

  const conversionExpression = `${fromValue || "0"} ${fromUnit?.symbol ?? ""} = ${toValue || "0"} ${toUnit?.symbol ?? ""}`;

  return (
    <div className={styles.workspace} dir={direction}>
      <section className="volume-converter-panel" aria-label={t("volumeConverter.panelLabel")}>
        <div className="volume-converter-heading">
  <div>
    <h2>{t("common.workspace")}</h2>
  </div>
  <span className="volume-live-indicator">
    <i /> {t("angle.liveConversion")}
  </span>
</div>

        <div className="volume-converter-fields">
          <div className="volume-value-card">
            <UnitPicker label={t("volumeConverter.from")} unitId={fromUnitId} onChange={changeFromUnit} />
            <input
              className="volume-value-input"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={fromValue}
              onChange={(event) => updateFromValue(event.target.value)}
              aria-label={t("volumeConverter.valueToConvertFrom")}
              placeholder={t("volumeConverter.enterValue")}
            />
          </div>

          <button
            type="button"
            className="volume-swap-button"
            onClick={swapUnits}
            aria-label={t("volumeConverter.swapUnits")}
            title={t("volumeConverter.swapUnits")}
          >
            ג‡„
          </button>

          <div className="volume-value-card">
            <UnitPicker label={t("volumeConverter.to")} unitId={toUnitId} onChange={changeToUnit} />
            <input
              className="volume-value-input"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={toValue}
              onChange={(event) => updateToValue(event.target.value)}
              aria-label={t("volumeConverter.convertedValue")}
              placeholder={t("volumeConverter.enterValue")}
            />
          </div>
        </div>

        <div className="volume-converter-actions">
          <button
            type="button"
            className="volume-primary-button"
            onClick={() => {
              setShowSaveForm((value) => !value);
              setError("");
            }}
            disabled={busy}
          >
            + {t("volumeConverter.saveConversion")}
          </button>
          <button
            type="button"
            className="volume-secondary-button"
            onClick={() => void copyText(toValue, t("volumeConverter.resultCopied"))}
            disabled={!toValue}
          >
            {t("volumeConverter.copyResult")}
          </button>
          <button
            type="button"
            className="volume-secondary-button"
            onClick={() => void copyText(conversionExpression, t("volumeConverter.conversionCopied"))}
            disabled={!fromValue || !toValue}
          >
            {t("volumeConverter.copyConversion")}
          </button>
        </div>

        {showSaveForm && (
          <div className="volume-save-form">
            <label>
              {t("volumeConverter.conversionName")}
              <input
                type="text"
                value={saveName}
                onChange={(event) => setSaveName(event.target.value)}
                placeholder={t("volumeConverter.exampleName")}
                maxLength={60}
              />
            </label>
            <div className="volume-save-colors" aria-label={t("volumeConverter.chooseColor")}>
              {SAVE_COLORS.map((color) => (
                <button
                  type="button"
                  key={color}
                  className={saveColor === color ? "is-selected" : ""}
                  style={{ backgroundColor: color }}
                  aria-label={t("volumeConverter.chooseColorValue", { color })}
                  aria-pressed={saveColor === color}
                  onClick={() => setSaveColor(color)}
                />
              ))}
            </div>
            <div className="volume-save-form-actions">
              <button type="button" className="volume-secondary-button" onClick={() => setShowSaveForm(false)}>
                {t("volumeConverter.cancel")}
              </button>
              <button type="button" className="volume-primary-button" onClick={() => void handleSave()} disabled={busy}>
                {busy ? t("volumeConverter.saving") : t("volumeConverter.save")}
              </button>
            </div>
          </div>
        )}
      </section>

      <div className="weight-library-layout">
      <section className="volume-library-panel" aria-label={t("volumeConverter.savedConversions")}>
        <div className="volume-section-heading">
          <div>
            <h2>{t("volumeConverter.savedConversions")}</h2>
            <p>{t("volumeConverter.savedShortcuts")}</p>
          </div>
          <span>{saved.length}</span>
        </div>

        {loading ? (
          <p className="volume-empty-state">{t("volumeConverter.loadingSaved")}</p>
        ) : saved.length === 0 ? (
          <p className="volume-empty-state">{t("volumeConverter.emptySaved")}</p>
        ) : (
          <div className="volume-saved-grid">
            {saved.map((item) => (
              <article className="volume-saved-card" key={item.id} style={{ borderTopColor: item.color }}>
                <button
                  type="button"
                  className="volume-saved-load"
                  onClick={() => loadSaved(item)}
                  title={t("volumeConverter.loadSaved", { name: item.name })}
                >
                  <strong>{item.name}</strong>
                  <span>{item.fromValue} {getVolumeUnit(item.fromUnitId)?.symbol} ג†’ {getVolumeUnit(item.toUnitId)?.symbol}</span>
                </button>
                <div className="volume-saved-tools">
                  <button type="button" onClick={() => void renameSaved(item)} disabled={busy} aria-label={t("volumeConverter.renameSaved", { name: item.name })}>{t("volumeConverter.rename")}</button>
                  <button type="button" onClick={() => void changeSavedColor(item)} disabled={busy} aria-label={t("volumeConverter.changeSavedColor", { name: item.name })}>{t("volumeConverter.color")}</button>
                  <button type="button" onClick={() => void removeSaved(item)} disabled={busy} aria-label={t("volumeConverter.deleteSaved", { name: item.name })}>{t("volumeConverter.delete")}</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="volume-library-panel volume-recent-panel" aria-label={t("volumeConverter.recentConversions")}>
        <div className="volume-section-heading">
          <div>
            <h2>{t("volumeConverter.recentConversions")}</h2>
            <p>{t("volumeConverter.latestCalculations")}</p>
          </div>
          <span>{recent.length}</span>
        </div>

        {loading ? (
          <p className="volume-empty-state">{t("volumeConverter.loadingHistory")}</p>
        ) : recent.length === 0 ? (
          <p className="volume-empty-state">{t("volumeConverter.emptyRecent")}</p>
        ) : (
          <div className="volume-recent-list">
            {recent.slice(0, 10).map((item) => (
              <button
                type="button"
                className="volume-recent-item"
                key={item.id}
                onClick={() => loadRecent(item)}
              >
                <span>{item.fromValue} {getVolumeUnit(item.fromUnitId)?.symbol}</span>
                <span className="volume-recent-arrow">ג†’</span>
                <strong>{item.toValue} {getVolumeUnit(item.toUnitId)?.symbol}</strong>
                <time>{new Date(item.createdAt).toLocaleString(language)}</time>
              </button>
            ))}
          </div>
        )}
      </section>
      </div>

      {error && <p className="volume-feedback is-error" role="alert">{error}</p>}
      {message && <p className="volume-feedback" role="status">{message}</p>}
            <div className="tool-explanatory-illustration">
        <img
          src="/images/explanatory-illustration/volume-converter-illustration.png"
          alt="Volume measurements converted between liters and milliliters using measuring containers"
          loading="lazy"
        />
      </div>
      <ToolExplanation content={toolContent} />
    </div>
  );
}
