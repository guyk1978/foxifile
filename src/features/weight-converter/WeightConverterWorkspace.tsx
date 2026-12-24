"use client";

import styles from "./WeightConverterWorkspace.module.css";
import { useEffect, useMemo, useState } from "react";
import {
  WEIGHT_UNIT_CATEGORIES,
  WEIGHT_UNITS,
  convertWeight,
  formatWeightValue,
  getWeightUnit,
  type WeightUnitCategory,
} from "./weightUnits";
import useLocalization from "../localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import {
  addRecentWeightConversion,
  deleteSavedWeightConversion,
  getRecentWeightConversions,
  getSavedWeightConversions,
  saveWeightConversion,
  type RecentWeightConversion,
  type SavedWeightConversion,
} from "./weightConverterStorage";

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
    case "microgram": return t("weight.unitMicrogram");
    case "milligram": return t("weight.unitMilligram");
    case "gram": return t("weight.unitGram");
    case "kilogram": return t("weight.unitKilogram");
    case "metric-tonne": return t("weight.unitMetricTonne");
    case "ounce": return t("weight.unitOunce");
    case "pound": return t("weight.unitPound");
    case "stone": return t("weight.unitStone");
    case "us-short-ton": return t("weight.unitUsShortTon");
    case "uk-long-ton": return t("weight.unitUkLongTon");
    case "carat": return t("weight.unitCarat");
    case "grain": return t("weight.unitGrain");
    case "troy-ounce": return t("weight.unitTroyOunce");
    case "pennyweight": return t("weight.unitPennyweight");
    case "dram": return t("weight.unitDram");
    case "slug": return t("weight.unitSlug");
    default: return fallback;
  }
}

function getLocalizedCategory(
  category: WeightUnitCategory,
  t: ReturnType<typeof useLocalization>["t"],
): string {
  switch (category) {
    case "Metric": return t("weight.metric");
    case "Imperial & US": return t("weight.imperialUs");
    case "Specialized": return t("weight.specialized");
  }
}

