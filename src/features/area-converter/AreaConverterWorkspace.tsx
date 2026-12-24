"use client";

import styles from "./AreaConverterWorkspace.module.css";
import { useEffect, useMemo, useState } from "react";
import useLocalization from "../localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import {
  AREA_UNIT_CATEGORIES,
  AREA_UNITS,
  convertArea,
  formatAreaValue,
  getAreaUnit,
  type AreaUnitCategory,
} from "./areaUnits";
import {
  addRecentAreaConversion,
  deleteSavedAreaConversion,
  getRecentAreaConversions,
  getSavedAreaConversions,
  saveAreaConversion,
  type RecentAreaConversion,
  type SavedAreaConversion,
} from "./areaConverterStorage";

const SAVE_COLORS = ["#FFB36B", "#F4D06F", "#A8D5BA", "#9CC7E8", "#C6B4E5", "#F0A6A6"];

type UnitPickerProps = {
  side: "from" | "to";
  unitId: string;
  onChange: (unitId: string) => void;
  t: ReturnType<typeof useLocalization>["t"];
};

function getLocalizedUnitName(
  unitId: string,
  fallback: string,
  t: UnitPickerProps["t"],
): string {
  const keys: Record<string, string> = {
    "square-millimeter": "area.unitSquareMillimeter",
    "square-centimeter": "area.unitSquareCentimeter",
    "square-meter": "area.unitSquareMeter",
    "square-kilometer": "area.unitSquareKilometer",
    "square-inch": "area.unitSquareInch",
    "square-foot": "area.unitSquareFoot",
    "square-yard": "area.unitSquareYard",
    "square-mile": "area.unitSquareMile",
    hectare: "area.unitHectare",
    acre: "area.unitAcre",
  };
  const key = keys[unitId];
  return key ? t(key as Parameters<typeof t>[0]) : fallback;
}

function getLocalizedCategory(
  category: AreaUnitCategory,
  t: UnitPickerProps["t"],
): string {
  const keys: Record<AreaUnitCategory, string> = {
    Metric: "area.metric",
    "Imperial & US": "area.imperialUs",
    "Land Measurement": "area.landMeasurement",
  };
  return t(keys[category] as Parameters<typeof t>[0]);
}

