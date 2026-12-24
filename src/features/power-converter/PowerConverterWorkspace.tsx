"use client";

import styles from "./PowerConverterWorkspace.module.css";
import { useEffect, useMemo, useRef, useState } from "react";
import useLocalization from "../localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import {
  POWER_UNIT_CATEGORIES,
  POWER_UNITS,
  convertPower,
  formatPowerValue,
  parsePower,
  getPowerUnit,
  type PowerUnitCategory,
} from "./powerUnits";
import {
  addRecentPowerConversion,
  deleteSavedPowerConversion,
  getRecentPowerConversions,
  getSavedPowerConversions,
  savePowerConversion,
  type RecentPowerConversion,
  type SavedPowerConversion,
} from "./powerConverterStorage";

const SAVE_COLORS = ["#FFB36B", "#F4D06F", "#A8D5BA", "#9CC7E8", "#C6B4E5", "#F0A6A6"];

const POWER_STORAGE_ERROR_TRANSLATION_KEYS: Record<string, string> = {
  "IndexedDB is not available in this browser.": "powerConverter.storageIndexedDbUnavailable",
  "Could not open the power converter database.": "powerConverter.storageOpenDatabase",
  "The power converter database is blocked by another open connection.": "powerConverter.storageDatabaseBlocked",
  "Could not load saved power conversions.": "powerConverter.storageLoadSaved",
  "Could not save the power conversion.": "powerConverter.storageSaveSaved",
  "Saving the power conversion was aborted.": "powerConverter.storageSaveAborted",
  "Could not delete the saved power conversion.": "powerConverter.storageDeleteSaved",
  "Deleting the saved power conversion was aborted.": "powerConverter.storageDeleteAborted",
  "Could not load recent power conversions.": "powerConverter.storageLoadRecent",
  "Could not update recent power conversions.": "powerConverter.storageUpdateRecent",
  "Updating recent power conversions was aborted.": "powerConverter.storageUpdateRecentAborted",
};

