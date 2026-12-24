"use client";

import styles from "./FuelConsumptionConverterWorkspace.module.css";
import { useEffect, useMemo, useRef, useState } from "react";
import useLocalization from "../localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import {
  FUEL_CONSUMPTION_UNIT_CATEGORIES,
  FUEL_CONSUMPTION_UNITS,
  convertFuelConsumption,
  formatFuelConsumptionValue,
  parseFuelConsumption,
  getFuelConsumptionUnit,
  type FuelConsumptionUnitCategory,
} from "./fuelConsumptionUnits";
import {
  addRecentFuelConsumptionConversion,
  deleteSavedFuelConsumptionConversion,
  getRecentFuelConsumptionConversions,
  getSavedFuelConsumptionConversions,
  saveFuelConsumptionConversion,
  type RecentFuelConsumptionConversion,
  type SavedFuelConsumptionConversion,
} from "./fuelConsumptionConverterStorage";

const SAVE_COLORS = ["#FFB36B", "#F4D06F", "#A8D5BA", "#9CC7E8", "#C6B4E5", "#F0A6A6"];

const STORAGE_ERROR_TRANSLATION_KEYS: Record<string, string> = {
  "IndexedDB is not available in this browser.": "fuelConsumption.storageIndexedDbUnavailable",
  "Could not open the fuel consumption converter database.": "fuelConsumption.storageOpenDatabase",
  "The fuel consumption converter database is blocked by another open connection.": "fuelConsumption.storageDatabaseBlocked",
  "Could not load saved fuel consumption conversions.": "fuelConsumption.storageLoadSaved",
  "Could not save the fuel consumption conversion.": "fuelConsumption.storageSaveSaved",
  "Saving the fuel consumption conversion was aborted.": "fuelConsumption.storageSaveAborted",
  "Could not delete the saved fuel consumption conversion.": "fuelConsumption.storageDeleteSaved",
  "Deleting the saved fuel consumption conversion was aborted.": "fuelConsumption.storageDeleteAborted",
  "Could not load recent fuel consumption conversions.": "fuelConsumption.storageLoadRecent",
  "Could not update recent fuel consumption conversions.": "fuelConsumption.storageUpdateRecent",
  "Updating recent fuel consumption conversions was aborted.": "fuelConsumption.storageUpdateRecentAborted",
};

function getLocalizedErrorMessage(
  reason: unknown,
  fallbackKey: string,
  t: ReturnType<typeof useLocalization>["t"],
): string {
  if (reason instanceof Error) {
    const translationKey = STORAGE_ERROR_TRANSLATION_KEYS[reason.message];
    if (translationKey) return t(translationKey);
  }

  return t(fallbackKey);
}

type UnitPickerProps = {
  label: string;
  searchLabel: string;
  unitId: string;
  onChange: (unitId: string) => void;
};