function UnitPicker({ side, unitId, onChange, t }: UnitPickerProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<AreaUnitCategory | "All">("All");

  const selected = getAreaUnit(unitId);
  const label = side === "from" ? t("area.from") : t("area.to");
  const filteredUnits = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();

    return AREA_UNITS.filter((unit) => {
      const localizedName = getLocalizedUnitName(unit.id, unit.name, t);
      const matchesCategory = category === "All" || unit.category === category;
      const matchesSearch =
        !query ||
        localizedName.toLocaleLowerCase().includes(query) ||
        unit.name.toLocaleLowerCase().includes(query) ||
        unit.symbol.toLocaleLowerCase().includes(query);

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
          <strong>{selected?.symbol ?? t("area.selectUnit")}</strong>
          <small>
            {selected
              ? getLocalizedUnitName(selected.id, selected.name, t)
              : t("area.chooseUnit")}
          </small>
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
            placeholder={t("area.searchUnits")}
            aria-label={t(
              side === "from" ? "area.searchFromUnits" : "area.searchToUnits",
            )}
            autoFocus
          />

          <div className="weight-unit-categories">
            <button
              type="button"
              className={category === "All" ? "is-active" : ""}
              onClick={() => setCategory("All")}
            >
              {t("area.allCategories")}
            </button>
            {AREA_UNIT_CATEGORIES.map((item) => (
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
              <p className="weight-no-units">{t("area.noMatchingUnits")}</p>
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

function parseArea(value: string): number | null {
  if (!value.trim()) return null;

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export default function AreaConverterWorkspace() {
  const { t, direction, language } = useLocalization();
  const toolContent = getToolContent(language, "area-converter");
  const [fromUnitId, setFromUnitId] = useState("square-meter");
  const [toUnitId, setToUnitId] = useState("square-foot");
  const [fromValue, setFromValue] = useState("100");
  const [toValue, setToValue] = useState("1076.391042");
  const [activeSide, setActiveSide] = useState<"from" | "to">("from");

  const [saved, setSaved] = useState<SavedAreaConversion[]>([]);
  const [recent, setRecent] = useState<RecentAreaConversion[]>([]);
  const [saveName, setSaveName] = useState("");
  const [saveColor, setSaveColor] = useState(SAVE_COLORS[0]);
  const [showSaveForm, setShowSaveForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [historyEnabled, setHistoryEnabled] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fromUnit = getAreaUnit(fromUnitId);
  const toUnit = getAreaUnit(toUnitId);

  useEffect(() => {
    let mounted = true;

    Promise.all([
      getSavedAreaConversions(),
      getRecentAreaConversions(),
    ])
      .then(([savedItems, recentItems]) => {
        if (!mounted) return;
        setSaved(savedItems);
        setRecent(recentItems);
      })
      .catch((reason: unknown) => {
        if (mounted) {
          setError(reason instanceof Error ? reason.message : t("area.errorLoadData"));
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

    const parsedFrom = parseArea(fromValue);
    const parsedTo = parseArea(toValue);

    if (parsedFrom === null || parsedTo === null) return;

        const timer = window.setTimeout(async () => {
      try {
        const existing = await getRecentAreaConversions();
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

        const item: RecentAreaConversion = {
          id: makeId(),
          fromUnitId,
          toUnitId,
          fromValue,
          toValue,
          createdAt: new Date().toISOString(),
        };

        await addRecentAreaConversion(item);
        const items = await getRecentAreaConversions();
        setRecent(items);
      } catch (reason) {
        setError(reason instanceof Error ? reason.message : t("area.errorSaveRecent"));
      }
    }, 700);

    return () => window.clearTimeout(timer);
  }, [fromValue, toValue, fromUnitId, toUnitId, historyEnabled, loading]);

  function updateFromValue(value: string) {
    setFromValue(value);
    setActiveSide("from");
    setHistoryEnabled(true);

    const parsed = parseArea(value);
    setToValue(parsed === null ? "" : formatAreaValue(convertArea(parsed, fromUnitId, toUnitId)));
    setMessage("");
  }

  function updateToValue(value: string) {
    setToValue(value);
    setActiveSide("to");
    setHistoryEnabled(true);

    const parsed = parseArea(value);
    setFromValue(parsed === null ? "" : formatAreaValue(convertArea(parsed, toUnitId, fromUnitId)));
    setMessage("");
  }

  function recalculate(nextFromId: string, nextToId: string) {
    if (activeSide === "from") {
      const parsed = parseArea(fromValue);
      setToValue(parsed === null ? "" : formatAreaValue(convertArea(parsed, nextFromId, nextToId)));
    } else {
      const parsed = parseArea(toValue);
      setFromValue(parsed === null ? "" : formatAreaValue(convertArea(parsed, nextToId, nextFromId)));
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
      getSavedAreaConversions(),
      getRecentAreaConversions(),
    ]);
    setSaved(savedItems);
    setRecent(recentItems);
  }

  async function handleSave() {
    const name = saveName.trim();
    if (!name) {
      setError(t("area.enterName"));
      return;
    }

    if (parseArea(fromValue) === null || parseArea(toValue) === null) {
      setError(t("area.enterValidValue"));
      return;
    }

    setBusy(true);
    setError("");
    try {
      const now = new Date().toISOString();
      const item: SavedAreaConversion = {
        id: makeId(),
        name,
        color: saveColor,
        fromUnitId,
        toUnitId,
        fromValue,
        createdAt: now,
        updatedAt: now,
      };

      await saveAreaConversion(item);
      await refreshLists();
      setSaveName("");
      setShowSaveForm(false);
      setMessage(t("area.conversionSaved"));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("area.errorSave"));
    } finally {
      setBusy(false);
    }
  }

  function loadSaved(item: SavedAreaConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(formatAreaValue(convertArea(Number(item.fromValue), item.fromUnitId, item.toUnitId)));
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("area.loadedSaved", { name: item.name }));
    setError("");
  }

  function loadRecent(item: RecentAreaConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(item.toValue);
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("area.recentLoaded"));
    setError("");
  }

  async function renameSaved(item: SavedAreaConversion) {
    const nextName = window.prompt(t("area.renamePrompt"), item.name);
    if (nextName === null || !nextName.trim()) return;

    setBusy(true);
    try {
      await saveAreaConversion({
        ...item,
        name: nextName.trim(),
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
      setMessage(t("area.savedRenamed"));
      setError("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("area.errorRename"));
    } finally {
      setBusy(false);
    }
  }

  async function changeSavedColor(item: SavedAreaConversion) {
    const currentIndex = SAVE_COLORS.indexOf(item.color);
    const nextColor = SAVE_COLORS[(currentIndex + 1) % SAVE_COLORS.length];

    setBusy(true);
    try {
      await saveAreaConversion({
        ...item,
        color: nextColor,
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("area.errorUpdateColor"));
    } finally {
      setBusy(false);
    }
  }

  async function removeSaved(item: SavedAreaConversion) {
    if (!window.confirm(t("area.deleteConfirm", { name: item.name }))) return;

    setBusy(true);
    try {
      await deleteSavedAreaConversion(item.id);
      await refreshLists();
      setMessage(t("area.savedDeleted"));
      setError("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("area.errorDelete"));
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
      setError(t("area.errorClipboard"));
    }
  }

  const conversionExpression = `${fromValue || "0"} ${fromUnit?.symbol ?? ""} = ${toValue || "0"} ${toUnit?.symbol ?? ""}`;

  return (
    <div className={styles.workspace} dir={direction}>
      <section className="weight-converter-panel" aria-label={t("area.panelLabel")}>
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
            <UnitPicker side="from" unitId={fromUnitId} onChange={changeFromUnit} t={t} />
            <input
              className="weight-value-input"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={fromValue}
              onChange={(event) => updateFromValue(event.target.value)}
              aria-label={t("area.valueToConvertFrom")}
              placeholder={t("area.enterValue")}
            />
          </div>

          <button
            type="button"
            className="weight-swap-button"
            onClick={swapUnits}
            aria-label={t("area.swapUnits")}
            title={t("area.swapUnits")}
          >
            ג‡„
          </button>

          <div className="weight-value-card">
            <UnitPicker side="to" unitId={toUnitId} onChange={changeToUnit} t={t} />
            <input
              className="weight-value-input"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={toValue}
              onChange={(event) => updateToValue(event.target.value)}
              aria-label={t("area.convertedValue")}
              placeholder={t("area.enterValue")}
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
            {t("area.saveConversion")}
          </button>
          <button
            type="button"
            className="weight-secondary-button"
            onClick={() => void copyText(toValue, t("area.resultCopied"))}
            disabled={!toValue}
          >
            {t("area.copyResult")}
          </button>
          <button
            type="button"
            className="weight-secondary-button"
            onClick={() => void copyText(conversionExpression, t("area.conversionCopied"))}
            disabled={!fromValue || !toValue}
          >
            {t("area.copyConversion")}
          </button>
        </div>

        {showSaveForm && (
          <div className="weight-save-form">
            <label>
              {t("area.conversionName")}
              <input
                type="text"
                value={saveName}
                onChange={(event) => setSaveName(event.target.value)}
                placeholder={t("area.exampleName")}
                maxLength={60}
              />
            </label>
            <div className="weight-save-colors" aria-label={t("area.chooseColor")}>
              {SAVE_COLORS.map((color) => (
                <button
                  type="button"
                  key={color}
                  className={saveColor === color ? "is-selected" : ""}
                  style={{ backgroundColor: color }}
                  aria-label={t("area.chooseColorValue", { color })}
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
                {busy ? t("area.saving") : t("common.save")}
              </button>
            </div>
          </div>
        )}
      </section>

      <div className="weight-library-layout">
<section className="weight-library-panel" aria-label={t("area.savedConversions")}>
        <div className="weight-section-heading">
          <div>
            <h2>{t("area.savedConversions")}</h2>
            <p>{t("area.savedShortcuts")}</p>
          </div>
          <span>{saved.length}</span>
        </div>

        {loading ? (
          <p className="weight-empty-state">{t("area.loadingSaved")}</p>
        ) : saved.length === 0 ? (
          <p className="weight-empty-state">{t("area.emptySaved")}</p>
        ) : (
          <div className="weight-saved-grid">
            {saved.map((item) => (
              <article className="weight-saved-card" key={item.id} style={{ borderTopColor: item.color }}>
                <button
                  type="button"
                  className="weight-saved-load"
                  onClick={() => loadSaved(item)}
                  title={t("area.loadSaved", { name: item.name })}
                >
                  <strong>{item.name}</strong>
                  <span>{item.fromValue} {getAreaUnit(item.fromUnitId)?.symbol} ג†’ {getAreaUnit(item.toUnitId)?.symbol}</span>
                </button>
                <div className="weight-saved-tools">
                  <button type="button" onClick={() => void renameSaved(item)} disabled={busy} aria-label={t("area.renameSaved", { name: item.name })}>{t("common.rename")}</button>
                  <button type="button" onClick={() => void changeSavedColor(item)} disabled={busy} aria-label={t("area.changeSavedColor", { name: item.name })}>{t("area.color")}</button>
                  <button type="button" onClick={() => void removeSaved(item)} disabled={busy} aria-label={t("area.deleteSaved", { name: item.name })}>{t("common.delete")}</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="weight-library-panel weight-recent-panel" aria-label={t("area.recentConversions")}>
        <div className="weight-section-heading">
          <div>
            <h2>{t("area.recentConversions")}</h2>
            <p>{t("area.latestCalculations")}</p>
          </div>
          <span>{recent.length}</span>
        </div>

        {loading ? (
          <p className="weight-empty-state">{t("area.loadingHistory")}</p>
        ) : recent.length === 0 ? (
          <p className="weight-empty-state">{t("area.emptyRecent")}</p>
        ) : (
          <div className="weight-recent-list">
            {recent.slice(0, 10).map((item) => (
              <button
                type="button"
                className="weight-recent-item"
                key={item.id}
                onClick={() => loadRecent(item)}
              >
                <span>{item.fromValue} {getAreaUnit(item.fromUnitId)?.symbol}</span>
                <span className="weight-recent-arrow">ג†’</span>
                <strong>{item.toValue} {getAreaUnit(item.toUnitId)?.symbol}</strong>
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
          src="/images/explanatory-illustration/area-converter-illustration.png"
          alt="Area conversion showing one square meter equivalent to ten thousand square centimeters"
          loading="lazy"
        />
      </div>
      <ToolExplanation content={toolContent} />
    </div>
  );
}