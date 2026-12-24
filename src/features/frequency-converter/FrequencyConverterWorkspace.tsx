"use client";

import styles from "./FrequencyConverterWorkspace.module.css";
import { useEffect, useMemo, useState } from "react";
import useLocalization from "../localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import {
  FREQUENCY_UNIT_CATEGORIES,
  FREQUENCY_UNITS,
  convertFrequency,
  formatFrequencyValue,
  parseFrequency,
  getFrequencyUnit,
  type FrequencyUnitCategory,
} from "./frequencyUnits";
import {
  addRecentFrequencyConversion,
  deleteSavedFrequencyConversion,
  getRecentFrequencyConversions,
  getSavedFrequencyConversions,
  saveFrequencyConversion,
  type RecentFrequencyConversion,
  type SavedFrequencyConversion,
} from "./frequencyConverterStorage";

const SAVE_COLORS = ["#FFB36B", "#F4D06F", "#A8D5BA", "#9CC7E8", "#C6B4E5", "#F0A6A6"];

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
  const [category, setCategory] = useState<FrequencyUnitCategory | "All">("All");

  const unitNameKeys: Record<string, string> = {
    hz: "frequency.unitHertz",
    khz: "frequency.unitKilohertz",
    mhz: "frequency.unitMegahertz",
    ghz: "frequency.unitGigahertz",
    thz: "frequency.unitTerahertz",
    rpm: "frequency.unitRPM",
  };

  const categoryKeys: Record<string, string> = {
    "Metric & SI": "frequency.categoryMetricSI",
    "Radio & High Frequency": "frequency.categoryRadio",
    Rotational: "frequency.categoryRotational",
  };

  const getUnitName = (id: string) => t(unitNameKeys[id] ?? id);
  const getCategoryName = (value: FrequencyUnitCategory | "All") =>
    value === "All" ? t("frequency.allCategories") : t(categoryKeys[value]);

  const selected = getFrequencyUnit(unitId);
  const filteredUnits = useMemo(() => {
    const query = search.trim().toLowerCase();

    return FREQUENCY_UNITS.filter((unit) => {
      const matchesCategory = category === "All" || unit.category === category;
      const localizedName = getUnitName(unit.id).toLowerCase();
      const matchesSearch =
        !query ||
        localizedName.includes(query) ||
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
          <strong>{selected?.symbol ?? t("frequency.selectUnit")}</strong>
          <small>{selected ? getUnitName(selected.id) : t("frequency.chooseUnit")}</small>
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
            placeholder={t("frequency.searchUnits")}
            aria-label={searchLabel}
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
            {FREQUENCY_UNIT_CATEGORIES.map((item) => (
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
              <p className="weight-no-units">{t("frequency.noMatchingUnits")}</p>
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

export default function FrequencyConverterWorkspace() {
  const { t, direction, language } = useLocalization();
  const toolContent = getToolContent(language, "frequency-converter");
  const [fromUnitId, setFromUnitId] = useState("hz");
  const [toUnitId, setToUnitId] = useState("khz");
  const [fromValue, setFromValue] = useState("1000");
  const [toValue, setToValue] = useState("1");
  const [activeSide, setActiveSide] = useState<"from" | "to">("from");

  const [saved, setSaved] = useState<SavedFrequencyConversion[]>([]);
  const [recent, setRecent] = useState<RecentFrequencyConversion[]>([]);
  const [saveName, setSaveName] = useState("");
  const [saveColor, setSaveColor] = useState(SAVE_COLORS[0]);
  const [showSaveForm, setShowSaveForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [historyEnabled, setHistoryEnabled] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fromUnit = getFrequencyUnit(fromUnitId);
  const toUnit = getFrequencyUnit(toUnitId);

  useEffect(() => {
    let mounted = true;

    Promise.all([
      getSavedFrequencyConversions(),
      getRecentFrequencyConversions(),
    ])
      .then(([savedItems, recentItems]) => {
        if (!mounted) return;
        setSaved(savedItems);
        setRecent(recentItems);
      })
      .catch((reason: unknown) => {
        if (mounted) {
          setError(reason instanceof Error ? reason.message : t("frequency.errorLoadData"));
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

    const parsedFrom = parseFrequency(fromValue);
    const parsedTo = parseFrequency(toValue);

    if (parsedFrom === null || parsedTo === null) return;

        const timer = window.setTimeout(async () => {
      try {
        const existing = await getRecentFrequencyConversions();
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

        const item: RecentFrequencyConversion = {
          id: makeId(),
          fromUnitId,
          toUnitId,
          fromValue,
          toValue,
          createdAt: new Date().toISOString(),
        };

        await addRecentFrequencyConversion(item);
        const items = await getRecentFrequencyConversions();
        setRecent(items);
      } catch (reason) {
        setError(reason instanceof Error ? reason.message : t("frequency.errorSaveRecent"));
      }
    }, 700);

    return () => window.clearTimeout(timer);
  }, [fromValue, toValue, fromUnitId, toUnitId, historyEnabled, loading]);

  function updateFromValue(value: string) {
    setFromValue(value);
    setActiveSide("from");
    setHistoryEnabled(true);

    const parsed = parseFrequency(value);
    setToValue(parsed === null ? "" : formatFrequencyValue(convertFrequency(parsed, fromUnitId, toUnitId)));
    setMessage("");
  }

  function updateToValue(value: string) {
    setToValue(value);
    setActiveSide("to");
    setHistoryEnabled(true);

    const parsed = parseFrequency(value);
    setFromValue(parsed === null ? "" : formatFrequencyValue(convertFrequency(parsed, toUnitId, fromUnitId)));
    setMessage("");
  }

  function recalculate(nextFromId: string, nextToId: string) {
    if (activeSide === "from") {
      const parsed = parseFrequency(fromValue);
      setToValue(parsed === null ? "" : formatFrequencyValue(convertFrequency(parsed, nextFromId, nextToId)));
    } else {
      const parsed = parseFrequency(toValue);
      setFromValue(parsed === null ? "" : formatFrequencyValue(convertFrequency(parsed, nextToId, nextFromId)));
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
      getSavedFrequencyConversions(),
      getRecentFrequencyConversions(),
    ]);
    setSaved(savedItems);
    setRecent(recentItems);
  }

  async function handleSave() {
    const name = saveName.trim();
    if (!name) {
      setError(t("frequency.enterName"));
      return;
    }

    if (parseFrequency(fromValue) === null || parseFrequency(toValue) === null) {
      setError(t("frequency.enterValidValue"));
      return;
    }

    setBusy(true);
    setError("");
    try {
      const now = new Date().toISOString();
      const item: SavedFrequencyConversion = {
        id: makeId(),
        name,
        color: saveColor,
        fromUnitId,
        toUnitId,
        fromValue,
        createdAt: now,
        updatedAt: now,
      };

      await saveFrequencyConversion(item);
      await refreshLists();
      setSaveName("");
      setShowSaveForm(false);
      setMessage(t("frequency.conversionSaved"));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("frequency.errorSave"));
    } finally {
      setBusy(false);
    }
  }

  function loadSaved(item: SavedFrequencyConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(formatFrequencyValue(convertFrequency(Number(item.fromValue), item.fromUnitId, item.toUnitId)));
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("frequency.loadedSaved", { name: item.name }));
    setError("");
  }

  function loadRecent(item: RecentFrequencyConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(item.toValue);
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("frequency.recentLoaded"));
    setError("");
  }

  async function renameSaved(item: SavedFrequencyConversion) {
    const nextName = window.prompt(t("frequency.renamePrompt"), item.name);
    if (nextName === null || !nextName.trim()) return;

    setBusy(true);
    try {
      await saveFrequencyConversion({
        ...item,
        name: nextName.trim(),
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
      setMessage(t("frequency.savedRenamed"));
      setError("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("frequency.errorRename"));
    } finally {
      setBusy(false);
    }
  }

  async function changeSavedColor(item: SavedFrequencyConversion) {
    const currentIndex = SAVE_COLORS.indexOf(item.color);
    const nextColor = SAVE_COLORS[(currentIndex + 1) % SAVE_COLORS.length];

    setBusy(true);
    try {
      await saveFrequencyConversion({
        ...item,
        color: nextColor,
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("frequency.errorUpdateColor"));
    } finally {
      setBusy(false);
    }
  }

  async function removeSaved(item: SavedFrequencyConversion) {
    if (!window.confirm(t("frequency.deleteConfirm", { name: item.name }))) return;

    setBusy(true);
    try {
      await deleteSavedFrequencyConversion(item.id);
      await refreshLists();
      setMessage(t("frequency.savedDeleted"));
      setError("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("frequency.errorDelete"));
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
      setError(t("frequency.errorClipboard"));
    }
  }

  const conversionExpression = `${fromValue || "0"} ${fromUnit?.symbol ?? ""} = ${toValue || "0"} ${toUnit?.symbol ?? ""}`;

  return (
    <div className={`${styles.workspace} weight-converter-workspace frequency-converter-workspace`} dir={direction}>
      <section className="weight-converter-panel" aria-label={t("frequency.panelLabel")}>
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
            <UnitPicker label={t("frequency.from")} searchLabel={t("frequency.searchFromUnits")} unitId={fromUnitId} onChange={changeFromUnit} />
            <input
              className="weight-value-input"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={fromValue}
              onChange={(event) => updateFromValue(event.target.value)}
              aria-label={t("frequency.valueToConvertFrom")}
              placeholder={t("frequency.enterValue")}
            />
          </div>

          <button
            type="button"
            className="weight-swap-button"
            onClick={swapUnits}
            aria-label={t("frequency.swapUnits")}
            title={t("frequency.swapUnits")}
          >
            ג‡„
          </button>

          <div className="weight-value-card">
            <UnitPicker label={t("frequency.to")} searchLabel={t("frequency.searchToUnits")} unitId={toUnitId} onChange={changeToUnit} />
            <input
              className="weight-value-input"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={toValue}
              onChange={(event) => updateToValue(event.target.value)}
              aria-label={t("frequency.convertedValue")}
              placeholder={t("frequency.enterValue")}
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
            + {t("frequency.saveConversion")}
          </button>
          <button
            type="button"
            className="weight-secondary-button"
            onClick={() => void copyText(toValue, t("frequency.resultCopied"))}
            disabled={!toValue}
          >
            {t("frequency.copyResult")}
          </button>
          <button
            type="button"
            className="weight-secondary-button"
            onClick={() => void copyText(conversionExpression, t("frequency.conversionCopied"))}
            disabled={!fromValue || !toValue}
          >
            {t("frequency.copyConversion")}
          </button>
        </div>

        {showSaveForm && (
          <div className="weight-save-form">
            <label>
              {t("frequency.conversionName")}
              <input
                type="text"
                value={saveName}
                onChange={(event) => setSaveName(event.target.value)}
                placeholder={t("frequency.exampleName")}
                maxLength={60}
              />
            </label>
            <div className="weight-save-colors" aria-label={t("frequency.chooseColor")}>
              {SAVE_COLORS.map((color) => (
                <button
                  type="button"
                  key={color}
                  className={saveColor === color ? "is-selected" : ""}
                  style={{ backgroundColor: color }}
                  aria-label={t("frequency.chooseColorValue", { color })}
                  aria-pressed={saveColor === color}
                  onClick={() => setSaveColor(color)}
                />
              ))}
            </div>
            <div className="weight-save-form-actions">
              <button type="button" className="weight-secondary-button" onClick={() => setShowSaveForm(false)}>
                {t("frequency.cancel")}
              </button>
              <button type="button" className="weight-primary-button" onClick={() => void handleSave()} disabled={busy}>
                {busy ? t("frequency.saving") : t("frequency.save")}
              </button>
            </div>
          </div>
        )}
      </section>

      <div className="weight-library-layout">
      <section className="weight-library-panel" aria-label={t("frequency.savedConversions")}>
        <div className="weight-section-heading">
          <div>
            <h2>{t("frequency.savedConversions")}</h2>
            <p>{t("frequency.savedShortcuts")}</p>
          </div>
          <span>{saved.length}</span>
        </div>

        {loading ? (
          <p className="weight-empty-state">{t("frequency.loadingSaved")}</p>
        ) : saved.length === 0 ? (
          <p className="weight-empty-state">{t("frequency.emptySaved")}</p>
        ) : (
          <div className="weight-saved-grid">
            {saved.map((item) => (
              <article className="weight-saved-card" key={item.id} style={{ borderTopColor: item.color }}>
                <button
                  type="button"
                  className="weight-saved-load"
                  onClick={() => loadSaved(item)}
                  title={t("frequency.loadSaved", { name: item.name })}
                >
                  <strong>{item.name}</strong>
                  <span>{item.fromValue} {getFrequencyUnit(item.fromUnitId)?.symbol} ג†’ {getFrequencyUnit(item.toUnitId)?.symbol}</span>
                </button>
                <div className="weight-saved-tools">
                  <button type="button" onClick={() => void renameSaved(item)} disabled={busy} aria-label={t("frequency.renameSaved", { name: item.name })}>{t("frequency.rename")}</button>
                  <button type="button" onClick={() => void changeSavedColor(item)} disabled={busy} aria-label={t("frequency.changeSavedColor", { name: item.name })}>{t("frequency.color")}</button>
                  <button type="button" onClick={() => void removeSaved(item)} disabled={busy} aria-label={t("frequency.deleteSaved", { name: item.name })}>{t("frequency.delete")}</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="weight-library-panel weight-recent-panel" aria-label={t("frequency.recentConversions")}>
        <div className="weight-section-heading">
          <div>
            <h2>{t("frequency.recentConversions")}</h2>
            <p>{t("frequency.latestCalculations")}</p>
          </div>
          <span>{recent.length}</span>
        </div>

        {loading ? (
          <p className="weight-empty-state">{t("frequency.loadingHistory")}</p>
        ) : recent.length === 0 ? (
          <p className="weight-empty-state">{t("frequency.emptyRecent")}</p>
        ) : (
          <div className="weight-recent-list">
            {recent.slice(0, 10).map((item) => (
              <button
                type="button"
                className="weight-recent-item"
                key={item.id}
                onClick={() => loadRecent(item)}
              >
                <span>{item.fromValue} {getFrequencyUnit(item.fromUnitId)?.symbol}</span>
                <span className="weight-recent-arrow">ג†’</span>
                <strong>{item.toValue} {getFrequencyUnit(item.toUnitId)?.symbol}</strong>
                <time>{new Date(item.createdAt).toLocaleString()}</time>
              </button>
            ))}
          </div>
        )}
      </section>
      </div>

      {error && <p className="weight-feedback is-error" role="alert">{error}</p>}
      {message && <p className="weight-feedback" role="status">{message}</p>}
      <img src="/images/explanatory-illustration/frequency-converter-illustration.png" alt="Frequency conversion showing one kilohertz equivalent to one thousand hertz and one million millihertz" className="tool-explanatory-illustration" />

<ToolExplanation content={toolContent} />
    </div>
  );
}