function getLocalizedPowerErrorMessage(
  reason: unknown,
  fallbackKey: string,
  t: ReturnType<typeof useLocalization>["t"],
): string {
  if (reason instanceof Error) {
    const translationKey = POWER_STORAGE_ERROR_TRANSLATION_KEYS[reason.message];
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
  const [category, setCategory] = useState<PowerUnitCategory | "All">("All");

  const selected = getPowerUnit(unitId);
  const unitNameKeys: Record<string, string> = {
    watt: "powerConverter.unitWatt",
    kilowatt: "powerConverter.unitKilowatt",
    megawatt: "powerConverter.unitMegawatt",
    horsepower: "powerConverter.unitHorsepower",
    "btu-per-hour": "powerConverter.unitBtuPerHour",
    kva: "powerConverter.unitKva",
  };
  const categoryNameKeys: Record<PowerUnitCategory, string> = {
    "Metric & SI": "powerConverter.categoryMetricSi",
    "Imperial & US": "powerConverter.categoryImperialUs",
    Electrical: "powerConverter.categoryElectrical",
  };
  const getUnitName = (id: string) => t(unitNameKeys[id] ?? id);
  const getCategoryName = (value: PowerUnitCategory | "All") =>
    value === "All" ? t("powerConverter.allCategories") : t(categoryNameKeys[value]);

  const filteredUnits = useMemo(() => {
    const query = search.trim().toLowerCase();

    return POWER_UNITS.filter((unit) => {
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
          <strong>{selected?.symbol ?? t("powerConverter.selectUnit")}</strong>
          <small>{selected ? getUnitName(selected.id) : t("powerConverter.chooseUnit")}</small>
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
            placeholder={t("powerConverter.searchUnits")}
            aria-label={searchLabel}
            autoFocus
          />

          <div className="weight-unit-categories">
            <button
              type="button"
              className={category === "All" ? "is-active" : ""}
              onClick={() => setCategory("All")}
            >
              {t("powerConverter.allCategories")}
            </button>
            {POWER_UNIT_CATEGORIES.map((item) => (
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
              <p className="weight-no-units">{t("powerConverter.noMatchingUnits")}</p>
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

export default function PowerConverterWorkspace() {
  const { t, language, direction } = useLocalization();
  const toolContent = getToolContent(language, "power-converter");
  const localizationRef = useRef(t);
  useEffect(() => {
    localizationRef.current = t;
  }, [t]);

  const [fromUnitId, setFromUnitId] = useState("watt");
  const [toUnitId, setToUnitId] = useState("kilowatt");
  const [fromValue, setFromValue] = useState("1000");
  const [toValue, setToValue] = useState("1");
  const [powerFactor, setPowerFactor] = useState(1);
  const [activeSide, setActiveSide] = useState<"from" | "to">("from");

  const [saved, setSaved] = useState<SavedPowerConversion[]>([]);
  const [recent, setRecent] = useState<RecentPowerConversion[]>([]);
  const [saveName, setSaveName] = useState("");
  const [saveColor, setSaveColor] = useState(SAVE_COLORS[0]);
  const [showSaveForm, setShowSaveForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [historyEnabled, setHistoryEnabled] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fromUnit = getPowerUnit(fromUnitId);
  const toUnit = getPowerUnit(toUnitId);

  useEffect(() => {
    let mounted = true;

    Promise.all([
      getSavedPowerConversions(),
      getRecentPowerConversions(),
    ])
      .then(([savedItems, recentItems]) => {
        if (!mounted) return;
        setSaved(savedItems);
        setRecent(recentItems);
      })
      .catch((reason: unknown) => {
        if (mounted) {
          setError(getLocalizedPowerErrorMessage(reason, "powerConverter.errorLoadData", localizationRef.current));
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

    const parsedFrom = parsePower(fromValue);
    const parsedTo = parsePower(toValue);

    if (parsedFrom === null || parsedTo === null) return;

        const timer = window.setTimeout(async () => {
      try {
        const existing = await getRecentPowerConversions();
        const latest = existing[0];

        if (
          latest &&
          latest.fromUnitId === fromUnitId &&
          latest.toUnitId === toUnitId &&
          latest.fromValue === fromValue &&
          latest.toValue === toValue && latest.powerFactor === powerFactor
        ) {
          setRecent(existing);
          return;
        }

        const item: RecentPowerConversion = {
          id: makeId(),
          fromUnitId,
          toUnitId,
          fromValue,
          toValue,
          powerFactor,
          createdAt: new Date().toISOString(),
        };

        await addRecentPowerConversion(item);
        const items = await getRecentPowerConversions();
        setRecent(items);
      } catch (reason) {
        setError(getLocalizedPowerErrorMessage(reason, "powerConverter.errorSaveRecent", localizationRef.current));
      }
    }, 700);

    return () => window.clearTimeout(timer);
  }, [fromValue, toValue, fromUnitId, toUnitId, powerFactor, historyEnabled, loading]);

  function updateFromValue(value: string) {
    setFromValue(value);
    setActiveSide("from");
    setHistoryEnabled(true);

    const parsed = parsePower(value);
    setToValue(parsed === null ? "" : formatPowerValue(convertPower(parsed, fromUnitId, toUnitId, powerFactor)));
    setMessage("");
  }

  function updateToValue(value: string) {
    setToValue(value);
    setActiveSide("to");
    setHistoryEnabled(true);

    const parsed = parsePower(value);
    setFromValue(parsed === null ? "" : formatPowerValue(convertPower(parsed, toUnitId, fromUnitId, powerFactor)));
    setMessage("");
  }

  function updatePowerFactor(value: number) {
    const nextFactor = Math.min(1, Math.max(0.01, value));
    setPowerFactor(nextFactor);

    if (fromUnitId === "kva" || toUnitId === "kva") {
      if (activeSide === "from") {
        const parsed = parsePower(fromValue);
        setToValue(parsed === null ? "" : formatPowerValue(convertPower(parsed, fromUnitId, toUnitId, nextFactor)));
      } else {
        const parsed = parsePower(toValue);
        setFromValue(parsed === null ? "" : formatPowerValue(convertPower(parsed, toUnitId, fromUnitId, nextFactor)));
      }
    }

    setHistoryEnabled(true);
    setMessage("");
  }
  function recalculate(nextFromId: string, nextToId: string) {
    if (activeSide === "from") {
      const parsed = parsePower(fromValue);
      setToValue(parsed === null ? "" : formatPowerValue(convertPower(parsed, nextFromId, nextToId, powerFactor)));
    } else {
      const parsed = parsePower(toValue);
      setFromValue(parsed === null ? "" : formatPowerValue(convertPower(parsed, nextToId, nextFromId, powerFactor)));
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
      getSavedPowerConversions(),
      getRecentPowerConversions(),
    ]);
    setSaved(savedItems);
    setRecent(recentItems);
  }

  async function handleSave() {
    const name = saveName.trim();
    if (!name) {
      setError(t("powerConverter.enterName"));
      return;
    }

    if (parsePower(fromValue) === null || parsePower(toValue) === null) {
      setError(t("powerConverter.enterValidPower"));
      return;
    }

    setBusy(true);
    setError("");
    try {
      const now = new Date().toISOString();
      const item: SavedPowerConversion = {
        id: makeId(),
        name,
        color: saveColor,
        fromUnitId,
        toUnitId,
        fromValue,
        powerFactor,
        createdAt: now,
        updatedAt: now,
      };

      await savePowerConversion(item);
      await refreshLists();
      setSaveName("");
      setShowSaveForm(false);
      setMessage(t("powerConverter.conversionSaved"));
    } catch (reason) {
      setError(getLocalizedPowerErrorMessage(reason, "powerConverter.errorSave", t));
    } finally {
      setBusy(false);
    }
  }

  function loadSaved(item: SavedPowerConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setPowerFactor(item.powerFactor);
    setFromValue(item.fromValue);
    setToValue(formatPowerValue(convertPower(Number(item.fromValue), item.fromUnitId, item.toUnitId, item.powerFactor)));
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("powerConverter.loadedSaved", { name: item.name }));
    setError("");
  }

  function loadRecent(item: RecentPowerConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setPowerFactor(item.powerFactor);
    setFromValue(item.fromValue);
    setToValue(item.toValue);
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("powerConverter.recentLoaded"));
    setError("");
  }

  async function renameSaved(item: SavedPowerConversion) {
    const nextName = window.prompt(t("powerConverter.renamePrompt"), item.name);
    if (nextName === null || !nextName.trim()) return;

    setBusy(true);
    try {
      await savePowerConversion({
        ...item,
        name: nextName.trim(),
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
      setMessage(t("powerConverter.savedRenamed"));
      setError("");
    } catch (reason) {
      setError(getLocalizedPowerErrorMessage(reason, "powerConverter.errorRename", t));
    } finally {
      setBusy(false);
    }
  }

  async function changeSavedColor(item: SavedPowerConversion) {
    const currentIndex = SAVE_COLORS.indexOf(item.color);
    const nextColor = SAVE_COLORS[(currentIndex + 1) % SAVE_COLORS.length];

    setBusy(true);
    try {
      await savePowerConversion({
        ...item,
        color: nextColor,
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
    } catch (reason) {
      setError(getLocalizedPowerErrorMessage(reason, "powerConverter.errorUpdateColor", t));
    } finally {
      setBusy(false);
    }
  }

  async function removeSaved(item: SavedPowerConversion) {
    if (!window.confirm(t("powerConverter.deleteConfirm", { name: item.name }))) return;

    setBusy(true);
    try {
      await deleteSavedPowerConversion(item.id);
      await refreshLists();
      setMessage(t("powerConverter.savedDeleted"));
      setError("");
    } catch (reason) {
      setError(getLocalizedPowerErrorMessage(reason, "powerConverter.errorDelete", t));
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
      setError(t("powerConverter.errorClipboard"));
    }
  }

  const conversionExpression = `${fromValue || "0"} ${fromUnit?.symbol ?? ""} = ${toValue || "0"} ${toUnit?.symbol ?? ""}`;

  return (
    <div className={`${styles.workspace} power-converter-workspace weight-converter-workspace`} dir={direction}>
      <section className="weight-converter-panel" aria-label={t("powerConverter.panelLabel")}>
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
              label={t("powerConverter.from")}
              searchLabel={t("powerConverter.searchFromUnits")}
              unitId={fromUnitId}
              onChange={changeFromUnit}
            />
            <input
              className="weight-value-input"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={fromValue}
              onChange={(event) => updateFromValue(event.target.value)}
              aria-label={t("powerConverter.valueToConvertFrom")}
              placeholder={t("powerConverter.enterValue")}
            />
          </div>

          <button
            type="button"
            className="weight-swap-button"
            onClick={swapUnits}
            aria-label={t("powerConverter.swapUnits")}
            title={t("powerConverter.swapUnits")}
          >
            ג‡„
          </button>

          <div className="weight-value-card">
            <UnitPicker
              label={t("powerConverter.to")}
              searchLabel={t("powerConverter.searchToUnits")}
              unitId={toUnitId}
              onChange={changeToUnit}
            />
            <input
              className="weight-value-input"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={toValue}
              onChange={(event) => updateToValue(event.target.value)}
              aria-label={t("powerConverter.convertedValue")}
              placeholder={t("powerConverter.enterValue")}
            />
          </div>
        </div>

        {(fromUnitId === "kva" || toUnitId === "kva") && (
          <div className="weight-power-factor">
            <label className="weight-field-label" htmlFor="power-factor-slider">
              {t("powerConverter.powerFactor")}
              <span className="weight-power-factor-value">{powerFactor.toFixed(2)}</span>
            </label>
            <input
              id="power-factor-slider"
              className="weight-power-factor-slider"
              type="range"
              min="0.01"
              max="1"
              step="0.01"
              value={powerFactor}
              onChange={(event) => updatePowerFactor(Number(event.target.value))}
              aria-label={t("powerConverter.powerFactor")}
            />
            <div className="weight-power-factor-range">
              <span>0.01</span>
              <span>1.00</span>
            </div>
          </div>
        )}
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
            {t("powerConverter.saveConversion")}
          </button>
          <button
            type="button"
            className="weight-secondary-button"
            onClick={() => void copyText(toValue, t("powerConverter.resultCopied"))}
            disabled={!toValue}
          >
            {t("powerConverter.copyResult")}
          </button>
          <button
            type="button"
            className="weight-secondary-button"
            onClick={() => void copyText(conversionExpression, t("powerConverter.conversionCopied"))}
            disabled={!fromValue || !toValue}
          >
            {t("powerConverter.copyConversion")}
          </button>
        </div>

        {showSaveForm && (
          <div className="weight-save-form">
            <label>
              {t("powerConverter.conversionName")}
              <input
                type="text"
                value={saveName}
                onChange={(event) => setSaveName(event.target.value)}
                placeholder={t("powerConverter.exampleName")}
                maxLength={60}
              />
            </label>
            <div className="weight-save-colors" aria-label={t("powerConverter.chooseColor")}>
              {SAVE_COLORS.map((color) => (
                <button
                  type="button"
                  key={color}
                  className={saveColor === color ? "is-selected" : ""}
                  style={{ backgroundColor: color }}
                  aria-label={t("powerConverter.chooseColorValue", { color })}
                  aria-pressed={saveColor === color}
                  onClick={() => setSaveColor(color)}
                />
              ))}
            </div>
            <div className="weight-save-form-actions">
              <button type="button" className="weight-secondary-button" onClick={() => setShowSaveForm(false)}>
                {t("powerConverter.cancel")}
              </button>
              <button type="button" className="weight-primary-button" onClick={() => void handleSave()} disabled={busy}>
                {busy ? t("powerConverter.saving") : t("powerConverter.save")}
              </button>
            </div>
          </div>
        )}
      </section>

      <div className="weight-library-layout">
      <section className="weight-library-panel" aria-label={t("powerConverter.savedConversions")}>
        <div className="weight-section-heading">
          <div>
            <h2>{t("powerConverter.savedConversions")}</h2>
            <p>{t("powerConverter.savedShortcuts")}</p>
          </div>
          <span>{saved.length}</span>
        </div>

        {loading ? (
          <p className="weight-empty-state">{t("powerConverter.loadingSaved")}</p>
        ) : saved.length === 0 ? (
          <p className="weight-empty-state">{t("powerConverter.emptySaved")}</p>
        ) : (
          <div className="weight-saved-grid">
            {saved.map((item) => (
              <article className="weight-saved-card" key={item.id} style={{ borderTopColor: item.color }}>
                <button
                  type="button"
                  className="weight-saved-load"
                  onClick={() => loadSaved(item)}
                  title={t("powerConverter.loadSaved", { name: item.name })}
                >
                  <strong>{item.name}</strong>
                  <span>{item.fromValue} {getPowerUnit(item.fromUnitId)?.symbol} ג†’ {getPowerUnit(item.toUnitId)?.symbol}</span>
                </button>
                <div className="weight-saved-tools">
                  <button type="button" onClick={() => void renameSaved(item)} disabled={busy} aria-label={t("powerConverter.renameSaved", { name: item.name })}>{t("powerConverter.rename")}</button>
                  <button type="button" onClick={() => void changeSavedColor(item)} disabled={busy} aria-label={t("powerConverter.changeSavedColor", { name: item.name })}>{t("powerConverter.color")}</button>
                  <button type="button" onClick={() => void removeSaved(item)} disabled={busy} aria-label={t("powerConverter.deleteSaved", { name: item.name })}>{t("powerConverter.delete")}</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="weight-library-panel weight-recent-panel" aria-label={t("powerConverter.recentConversions")}>
        <div className="weight-section-heading">
          <div>
            <h2>{t("powerConverter.recentConversions")}</h2>
            <p>{t("powerConverter.latestCalculations")}</p>
          </div>
          <span>{recent.length}</span>
        </div>

        {loading ? (
          <p className="weight-empty-state">{t("powerConverter.loadingHistory")}</p>
        ) : recent.length === 0 ? (
          <p className="weight-empty-state">{t("powerConverter.emptyRecent")}</p>
        ) : (
          <div className="weight-recent-list">
            {recent.slice(0, 10).map((item) => (
              <button
                type="button"
                className="weight-recent-item"
                key={item.id}
                onClick={() => loadRecent(item)}
              >
                <span>{item.fromValue} {getPowerUnit(item.fromUnitId)?.symbol}</span>
                <span className="weight-recent-arrow">ג†’</span>
                <strong>{item.toValue} {getPowerUnit(item.toUnitId)?.symbol}</strong>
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
          src="/images/explanatory-illustration/power-converter-illustration.png"
          alt="Power conversion showing one kilowatt equivalent to one thousand watts and approximately one point three four horsepower"
          loading="lazy"
        />
      </div>
<ToolExplanation content={toolContent} />
    </div>
  );
}
