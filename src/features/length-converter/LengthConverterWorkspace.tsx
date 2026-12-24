"use client";

import styles from "./LengthConverterWorkspace.module.css";
import { useEffect, useMemo, useState } from "react";
import useLocalization from "../localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import {
  LENGTH_UNIT_CATEGORIES,
  LENGTH_UNITS,
  convertLength,
  formatLengthValue,
  getLengthUnit,
  type LengthUnitCategory,
} from "./lengthUnits";
import {
  addRecentLengthConversion,
  deleteSavedLengthConversion,
  getRecentLengthConversions,
  getSavedLengthConversions,
  saveLengthConversion,
  type RecentLengthConversion,
  type SavedLengthConversion,
} from "./lengthConverterStorage";

const SAVE_COLORS = ["#FFB36B", "#F4D06F", "#A8D5BA", "#9CC7E8", "#C6B4E5", "#F0A6A6"];

type UnitPickerProps = {
  label: string;
  unitId: string;
  onChange: (unitId: string) => void;
  t: ReturnType<typeof useLocalization>["t"];
};

function getLocalizedUnitName(
  unitId: string,
  fallback: string,
  t: ReturnType<typeof useLocalization>["t"],
): string {
  switch (unitId) {
    case "millimeter": return t("length.unitMillimeter");
    case "centimeter": return t("length.unitCentimeter");
    case "meter": return t("length.unitMeter");
    case "kilometer": return t("length.unitKilometer");
    case "inch": return t("length.unitInch");
    case "foot": return t("length.unitFoot");
    case "yard": return t("length.unitYard");
    case "mile": return t("length.unitMile");
    case "nautical-mile": return t("length.unitNauticalMile");
    default: return fallback;
  }
}

function getLocalizedCategory(
  category: LengthUnitCategory,
  t: ReturnType<typeof useLocalization>["t"],
): string {
  switch (category) {
    case "Metric": return t("length.metric");
    case "Imperial & US": return t("length.imperialUs");
    case "Additional": return t("length.additional");
  }
}

