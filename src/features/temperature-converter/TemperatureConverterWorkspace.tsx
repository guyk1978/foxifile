"use client";

import styles from "./TemperatureConverterWorkspace.module.css";
import { useEffect, useMemo, useState } from "react";
import useLocalization from "@/features/localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import {
  TEMPERATURE_UNIT_CATEGORIES,
  TEMPERATURE_UNITS,
  convertTemperature,
  formatTemperatureValue,
  getTemperatureUnit,
  type TemperatureUnitCategory,
} from "./temperatureUnits";
import {
  addRecentTemperatureConversion,
  deleteSavedTemperatureConversion,
  getRecentTemperatureConversions,
  getSavedTemperatureConversions,
  saveTemperatureConversion,
  type RecentTemperatureConversion,
  type SavedTemperatureConversion,
} from "./temperatureConverterStorage";

const SAVE_COLORS = ["#FFB36B", "#F4D06F", "#A8D5BA", "#9CC7E8", "#C6B4E5", "#F0A6A6"];


function getLocalizedTemperatureUnitName(
  unitId: string,
  fallback: string,
  t: ReturnType<typeof useLocalization>["t"],
) {
  switch (unitId) {
    case "celsius":
      return t("temperature.unitCelsius");
    case "fahrenheit":
      return t("temperature.unitFahrenheit");
    case "kelvin":
      return t("temperature.unitKelvin");
    default:
      return fallback;
  }
}
type UnitPickerProps = {
  label: string;
  unitId: string;
  onChange: (unitId: string) => void;
  t: ReturnType<typeof useLocalization>["t"];
};