function UnitPicker({ label, unitId, onChange, t }: UnitPickerProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<WeightUnitCategory | "All">("All");

  const selected = getWeightUnit(unitId);
  const filteredUnits = useMemo(() => {
    const query = search.trim().toLowerCase();

    return WEIGHT_UNITS.filter((unit) => {
      const matchesCategory = category === "All" || unit.category === category;
      const matchesSearch =
        !query ||
        getLocalizedUnitName(unit.id, unit.name, t).toLowerCase().includes(query) ||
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
          <strong>{selected?.symbol ?? t("angle.selectUnit")}</strong>
          <small>{selected ? getLocalizedUnitName(selected.id, selected.name, t) : t("angle.chooseUnit")}</small>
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
            placeholder={t("angle.searchUnits")}
            aria-label={t("angle.searchUnits")}
            autoFocus
          />

          <div className="weight-unit-categories">
            <button
              type="button"
              className={category === "All" ? "is-active" : ""}
              onClick={() => setCategory("All")}
            >
              {t("angle.allCategories")}
            </button>
            {WEIGHT_UNIT_CATEGORIES.map((item) => (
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

          <div className="weight-unit-options">
            {filteredUnits.length === 0 ? (
              <p className="weight-no-units">{t("angle.noMatchingUnits")}</p>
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

function parseWeight(value: string): number | null {
  if (!value.trim()) return null;

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export default function WeightConverterWorkspace() {
  const { t, direction, language } = useLocalization();
  const toolContent = getToolContent(language, "weight-converter");
  const [fromUnitId, setFromUnitId] = useState("kilogram");
  const [toUnitId, setToUnitId] = useState("pound");
  const [fromValue, setFromValue] = useState("1");
  const [toValue, setToValue] = useState("2.204623");
  const [activeSide, setActiveSide] = useState<"from" | "to">("from");

  const [saved, setSaved] = useState<SavedWeightConversion[]>([]);
  const [recent, setRecent] = useState<RecentWeightConversion[]>([]);
  const [saveName, setSaveName] = useState("");
  const [saveColor, setSaveColor] = useState(SAVE_COLORS[0]);
  const [showSaveForm, setShowSaveForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [historyEnabled, setHistoryEnabled] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fromUnit = getWeightUnit(fromUnitId);
  const toUnit = getWeightUnit(toUnitId);

  useEffect(() => {
    let mounted = true;

    Promise.all([
      getSavedWeightConversions(),
      getRecentWeightConversions(),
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

    const parsedFrom = parseWeight(fromValue);
    const parsedTo = parseWeight(toValue);

    if (parsedFrom === null || parsedTo === null) return;

        const timer = window.setTimeout(async () => {
      try {
        const existing = await getRecentWeightConversions();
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

        const item: RecentWeightConversion = {
          id: makeId(),
          fromUnitId,
          toUnitId,
          fromValue,
          toValue,
          createdAt: new Date().toISOString(),
        };

        await addRecentWeightConversion(item);
        const items = await getRecentWeightConversions();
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

    const parsed = parseWeight(value);
    setToValue(parsed === null ? "" : formatWeightValue(convertWeight(parsed, fromUnitId, toUnitId)));
    setMessage("");
  }

  function updateToValue(value: string) {
    setToValue(value);
    setActiveSide("to");
    setHistoryEnabled(true);

    const parsed = parseWeight(value);
    setFromValue(parsed === null ? "" : formatWeightValue(convertWeight(parsed, toUnitId, fromUnitId)));
    setMessage("");
  }

  function recalculate(nextFromId: string, nextToId: string) {
    if (activeSide === "from") {
      const parsed = parseWeight(fromValue);
      setToValue(parsed === null ? "" : formatWeightValue(convertWeight(parsed, nextFromId, nextToId)));
    } else {
      const parsed = parseWeight(toValue);
      setFromValue(parsed === null ? "" : formatWeightValue(convertWeight(parsed, nextToId, nextFromId)));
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
      getSavedWeightConversions(),
      getRecentWeightConversions(),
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

    if (parseWeight(fromValue) === null || parseWeight(toValue) === null) {
      setError(t("angle.enterFiniteValues"));
      return;
    }

    setBusy(true);
    setError("");
    try {
      const now = new Date().toISOString();
      const item: SavedWeightConversion = {
        id: makeId(),
        name,
        color: saveColor,
        fromUnitId,
        toUnitId,
        fromValue,
        createdAt: now,
        updatedAt: now,
      };

      await saveWeightConversion(item);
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

  function loadSaved(item: SavedWeightConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(formatWeightValue(convertWeight(Number(item.fromValue), item.fromUnitId, item.toUnitId)));
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("angle.loadedSaved", { name: item.name }));
    setError("");
  }

  function loadRecent(item: RecentWeightConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(item.toValue);
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("angle.recentLoaded"));
    setError("");
  }

  async function renameSaved(item: SavedWeightConversion) {
    const nextName = window.prompt(t("angle.renamePrompt"), item.name);
    if (nextName === null || !nextName.trim()) return;

    setBusy(true);
    try {
      await saveWeightConversion({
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

  async function changeSavedColor(item: SavedWeightConversion) {
    const currentIndex = SAVE_COLORS.indexOf(item.color);
    const nextColor = SAVE_COLORS[(currentIndex + 1) % SAVE_COLORS.length];

    setBusy(true);
    try {
      await saveWeightConversion({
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

  async function removeSaved(item: SavedWeightConversion) {
    if (!window.confirm(t("angle.deleteConfirm", { name: item.name }))) return;

    setBusy(true);
    try {
      await deleteSavedWeightConversion(item.id);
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
      <section className="weight-converter-panel" aria-label={t("angle.panelLabel")}>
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
            <UnitPicker label={t("weight.from")} unitId={fromUnitId} onChange={changeFromUnit} t={t} />
            <input
              className="weight-value-input"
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
            className="weight-swap-button"
            onClick={swapUnits}
            aria-label={t("angle.swapUnits")}
            title={t("angle.swapUnits")}
          >
            ג‡„
          </button>

          <div className="weight-value-card">
            <UnitPicker label={t("weight.to")} unitId={toUnitId} onChange={changeToUnit} t={t} />
            <input
              className="weight-value-input"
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
            + {t("weight.saveConversion")}
          </button>
          <button
            type="button"
            className="weight-secondary-button"
            onClick={() => void copyText(toValue, t("angle.resultCopied"))}
            disabled={!toValue}
          >
            {t("angle.copyResult")}
          </button>
          <button
            type="button"
            className="weight-secondary-button"
            onClick={() => void copyText(conversionExpression, t("angle.conversionCopied"))}
            disabled={!fromValue || !toValue}
          >
            {t("angle.copyConversion")}
          </button>
        </div>

        {showSaveForm && (
          <div className="weight-save-form">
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
            <div className="weight-save-colors" aria-label={t("angle.chooseColor")}>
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
            <div className="weight-save-form-actions">
              <button type="button" className="weight-secondary-button" onClick={() => setShowSaveForm(false)}>
                {t("common.cancel")}
              </button>
              <button type="button" className="weight-primary-button" onClick={() => void handleSave()} disabled={busy}>
                {busy ? t("angle.saving") : t("common.save")}
              </button>
            </div>
          </div>
        )}
      </section>

            <div className="weight-library-layout">
      <section className="weight-library-panel" aria-label={t("angle.savedConversions")}>
        <div className="weight-section-heading">
          <div>
            <h2>{t("angle.savedConversions")}</h2>
            <p>{t("angle.savedShortcuts")}</p>
          </div>
          <span>{saved.length}</span>
        </div>

        {loading ? (
          <p className="weight-empty-state">{t("angle.loadingSaved")}</p>
        ) : saved.length === 0 ? (
          <p className="weight-empty-state">{t("angle.emptySaved")}</p>
        ) : (
          <div className="weight-saved-grid">
            {saved.map((item) => (
              <article className="weight-saved-card" key={item.id} style={{ borderTopColor: item.color }}>
                <button
                  type="button"
                  className="weight-saved-load"
                  onClick={() => loadSaved(item)}
                  title={t("angle.loadSaved", { name: item.name })}
                >
                  <strong>{item.name}</strong>
                  <span>{item.fromValue} {getWeightUnit(item.fromUnitId)?.symbol} ג†’ {getWeightUnit(item.toUnitId)?.symbol}</span>
                </button>
                <div className="weight-saved-tools">
                  <button type="button" onClick={() => void renameSaved(item)} disabled={busy} aria-label={`${t("weight.rename")} ${item.name}`}>{t("weight.rename")}</button>
                  <button type="button" onClick={() => void changeSavedColor(item)} disabled={busy} aria-label={`${t("weight.changeColor")} ${item.name}`}>{t("weight.changeColor")}</button>
                  <button type="button" onClick={() => void removeSaved(item)} disabled={busy} aria-label={`${t("weight.delete")} ${item.name}`}>{t("weight.delete")}</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="weight-library-panel weight-recent-panel" aria-label={t("angle.recentConversions")}>
        <div className="weight-section-heading">
          <div>
            <h2>{t("angle.recentConversions")}</h2>
            <p>{t("angle.latestCalculations")}</p>
          </div>
          <span>{recent.length}</span>
        </div>

        {loading ? (
          <p className="weight-empty-state">{t("angle.loadingHistory")}</p>
        ) : recent.length === 0 ? (
          <p className="weight-empty-state">{t("angle.emptyRecent")}</p>
        ) : (
          <div className="weight-recent-list">
            {recent.slice(0, 10).map((item) => (
              <button
                type="button"
                className="weight-recent-item"
                key={item.id}
                onClick={() => loadRecent(item)}
              >
                <span>{item.fromValue} {getWeightUnit(item.fromUnitId)?.symbol}</span>
                <span className="weight-recent-arrow">ג†’</span>
                <strong>{item.toValue} {getWeightUnit(item.toUnitId)?.symbol}</strong>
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
            src="/images/explanatory-illustration/weight-converter-illustration.png"
            alt="Weight conversion between kilograms, grams, pounds and ounces"
            loading="lazy"
          />
        </div>
      <ToolExplanation content={toolContent} />
    </div>
  );
}