function UnitPicker({ label, searchLabel, unitId, onChange }: UnitPickerProps) {
  const { t } = useLocalization();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<FuelConsumptionUnitCategory | "All">("All");

  const selected = getFuelConsumptionUnit(unitId);

  const unitNameKeys: Record<string, string> = {
    "l-100km": "fuelConsumption.unitLitersPer100Km",
    "km-l": "fuelConsumption.unitKilometersPerLiter",
    "mpg-us": "fuelConsumption.unitMilesPerUsGallon",
    "mpg-uk": "fuelConsumption.unitMilesPerImperialGallon",
  };
  const categoryNameKeys: Record<FuelConsumptionUnitCategory, string> = {
    Metric: "fuelConsumption.categoryMetric",
    US: "fuelConsumption.categoryUs",
    "UK / Imperial": "fuelConsumption.categoryUkImperial",
  };
  const getUnitName = (id: string) => t(unitNameKeys[id] ?? id);
  const getCategoryName = (value: FuelConsumptionUnitCategory | "All") =>
    value === "All" ? t("fuelConsumption.allCategories") : t(categoryNameKeys[value]);

  const filteredUnits = useMemo(() => {
    const query = search.trim().toLowerCase();

    return FUEL_CONSUMPTION_UNITS.filter((unit) => {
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
          <strong>{selected?.symbol ?? t("fuelConsumption.selectUnit")}</strong>
          <small>{selected ? getUnitName(selected.id) : t("fuelConsumption.chooseUnit")}</small>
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
            placeholder={t("fuelConsumption.searchUnits")}
            aria-label={searchLabel}
            autoFocus
          />

          <div className="weight-unit-categories">
            <button
              type="button"
              className={category === "All" ? "is-active" : ""}
              onClick={() => setCategory("All")}
            >
              {t("fuelConsumption.allCategories")}
            </button>
            {FUEL_CONSUMPTION_UNIT_CATEGORIES.map((item) => (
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
              <p className="weight-no-units">{t("fuelConsumption.noMatchingUnits")}</p>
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

export default function FuelConsumptionConverterWorkspace() {
  const { t, direction, language } = useLocalization();
  const toolContent = getToolContent(language, "fuel-consumption-converter");
  const localizationRef = useRef(t);
  useEffect(() => {
    localizationRef.current = t;
  }, [t]);
  const [fromUnitId, setFromUnitId] = useState("l-100km");
  const [toUnitId, setToUnitId] = useState("km-l");
  const [fromValue, setFromValue] = useState("8");
  const [toValue, setToValue] = useState("12.5");
  const [activeSide, setActiveSide] = useState<"from" | "to">("from");

  const [saved, setSaved] = useState<SavedFuelConsumptionConversion[]>([]);
  const [recent, setRecent] = useState<RecentFuelConsumptionConversion[]>([]);
  const [saveName, setSaveName] = useState("");
  const [saveColor, setSaveColor] = useState(SAVE_COLORS[0]);
  const [showSaveForm, setShowSaveForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [historyEnabled, setHistoryEnabled] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fromUnit = getFuelConsumptionUnit(fromUnitId);
  const toUnit = getFuelConsumptionUnit(toUnitId);

  useEffect(() => {
    let mounted = true;

    Promise.all([
      getSavedFuelConsumptionConversions(),
      getRecentFuelConsumptionConversions(),
    ])
      .then(([savedItems, recentItems]) => {
        if (!mounted) return;
        setSaved(savedItems);
        setRecent(recentItems);
      })
      .catch((reason: unknown) => {
        if (mounted) {
          setError(getLocalizedErrorMessage(reason, "fuelConsumption.errorLoadData", localizationRef.current));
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

    const parsedFrom = parseFuelConsumption(fromValue);
    const parsedTo = parseFuelConsumption(toValue);

    if (parsedFrom === null || parsedTo === null || !Number.isFinite(parsedFrom) || !Number.isFinite(parsedTo)) return;

        const timer = window.setTimeout(async () => {
      try {
        const existing = await getRecentFuelConsumptionConversions();
        const latest = existing[0];

        if (
          latest &&
          latest.fromUnitId === fromUnitId &&
          latest.toUnitId === toUnitId &&
          latest.fromValue === fromValue
        ) {
          setRecent(existing);
          return;
        }

        const item: RecentFuelConsumptionConversion = {
          id: makeId(),
          fromUnitId,
          toUnitId,
          fromValue,
          toValue,
          createdAt: new Date().toISOString(),
        };

        await addRecentFuelConsumptionConversion(item);
        const items = await getRecentFuelConsumptionConversions();
        setRecent(items);
      } catch (reason) {
        setError(getLocalizedErrorMessage(reason, "fuelConsumption.errorSaveRecent", localizationRef.current));
      }
    }, 700);

    return () => window.clearTimeout(timer);
  }, [fromValue, toValue, fromUnitId, toUnitId, historyEnabled, loading]);

  function updateFromValue(value: string) {
    setFromValue(value);
    setActiveSide("from");
    setHistoryEnabled(true);

    const parsed = parseFuelConsumption(value);
    setToValue(parsed === null ? "" : formatFuelConsumptionValue(convertFuelConsumption(parsed, fromUnitId, toUnitId)));
    setMessage("");
  }

  function updateToValue(value: string) {
    setToValue(value);
    setActiveSide("to");
    setHistoryEnabled(true);

    const parsed = parseFuelConsumption(value);
    setFromValue(parsed === null ? "" : formatFuelConsumptionValue(convertFuelConsumption(parsed, toUnitId, fromUnitId)));
    setMessage("");
  }

  function recalculate(nextFromId: string, nextToId: string) {
    if (activeSide === "from") {
      const parsed = parseFuelConsumption(fromValue);
      setToValue(parsed === null ? "" : formatFuelConsumptionValue(convertFuelConsumption(parsed, nextFromId, nextToId)));
    } else {
      const parsed = parseFuelConsumption(toValue);
      setFromValue(parsed === null ? "" : formatFuelConsumptionValue(convertFuelConsumption(parsed, nextToId, nextFromId)));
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
      getSavedFuelConsumptionConversions(),
      getRecentFuelConsumptionConversions(),
    ]);
    setSaved(savedItems);
    setRecent(recentItems);
  }

  async function handleSave() {
    const name = saveName.trim();
    if (!name) {
      setError(t("fuelConsumption.enterName"));
      return;
    }

    const parsedFrom = parseFuelConsumption(fromValue);
    const parsedTo = parseFuelConsumption(toValue);

    if (
      parsedFrom === null ||
      parsedTo === null ||
      !Number.isFinite(parsedFrom) ||
      !Number.isFinite(parsedTo)
    ) {
      setError(t("fuelConsumption.enterFiniteNonNegative"));
      return;
    }

    setBusy(true);
    setError("");
    try {
      const now = new Date().toISOString();
      const item: SavedFuelConsumptionConversion = {
        id: makeId(),
        name,
        color: saveColor,
        fromUnitId,
        toUnitId,
        fromValue,
        createdAt: now,
        updatedAt: now,
      };

      await saveFuelConsumptionConversion(item);
      await refreshLists();
      setSaveName("");
      setShowSaveForm(false);
      setMessage(t("fuelConsumption.conversionSaved"));
    } catch (reason) {
      setError(getLocalizedErrorMessage(reason, "fuelConsumption.errorSave", t));
    } finally {
      setBusy(false);
    }
  }

  function loadSaved(item: SavedFuelConsumptionConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(formatFuelConsumptionValue(convertFuelConsumption(Number(item.fromValue), item.fromUnitId, item.toUnitId)));
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("fuelConsumption.loadedSaved", { name: item.name }));
    setError("");
  }

  function loadRecent(item: RecentFuelConsumptionConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(item.toValue);
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("fuelConsumption.recentLoaded"));
    setError("");
  }

  async function renameSaved(item: SavedFuelConsumptionConversion) {
    const nextName = window.prompt(t("fuelConsumption.renamePrompt"), item.name);
    if (nextName === null || !nextName.trim()) return;

    setBusy(true);
    try {
      await saveFuelConsumptionConversion({
        ...item,
        name: nextName.trim(),
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
      setMessage(t("fuelConsumption.savedRenamed"));
      setError("");
    } catch (reason) {
      setError(getLocalizedErrorMessage(reason, "fuelConsumption.errorRename", t));
    } finally {
      setBusy(false);
    }
  }

  async function changeSavedColor(item: SavedFuelConsumptionConversion) {
    const currentIndex = SAVE_COLORS.indexOf(item.color);
    const nextColor = SAVE_COLORS[(currentIndex + 1) % SAVE_COLORS.length];

    setBusy(true);
    try {
      await saveFuelConsumptionConversion({
        ...item,
        color: nextColor,
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
    } catch (reason) {
      setError(getLocalizedErrorMessage(reason, "fuelConsumption.errorUpdateColor", t));
    } finally {
      setBusy(false);
    }
  }

  async function removeSaved(item: SavedFuelConsumptionConversion) {
    if (!window.confirm(t("fuelConsumption.deleteConfirm", { name: item.name }))) return;

    setBusy(true);
    try {
      await deleteSavedFuelConsumptionConversion(item.id);
      await refreshLists();
      setMessage(t("fuelConsumption.savedDeleted"));
      setError("");
    } catch (reason) {
      setError(getLocalizedErrorMessage(reason, "fuelConsumption.errorDelete", t));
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
      setError(t("fuelConsumption.errorClipboard"));
    }
  }

  const conversionExpression = `${fromValue || "0"} ${fromUnit?.symbol ?? ""} = ${toValue || "0"} ${toUnit?.symbol ?? ""}`;

  return (
    <div className={`${styles.workspace} weight-converter-workspace fuel-consumption-converter-workspace`} dir={direction}>
      <section className="weight-converter-panel" aria-label={t("fuelConsumption.panelLabel")}>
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
            <UnitPicker
              label={t("fuelConsumption.from")}
              searchLabel={t("fuelConsumption.searchFromUnits")}
              unitId={fromUnitId}
              onChange={changeFromUnit}
            />
            <input
              className="weight-value-input"
              type="text"
                            
              inputMode="decimal"
              value={fromValue}
              onChange={(event) => updateFromValue(event.target.value)}
              aria-label={t("fuelConsumption.valueToConvertFrom")}
              placeholder={t("fuelConsumption.enterValue")}
            />
          </div>

          <button
            type="button"
            className="weight-swap-button"
            onClick={swapUnits}
            aria-label={t("fuelConsumption.swapUnits")}
            title={t("fuelConsumption.swapUnits")}
          >
            ג‡„
          </button>

          <div className="weight-value-card">
            <UnitPicker
              label={t("fuelConsumption.to")}
              searchLabel={t("fuelConsumption.searchToUnits")}
              unitId={toUnitId}
              onChange={changeToUnit}
            />
            <input
              className="weight-value-input"
              type="text"
                            
              inputMode="decimal"
              value={toValue}
              onChange={(event) => updateToValue(event.target.value)}
              aria-label={t("fuelConsumption.convertedValue")}
              placeholder={t("fuelConsumption.enterValue")}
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
            {t("fuelConsumption.saveConversion")}
          </button>
          <button
            type="button"
            className="weight-secondary-button"
            onClick={() => void copyText(toValue, t("fuelConsumption.resultCopied"))}
            disabled={!toValue}
          >
            {t("fuelConsumption.copyResult")}
          </button>
          <button
            type="button"
            className="weight-secondary-button"
            onClick={() => void copyText(conversionExpression, t("fuelConsumption.conversionCopied"))}
            disabled={!fromValue || !toValue}
          >
            {t("fuelConsumption.copyConversion")}
          </button>
        </div>

        {showSaveForm && (
          <div className="weight-save-form">
            <label>
              {t("fuelConsumption.conversionName")}
              <input
                type="text"
                value={saveName}
                onChange={(event) => setSaveName(event.target.value)}
                placeholder={t("fuelConsumption.exampleName")}
                maxLength={60}
              />
            </label>
            <div className="weight-save-colors" aria-label={t("fuelConsumption.chooseColor")}>
              {SAVE_COLORS.map((color) => (
                <button
                  type="button"
                  key={color}
                  className={saveColor === color ? "is-selected" : ""}
                  style={{ backgroundColor: color }}
                  aria-label={t("fuelConsumption.chooseColorValue", { color })}
                  aria-pressed={saveColor === color}
                  onClick={() => setSaveColor(color)}
                />
              ))}
            </div>
            <div className="weight-save-form-actions">
              <button type="button" className="weight-secondary-button" onClick={() => setShowSaveForm(false)}>
                {t("fuelConsumption.cancel")}
              </button>
              <button type="button" className="weight-primary-button" onClick={() => void handleSave()} disabled={busy}>
                {busy ? t("fuelConsumption.saving") : t("fuelConsumption.save")}
              </button>
            </div>
          </div>
        )}
      </section>

      <div className="weight-library-layout">
      <section className="weight-library-panel" aria-label={t("fuelConsumption.savedConversions")}>
        <div className="weight-section-heading">
          <div>
            <h2>{t("fuelConsumption.savedConversions")}</h2>
            <p>{t("fuelConsumption.savedShortcuts")}</p>
          </div>
          <span>{saved.length}</span>
        </div>

        {loading ? (
          <p className="weight-empty-state">{t("fuelConsumption.loadingSaved")}</p>
        ) : saved.length === 0 ? (
          <p className="weight-empty-state">{t("fuelConsumption.emptySaved")}</p>
        ) : (
          <div className="weight-saved-grid">
            {saved.map((item) => (
              <article className="weight-saved-card" key={item.id} style={{ borderTopColor: item.color }}>
                <button
                  type="button"
                  className="weight-saved-load"
                  onClick={() => loadSaved(item)}
                  title={t("fuelConsumption.loadSaved", { name: item.name })}
                >
                  <strong>{item.name}</strong>
                  <span>{item.fromValue} {getFuelConsumptionUnit(item.fromUnitId)?.symbol} ג†’ {getFuelConsumptionUnit(item.toUnitId)?.symbol}</span>
                </button>
                <div className="weight-saved-tools">
                  <button type="button" onClick={() => void renameSaved(item)} disabled={busy} aria-label={t("fuelConsumption.renameSaved", { name: item.name })}>{t("fuelConsumption.rename")}</button>
                  <button type="button" onClick={() => void changeSavedColor(item)} disabled={busy} aria-label={t("fuelConsumption.changeSavedColor", { name: item.name })}>{t("fuelConsumption.color")}</button>
                  <button type="button" onClick={() => void removeSaved(item)} disabled={busy} aria-label={t("fuelConsumption.deleteSaved", { name: item.name })}>{t("fuelConsumption.delete")}</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="weight-library-panel weight-recent-panel" aria-label={t("fuelConsumption.recentConversions")}>
        <div className="weight-section-heading">
          <div>
            <h2>{t("fuelConsumption.recentConversions")}</h2>
            <p>{t("fuelConsumption.latestCalculations")}</p>
          </div>
          <span>{recent.length}</span>
        </div>

        {loading ? (
          <p className="weight-empty-state">{t("fuelConsumption.loadingHistory")}</p>
        ) : recent.length === 0 ? (
          <p className="weight-empty-state">{t("fuelConsumption.emptyRecent")}</p>
        ) : (
          <div className="weight-recent-list">
            {recent.slice(0, 10).map((item) => (
              <button
                type="button"
                className="weight-recent-item"
                key={item.id}
                onClick={() => loadRecent(item)}
              >
                <span>{item.fromValue} {getFuelConsumptionUnit(item.fromUnitId)?.symbol}</span>
                <span className="weight-recent-arrow">ג†’</span>
                <strong>{item.toValue} {getFuelConsumptionUnit(item.toUnitId)?.symbol}</strong>
                <time>{new Date(item.createdAt).toLocaleString(language)}</time>
              </button>
            ))}
          </div>
        )}
      </section>
      </div>

      {error && <p className="weight-feedback is-error" role="alert">{error}</p>}
      {message && <p className="weight-feedback" role="status">{message}</p>}
      <img src="/images/explanatory-illustration/fuel-consumption-converter-illustration.png" alt="Fuel consumption conversion showing equivalent values in liters per 100 kilometers, kilometers per liter, and miles per gallon" className="tool-explanatory-illustration" />

<ToolExplanation content={toolContent} />
    </div>
  );
}