function UnitPicker({ label, unitId, onChange, t }: UnitPickerProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<TemperatureUnitCategory | "All">("All");

  const selected = getTemperatureUnit(unitId);
  const filteredUnits = useMemo(() => {
    const query = search.trim().toLowerCase();

    return TEMPERATURE_UNITS.filter((unit) => {
      const matchesCategory = category === "All" || unit.category === category;
      const localizedName = getLocalizedTemperatureUnitName(unit.id, unit.name, t);
      const matchesSearch =
        !query ||
        unit.name.toLowerCase().includes(query) ||
        localizedName.toLowerCase().includes(query) ||
        unit.symbol.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [category, search, t]);

  return (
    <div className="temperature-unit-picker">
      <span className="temperature-field-label">{t(label === "From" ? "angle.from" : "angle.to")}</span>
      <button
        type="button"
        className="temperature-unit-trigger"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span>
          <strong>{selected?.symbol ?? t("angle.selectUnit")}</strong>
          <small>{selected ? getLocalizedTemperatureUnitName(selected.id, selected.name, t) : t("angle.chooseUnit")}</small>
        </span>
        <span className="temperature-chevron" aria-hidden="true">ג„</span>
      </button>

      {open && (
        <div className="temperature-unit-menu">
          <input
            className="temperature-unit-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t("angle.searchUnits")}
            aria-label={`${t(label === "From" ? "angle.from" : "angle.to")} ${t("angle.searchUnits").toLowerCase()}`}
            autoFocus
          />

          <div className="temperature-unit-categories">
            <button
              type="button"
              className={category === "All" ? "is-active" : ""}
              onClick={() => setCategory("All")}
            >
              {t("angle.allCategories")}
            </button>
            {TEMPERATURE_UNIT_CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                className={category === item ? "is-active" : ""}
                onClick={() => setCategory(item)}
              >
                {item === "Temperature" ? t("temperature.category") : item}
              </button>
            ))}
          </div>

          <div className="temperature-unit-options">
            {filteredUnits.length === 0 ? (
              <p className="temperature-no-units">{t("angle.noMatchingUnits")}</p>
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
                    <strong>{getLocalizedTemperatureUnitName(unit.id, unit.name, t)}</strong>
                    <small>{t("temperature.category")}</small>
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

function parseTemperature(value: string, unitId: string): number | null {
  if (!value.trim()) return null;

  const parsed = Number(value);
  const unit = getTemperatureUnit(unitId);

  return unit && Number.isFinite(parsed) && parsed >= unit.minimumValue
    ? parsed
    : null;
}

export default function TemperatureConverterWorkspace() {
  const { language, direction, t } = useLocalization();
  const toolContent = getToolContent(language, "temperature-converter");
  const [fromUnitId, setFromUnitId] = useState("celsius");
  const [toUnitId, setToUnitId] = useState("fahrenheit");
  const [fromValue, setFromValue] = useState("0");
  const [toValue, setToValue] = useState("32");
  const [activeSide, setActiveSide] = useState<"from" | "to">("from");

  const [saved, setSaved] = useState<SavedTemperatureConversion[]>([]);
  const [recent, setRecent] = useState<RecentTemperatureConversion[]>([]);
  const [saveName, setSaveName] = useState("");
  const [saveColor, setSaveColor] = useState(SAVE_COLORS[0]);
  const [showSaveForm, setShowSaveForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [historyEnabled, setHistoryEnabled] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fromUnit = getTemperatureUnit(fromUnitId);
  const toUnit = getTemperatureUnit(toUnitId);

  useEffect(() => {
    let mounted = true;

    Promise.all([
      getSavedTemperatureConversions(),
      getRecentTemperatureConversions(),
    ])
      .then(([savedItems, recentItems]) => {
        if (!mounted) return;
        setSaved(savedItems);
        setRecent(recentItems);
      })
      .catch(() => {
        if (mounted) {
          setError(t("angle.errorLoadData"));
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

    const parsedFrom = parseTemperature(fromValue, fromUnitId);
    const parsedTo = parseTemperature(toValue, toUnitId);

    if (parsedFrom === null || parsedTo === null) return;

        const timer = window.setTimeout(async () => {
      try {
        const existing = await getRecentTemperatureConversions();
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

        const item: RecentTemperatureConversion = {
          id: makeId(),
          fromUnitId,
          toUnitId,
          fromValue,
          toValue,
          createdAt: new Date().toISOString(),
        };

        await addRecentTemperatureConversion(item);
        const items = await getRecentTemperatureConversions();
        setRecent(items);
      } catch {
        setError(t("angle.errorSaveRecent"));
      }
    }, 700);

    return () => window.clearTimeout(timer);
  }, [fromValue, toValue, fromUnitId, toUnitId, historyEnabled, loading]);

  function updateFromValue(value: string) {
    setFromValue(value);
    setActiveSide("from");
    setHistoryEnabled(true);

    const parsed = parseTemperature(value, fromUnitId);
    setToValue(parsed === null ? "" : formatTemperatureValue(convertTemperature(parsed, fromUnitId, toUnitId)));
    setMessage("");
  }

  function updateToValue(value: string) {
    setToValue(value);
    setActiveSide("to");
    setHistoryEnabled(true);

    const parsed = parseTemperature(value, toUnitId);
    setFromValue(parsed === null ? "" : formatTemperatureValue(convertTemperature(parsed, toUnitId, fromUnitId)));
    setMessage("");
  }

  function recalculate(nextFromId: string, nextToId: string) {
    if (activeSide === "from") {
      const parsed = parseTemperature(fromValue, nextFromId);
      setToValue(parsed === null ? "" : formatTemperatureValue(convertTemperature(parsed, nextFromId, nextToId)));
    } else {
      const parsed = parseTemperature(toValue, nextToId);
      setFromValue(parsed === null ? "" : formatTemperatureValue(convertTemperature(parsed, nextToId, nextFromId)));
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
      getSavedTemperatureConversions(),
      getRecentTemperatureConversions(),
    ]);
    setSaved(savedItems);
    setRecent(recentItems);
  }

  async function handleSave() {
    const name = saveName.trim();
    if (!name) {
      setError(t("angle.enterName"));
      return;
    }

    if (parseTemperature(fromValue, fromUnitId) === null || parseTemperature(toValue, toUnitId) === null) {
      setError(t("angle.enterFiniteValues"));
      return;
    }

    setBusy(true);
    setError("");
    try {
      const now = new Date().toISOString();
      const item: SavedTemperatureConversion = {
        id: makeId(),
        name,
        color: saveColor,
        fromUnitId,
        toUnitId,
        fromValue,
        createdAt: now,
        updatedAt: now,
      };

      await saveTemperatureConversion(item);
      await refreshLists();
      setSaveName("");
      setShowSaveForm(false);
      setMessage(t("angle.conversionSaved"));
    } catch {
      setError(t("angle.errorSave"));
    } finally {
      setBusy(false);
    }
  }

  function loadSaved(item: SavedTemperatureConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(formatTemperatureValue(convertTemperature(Number(item.fromValue), item.fromUnitId, item.toUnitId)));
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("angle.loadedSaved", { name: item.name }));
    setError("");
  }

  function loadRecent(item: RecentTemperatureConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(item.toValue);
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("angle.recentLoaded"));
    setError("");
  }

  async function renameSaved(item: SavedTemperatureConversion) {
    const nextName = window.prompt(t("angle.renamePrompt"), item.name);
    if (nextName === null || !nextName.trim()) return;

    setBusy(true);
    try {
      await saveTemperatureConversion({
        ...item,
        name: nextName.trim(),
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
      setMessage(t("angle.savedRenamed"));
      setError("");
    } catch {
      setError(t("angle.errorRename"));
    } finally {
      setBusy(false);
    }
  }

  async function changeSavedColor(item: SavedTemperatureConversion) {
    const currentIndex = SAVE_COLORS.indexOf(item.color);
    const nextColor = SAVE_COLORS[(currentIndex + 1) % SAVE_COLORS.length];

    setBusy(true);
    try {
      await saveTemperatureConversion({
        ...item,
        color: nextColor,
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
    } catch {
      setError(t("angle.errorUpdateColor"));
    } finally {
      setBusy(false);
    }
  }

  async function removeSaved(item: SavedTemperatureConversion) {
    if (!window.confirm(t("angle.deleteConfirm", { name: item.name }))) return;

    setBusy(true);
    try {
      await deleteSavedTemperatureConversion(item.id);
      await refreshLists();
      setMessage(t("angle.savedDeleted"));
      setError("");
    } catch {
      setError(t("angle.errorDelete"));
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
      setError(t("angle.errorClipboard"));
    }
  }

  const conversionExpression = `${fromValue || "0"} ${fromUnit?.symbol ?? ""} = ${toValue || "0"} ${toUnit?.symbol ?? ""}`;

  return (
    <div className={styles.workspace} dir={direction}>
      <section className="temperature-converter-panel" aria-label={t("temperature.title")}>
        <div className="temperature-converter-heading">
  <div>
    <h2>{t("common.workspace")}</h2>
  </div>
  <span className="temperature-live-indicator">
    <i /> {t("angle.liveConversion")}
  </span>
</div>

        <div className="temperature-converter-fields">
          <div className="temperature-value-card">
            <UnitPicker label="From" unitId={fromUnitId} onChange={changeFromUnit} t={t} />
            <input
              className="temperature-value-input"
              type="number"
              min={fromUnit?.minimumValue}
              step="any"
              inputMode="decimal"
              value={fromValue}
              onChange={(event) => updateFromValue(event.target.value)}
              aria-label={t("angle.valueToConvertFrom")}
              placeholder={t("angle.enterValue")}
            />
          </div>

          <button
            type="button"
            className="temperature-swap-button"
            onClick={swapUnits}
            aria-label={t("angle.swapUnits")}
            title={t("angle.swapUnits")}
          >
            ג‡„
          </button>

          <div className="temperature-value-card">
            <UnitPicker label="To" unitId={toUnitId} onChange={changeToUnit} t={t} />
            <input
              className="temperature-value-input"
              type="number"
              min={toUnit?.minimumValue}
              step="any"
              inputMode="decimal"
              value={toValue}
              onChange={(event) => updateToValue(event.target.value)}
              aria-label={t("angle.convertedValue")}
              placeholder={t("angle.enterValue")}
            />
          </div>
        </div>

        <div className="temperature-converter-actions">
          <button
            type="button"
            className="temperature-primary-button"
            onClick={() => {
              setShowSaveForm((value) => !value);
              setError("");
            }}
            disabled={busy}
          >
            {`+ ${t("angle.saveConversion")}` }
          </button>
          <button
            type="button"
            className="temperature-secondary-button"
            onClick={() => void copyText(toValue, t("angle.resultCopied"))}
            disabled={!toValue}
          >
            {t("angle.copyResult")}
          </button>
          <button
            type="button"
            className="temperature-secondary-button"
            onClick={() => void copyText(conversionExpression, t("angle.conversionCopied"))}
            disabled={!fromValue || !toValue}
          >
            {t("angle.copyConversion")}
          </button>
        </div>

        {showSaveForm && (
          <div className="temperature-save-form">
            <label>
              {t("angle.conversionName")}
              <input
                type="text"
                value={saveName}
                onChange={(event) => setSaveName(event.target.value)}
                placeholder={t("temperature.exampleName")}
                maxLength={60}
              />
            </label>
            <div className="temperature-save-colors" aria-label={t("angle.chooseColor")}>
              {SAVE_COLORS.map((color) => (
                <button
                  type="button"
                  key={color}
                  className={saveColor === color ? "is-selected" : ""}
                  style={{ backgroundColor: color }}
                  aria-label={t("angle.chooseColorValue", { color })}
                  aria-pressed={saveColor === color}
                  onClick={() => setSaveColor(color)}
                />
              ))}
            </div>
            <div className="temperature-save-form-actions">
              <button type="button" className="temperature-secondary-button" onClick={() => setShowSaveForm(false)}>
                {t("common.cancel")}
              </button>
              <button type="button" className="temperature-primary-button" onClick={() => void handleSave()} disabled={busy}>
                {busy ? t("angle.saving") : t("common.save")}
              </button>
            </div>
          </div>
        )}
      </section>

      <div className="temperature-library-layout">
      <section className="temperature-library-panel" aria-label={t("angle.savedConversions")}>
        <div className="temperature-section-heading">
          <div>
            <h2>{t("angle.savedConversions")}</h2>
            <p>{t("angle.savedShortcuts")}</p>
          </div>
          <span>{saved.length}</span>
        </div>

        {loading ? (
          <p className="temperature-empty-state">{t("angle.loadingSaved")}</p>
        ) : saved.length === 0 ? (
          <p className="temperature-empty-state">{t("angle.emptySaved")}</p>
        ) : (
          <div className="temperature-saved-grid">
            {saved.map((item) => (
              <article className="temperature-saved-card" key={item.id} style={{ borderTopColor: item.color }}>
                <button
                  type="button"
                  className="temperature-saved-load"
                  onClick={() => loadSaved(item)}
                  title={t("angle.loadSaved", { name: item.name })}
                >
                  <strong>{item.name}</strong>
                  <span>{item.fromValue} {getTemperatureUnit(item.fromUnitId)?.symbol} ג†’ {getTemperatureUnit(item.toUnitId)?.symbol}</span>
                </button>
                <div className="temperature-saved-tools">
                  <button type="button" onClick={() => void renameSaved(item)} disabled={busy} aria-label={t("angle.renameSaved", { name: item.name })}>{t("common.rename")}</button>
                  <button type="button" onClick={() => void changeSavedColor(item)} disabled={busy} aria-label={t("angle.changeSavedColor", { name: item.name })}>{t("angle.changeSavedColor", { name: item.name })}</button>
                  <button type="button" onClick={() => void removeSaved(item)} disabled={busy} aria-label={t("angle.deleteSaved", { name: item.name })}>{t("common.delete")}</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="temperature-library-panel temperature-recent-panel" aria-label={t("angle.recentConversions")}>
        <div className="temperature-section-heading">
          <div>
            <h2>{t("angle.recentConversions")}</h2>
            <p>{t("angle.latestCalculations")}</p>
          </div>
          <span>{recent.length}</span>
        </div>

        {loading ? (
          <p className="temperature-empty-state">{t("angle.loadingHistory")}</p>
        ) : recent.length === 0 ? (
          <p className="temperature-empty-state">{t("angle.emptyRecent")}</p>
        ) : (
          <div className="temperature-recent-list">
            {recent.slice(0, 10).map((item) => (
              <button
                type="button"
                className="temperature-recent-item"
                key={item.id}
                onClick={() => loadRecent(item)}
              >
                <span>{item.fromValue} {getTemperatureUnit(item.fromUnitId)?.symbol}</span>
                <span className="temperature-recent-arrow">ג†’</span>
                <strong>{item.toValue} {getTemperatureUnit(item.toUnitId)?.symbol}</strong>
                <time>{new Date(item.createdAt).toLocaleString(language)}</time>
              </button>
            ))}
          </div>
        )}
      </section>
      </div>

      {error && <p className="temperature-feedback is-error" role="alert">{error}</p>}
      {message && <p className="temperature-feedback" role="status">{message}</p>}
            <div className="tool-explanatory-illustration">
        <img
          src="/images/explanatory-illustration/temperature-converter-illustration.png"
          alt="The same temperature shown in Celsius, Fahrenheit, and Kelvin scales"
          loading="lazy"
        />
      </div>
      <ToolExplanation content={toolContent} />
    </div>
  );
}