function UnitPicker({ label, unitId, onChange, t }: UnitPickerProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<LengthUnitCategory | "All">("All");

  const selected = getLengthUnit(unitId);
  const filteredUnits = useMemo(() => {
    const query = search.trim().toLowerCase();

    return LENGTH_UNITS.filter((unit) => {
      const matchesCategory = category === "All" || unit.category === category;
      const localizedName = getLocalizedUnitName(unit.id, unit.name, t);
      const matchesSearch =
        !query ||
        localizedName.toLowerCase().includes(query) ||
        unit.name.toLowerCase().includes(query) ||
        unit.symbol.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [category, search, t]);

  return (
    <div className="length-unit-picker">
      <span className="length-field-label">{label}</span>
      <button
        type="button"
        className="length-unit-trigger"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span>
          <strong>{selected?.symbol ?? t("angle.selectUnit")}</strong>
          <small>{selected ? getLocalizedUnitName(selected.id, selected.name, t) : t("angle.chooseUnit")}</small>
        </span>
        <span className="length-chevron" aria-hidden="true" />
      </button>

      {open && (
        <div className="length-unit-menu">
          <input
            className="length-unit-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t("angle.searchUnits")}
            aria-label={t("angle.searchUnits")}
            autoFocus
          />

          <div className="length-unit-categories">
            <button
              type="button"
              className={category === "All" ? "is-active" : ""}
              onClick={() => setCategory("All")}
            >
              {t("angle.allCategories")}
            </button>
            {LENGTH_UNIT_CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                className={category === item ? "is-active" : ""}
                onClick={() => setCategory(item)}
              >
                {getLocalizedCategory(item, t)}
              </button>
            ))}
          </div>

          <div className="length-unit-options">
            {filteredUnits.length === 0 ? (
              <p className="length-no-units">{t("angle.noMatchingUnits")}</p>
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
                    <strong>{getLocalizedUnitName(unit.id, unit.name, t)}</strong>
                    <small>{getLocalizedCategory(unit.category, t)}</small>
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

function parseLength(value: string): number | null {
  if (!value.trim()) return null;

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export default function LengthConverterWorkspace() {
  const { t, direction, language } = useLocalization();
  const toolContent = getToolContent(language, "length-converter");
  const [fromUnitId, setFromUnitId] = useState("meter");
  const [toUnitId, setToUnitId] = useState("foot");
  const [fromValue, setFromValue] = useState("1");
  const [toValue, setToValue] = useState("3.28084");
  const [activeSide, setActiveSide] = useState<"from" | "to">("from");

  const [saved, setSaved] = useState<SavedLengthConversion[]>([]);
  const [recent, setRecent] = useState<RecentLengthConversion[]>([]);
  const [saveName, setSaveName] = useState("");
  const [saveColor, setSaveColor] = useState(SAVE_COLORS[0]);
  const [showSaveForm, setShowSaveForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [historyEnabled, setHistoryEnabled] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fromUnit = getLengthUnit(fromUnitId);
  const toUnit = getLengthUnit(toUnitId);

  useEffect(() => {
    let mounted = true;

    Promise.all([
      getSavedLengthConversions(),
      getRecentLengthConversions(),
    ])
      .then(([savedItems, recentItems]) => {
        if (!mounted) return;
        setSaved(savedItems);
        setRecent(recentItems);
      })
      .catch((reason: unknown) => {
        if (mounted) {
          setError(reason instanceof Error ? reason.message : t("angle.errorLoadData"));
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

    const parsedFrom = parseLength(fromValue);
    const parsedTo = parseLength(toValue);

    if (parsedFrom === null || parsedTo === null) return;

        const timer = window.setTimeout(async () => {
      try {
        const existing = await getRecentLengthConversions();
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

        const item: RecentLengthConversion = {
          id: makeId(),
          fromUnitId,
          toUnitId,
          fromValue,
          toValue,
          createdAt: new Date().toISOString(),
        };

        await addRecentLengthConversion(item);
        const items = await getRecentLengthConversions();
        setRecent(items);
      } catch (reason) {
        setError(reason instanceof Error ? reason.message : t("angle.errorSaveRecent"));
      }
    }, 700);

    return () => window.clearTimeout(timer);
  }, [fromValue, toValue, fromUnitId, toUnitId, historyEnabled, loading]);

  function updateFromValue(value: string) {
    setFromValue(value);
    setActiveSide("from");
    setHistoryEnabled(true);

    const parsed = parseLength(value);
    setToValue(parsed === null ? "" : formatLengthValue(convertLength(parsed, fromUnitId, toUnitId)));
    setMessage("");
  }

  function updateToValue(value: string) {
    setToValue(value);
    setActiveSide("to");
    setHistoryEnabled(true);

    const parsed = parseLength(value);
    setFromValue(parsed === null ? "" : formatLengthValue(convertLength(parsed, toUnitId, fromUnitId)));
    setMessage("");
  }

  function recalculate(nextFromId: string, nextToId: string) {
    if (activeSide === "from") {
      const parsed = parseLength(fromValue);
      setToValue(parsed === null ? "" : formatLengthValue(convertLength(parsed, nextFromId, nextToId)));
    } else {
      const parsed = parseLength(toValue);
      setFromValue(parsed === null ? "" : formatLengthValue(convertLength(parsed, nextToId, nextFromId)));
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
      getSavedLengthConversions(),
      getRecentLengthConversions(),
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

    if (parseLength(fromValue) === null || parseLength(toValue) === null) {
      setError(t("angle.enterFiniteValues"));
      return;
    }

    setBusy(true);
    setError("");
    try {
      const now = new Date().toISOString();
      const item: SavedLengthConversion = {
        id: makeId(),
        name,
        color: saveColor,
        fromUnitId,
        toUnitId,
        fromValue,
        createdAt: now,
        updatedAt: now,
      };

      await saveLengthConversion(item);
      await refreshLists();
      setSaveName("");
      setShowSaveForm(false);
      setMessage(t("angle.conversionSaved"));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("angle.errorSave"));
    } finally {
      setBusy(false);
    }
  }

  function loadSaved(item: SavedLengthConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(formatLengthValue(convertLength(Number(item.fromValue), item.fromUnitId, item.toUnitId)));
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("angle.loadedSaved", { name: item.name }));
    setError("");
  }

  function loadRecent(item: RecentLengthConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(item.toValue);
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("angle.recentLoaded"));
    setError("");
  }

  async function renameSaved(item: SavedLengthConversion) {
    const nextName = window.prompt(t("angle.renamePrompt"), item.name);
    if (nextName === null || !nextName.trim()) return;

    setBusy(true);
    try {
      await saveLengthConversion({
        ...item,
        name: nextName.trim(),
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
      setMessage(t("angle.savedRenamed"));
      setError("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("angle.errorRename"));
    } finally {
      setBusy(false);
    }
  }

  async function changeSavedColor(item: SavedLengthConversion) {
    const currentIndex = SAVE_COLORS.indexOf(item.color);
    const nextColor = SAVE_COLORS[(currentIndex + 1) % SAVE_COLORS.length];

    setBusy(true);
    try {
      await saveLengthConversion({
        ...item,
        color: nextColor,
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("angle.errorUpdateColor"));
    } finally {
      setBusy(false);
    }
  }

  async function removeSaved(item: SavedLengthConversion) {
    if (!window.confirm(t("angle.deleteConfirm", { name: item.name }))) return;

    setBusy(true);
    try {
      await deleteSavedLengthConversion(item.id);
      await refreshLists();
      setMessage(t("angle.savedDeleted"));
      setError("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("angle.errorDelete"));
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
      <section className="length-converter-panel" aria-label={t("angle.panelLabel")}>
        <div className="length-converter-heading">
  <div>
    <h2>{t("common.workspace")}</h2>
  </div>
  <span className="length-live-indicator">
    <i /> {t("angle.liveConversion")}
  </span>
</div>

        <div className="length-converter-fields">
          <div className="length-value-card">
            <UnitPicker label={t("length.from")} unitId={fromUnitId} onChange={changeFromUnit} t={t} />
            <input
              className="length-value-input"
              type="number"
              min="0"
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
            className="length-swap-button"
            onClick={swapUnits}
            aria-label={t("angle.swapUnits")}
            title={t("angle.swapUnits")}
          >
            ג‡„
          </button>

          <div className="length-value-card">
            <UnitPicker label={t("length.to")} unitId={toUnitId} onChange={changeToUnit} t={t} />
            <input
              className="length-value-input"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={toValue}
              onChange={(event) => updateToValue(event.target.value)}
              aria-label={t("angle.convertedValue")}
              placeholder={t("angle.enterValue")}
            />
          </div>
        </div>

        <div className="length-converter-actions">
          <button
            type="button"
            className="length-primary-button"
            onClick={() => {
              setShowSaveForm((value) => !value);
              setError("");
            }}
            disabled={busy}
          >
            {t("length.saveConversion")}
          </button>
          <button
            type="button"
            className="length-secondary-button"
            onClick={() => void copyText(toValue, t("angle.resultCopied"))}
            disabled={!toValue}
          >
            {t("angle.copyResult")}
          </button>
          <button
            type="button"
            className="length-secondary-button"
            onClick={() => void copyText(conversionExpression, t("angle.conversionCopied"))}
            disabled={!fromValue || !toValue}
          >
            {t("angle.copyConversion")}
          </button>
        </div>

        {showSaveForm && (
          <div className="length-save-form">
            <label>
              {t("angle.conversionName")}
              <input
                type="text"
                value={saveName}
                onChange={(event) => setSaveName(event.target.value)}
                placeholder={t("angle.exampleName")}
                maxLength={60}
              />
            </label>
            <div className="length-save-colors" aria-label={t("angle.chooseColor")}>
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
            <div className="length-save-form-actions">
              <button type="button" className="length-secondary-button" onClick={() => setShowSaveForm(false)}>
                {t("common.cancel")}
              </button>
              <button type="button" className="length-primary-button" onClick={() => void handleSave()} disabled={busy}>
                {busy ? t("angle.saving") : t("common.save")}
              </button>
            </div>
          </div>
        )}
      </section>

      <div className="length-library-layout">
      <section className="length-library-panel" aria-label={t("angle.savedConversions")}>
        <div className="length-section-heading">
          <div>
            <h2>{t("angle.savedConversions")}</h2>
            <p>{t("angle.savedShortcuts")}</p>
          </div>
          <span>{saved.length}</span>
        </div>

        {loading ? (
          <p className="length-empty-state">{t("angle.loadingSaved")}</p>
        ) : saved.length === 0 ? (
          <p className="length-empty-state">{t("angle.emptySaved")}</p>
        ) : (
          <div className="length-saved-grid">
            {saved.map((item) => (
              <article className="length-saved-card" key={item.id} style={{ borderTopColor: item.color }}>
                <button
                  type="button"
                  className="length-saved-load"
                  onClick={() => loadSaved(item)}
                  title={t("angle.loadSaved", { name: item.name })}
                >
                  <strong>{item.name}</strong>
                  <span>{item.fromValue} {getLengthUnit(item.fromUnitId)?.symbol} ג†’ {getLengthUnit(item.toUnitId)?.symbol}</span>
                </button>
                <div className="length-saved-tools">
                  <button type="button" onClick={() => void renameSaved(item)} disabled={busy} aria-label={`${t("length.rename")} ${item.name}`}>{t("length.rename")}</button>
                  <button type="button" onClick={() => void changeSavedColor(item)} disabled={busy} aria-label={`${t("length.changeColor")} ${item.name}`}>{t("length.changeColor")}</button>
                  <button type="button" onClick={() => void removeSaved(item)} disabled={busy} aria-label={`${t("length.delete")} ${item.name}`}>{t("length.delete")}</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="length-library-panel length-recent-panel" aria-label={t("angle.recentConversions")}>
        <div className="length-section-heading">
          <div>
            <h2>{t("angle.recentConversions")}</h2>
            <p>{t("angle.latestCalculations")}</p>
          </div>
          <span>{recent.length}</span>
        </div>

        {loading ? (
          <p className="length-empty-state">{t("angle.loadingHistory")}</p>
        ) : recent.length === 0 ? (
          <p className="length-empty-state">{t("angle.emptyRecent")}</p>
        ) : (
          <div className="length-recent-list">
            {recent.slice(0, 10).map((item) => (
              <button
                type="button"
                className="length-recent-item"
                key={item.id}
                onClick={() => loadRecent(item)}
              >
                <span>{item.fromValue} {getLengthUnit(item.fromUnitId)?.symbol}</span>
                <span className="length-recent-arrow">ג†’</span>
                <strong>{item.toValue} {getLengthUnit(item.toUnitId)?.symbol}</strong>
                <time>{new Date(item.createdAt).toLocaleString(language)}</time>
              </button>
            ))}
          </div>
        )}
      </section>

      </div>

      {error && <p className="length-feedback is-error" role="alert">{error}</p>}
      {message && <p className="length-feedback" role="status">{message}</p>}
            <div className="tool-explanatory-illustration">
        <img
          src="/images/explanatory-illustration/length-converter-illustration.png"
          alt="Length measurements converted between units such as meters, centimeters, and kilometers"
          loading="lazy"
        />
      </div>
      <ToolExplanation content={toolContent} />
    </div>
  );
}