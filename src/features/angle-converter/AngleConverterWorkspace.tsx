"use client";

import styles from "./AngleConverterWorkspace.module.css";
import { useEffect, useMemo, useState } from "react";
import useLocalization from "../localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import {
  ANGLE_UNIT_CATEGORIES,
  ANGLE_UNITS,
  convertAngle,
  formatAngleValue,
  parseAngle,
  getAngleUnit,
  type AngleUnitCategory,
} from "./angleUnits";
import {
  addRecentAngleConversion,
  deleteSavedAngleConversion,
  getRecentAngleConversions,
  getSavedAngleConversions,
  saveAngleConversion,
  type RecentAngleConversion,
  type SavedAngleConversion,
} from "./angleConverterStorage";

const SAVE_COLORS = ["#FFB36B", "#F4D06F", "#A8D5BA", "#9CC7E8", "#C6B4E5", "#F0A6A6"];

type UnitPickerProps = {
  side: "from" | "to";
  unitId: string;
  onChange: (unitId: string) => void;
  t: ReturnType<typeof useLocalization>["t"];
};

function UnitPicker({ side, unitId, onChange, t }: UnitPickerProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<AngleUnitCategory | "All">("All");

  const selected = getAngleUnit(unitId);

  const getLocalizedUnitName = (unit: (typeof ANGLE_UNITS)[number]) => {
    switch (unit.id) {
      case "degree": return t("angle.unitDegree");
      case "radian": return t("angle.unitRadian");
      case "gradian": return t("angle.unitGradian");
      case "arcminute": return t("angle.unitArcminute");
      case "arcsecond": return t("angle.unitArcsecond");
      case "revolution": return t("angle.unitRevolution");
      default: return unit.name;
    }
  };

  const filteredUnits = useMemo(() => {
    const query = search.trim().toLowerCase();

    return ANGLE_UNITS.filter((unit) => {
      const matchesCategory = category === "All" || unit.category === category;
      const matchesSearch =
        !query ||
        getLocalizedUnitName(unit).toLowerCase().includes(query) ||
        unit.name.toLowerCase().includes(query) ||
        unit.symbol.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [category, search, t]);

  return (
    <div className="weight-unit-picker">
      <span className="weight-field-label">{t(side === "from" ? "angle.from" : "angle.to")}</span>
      <button
        type="button"
        className="weight-unit-trigger"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span>
          <strong>{selected?.symbol ?? t("angle.selectUnit")}</strong>
          <small>{selected ? getLocalizedUnitName(selected) : t("angle.chooseUnit")}</small>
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
            aria-label={t(side === "from" ? "angle.searchFromUnits" : "angle.searchToUnits")}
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
            {ANGLE_UNIT_CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                className={category === item ? "is-active" : ""}
                onClick={() => setCategory(item)}
              >
                {item === "Main Units" ? t("angle.mainUnits") : t("angle.subdivisions")}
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
                    <strong>{getLocalizedUnitName(unit)}</strong>
                    <small>{unit.category === "Main Units" ? t("angle.mainUnits") : t("angle.subdivisions")}</small>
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

export default function AngleConverterWorkspace() {
  const { t, direction, language } = useLocalization();
  const toolContent = getToolContent(language, "angle-converter");
  const [fromUnitId, setFromUnitId] = useState("degree");
  const [toUnitId, setToUnitId] = useState("radian");
  const [fromValue, setFromValue] = useState("90");
  const [toValue, setToValue] = useState("1.570796326795");
  const [activeSide, setActiveSide] = useState<"from" | "to">("from");

  const [saved, setSaved] = useState<SavedAngleConversion[]>([]);
  const [recent, setRecent] = useState<RecentAngleConversion[]>([]);
  const [saveName, setSaveName] = useState("");
  const [saveColor, setSaveColor] = useState(SAVE_COLORS[0]);
  const [showSaveForm, setShowSaveForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [historyEnabled, setHistoryEnabled] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fromUnit = getAngleUnit(fromUnitId);
  const toUnit = getAngleUnit(toUnitId);

  useEffect(() => {
    let mounted = true;

    Promise.all([
      getSavedAngleConversions(),
      getRecentAngleConversions(),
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

    const parsedFrom = parseAngle(fromValue);
    const parsedTo = parseAngle(toValue);

    if (parsedFrom === null || parsedTo === null || !Number.isFinite(parsedFrom) || !Number.isFinite(parsedTo)) return;

        const timer = window.setTimeout(async () => {
      try {
        const existing = await getRecentAngleConversions();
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

        const item: RecentAngleConversion = {
          id: makeId(),
          fromUnitId,
          toUnitId,
          fromValue,
          toValue,
          createdAt: new Date().toISOString(),
        };

        await addRecentAngleConversion(item);
        const items = await getRecentAngleConversions();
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

    const parsed = parseAngle(value);
    setToValue(parsed === null ? "" : formatAngleValue(convertAngle(parsed, fromUnitId, toUnitId)));
    setMessage("");
  }

  function updateToValue(value: string) {
    setToValue(value);
    setActiveSide("to");
    setHistoryEnabled(true);

    const parsed = parseAngle(value);
    setFromValue(parsed === null ? "" : formatAngleValue(convertAngle(parsed, toUnitId, fromUnitId)));
    setMessage("");
  }

  function recalculate(nextFromId: string, nextToId: string) {
    if (activeSide === "from") {
      const parsed = parseAngle(fromValue);
      setToValue(parsed === null ? "" : formatAngleValue(convertAngle(parsed, nextFromId, nextToId)));
    } else {
      const parsed = parseAngle(toValue);
      setFromValue(parsed === null ? "" : formatAngleValue(convertAngle(parsed, nextToId, nextFromId)));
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
      getSavedAngleConversions(),
      getRecentAngleConversions(),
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

    const parsedFrom = parseAngle(fromValue);
    const parsedTo = parseAngle(toValue);

    if (
      parsedFrom === null ||
      parsedTo === null ||
      !Number.isFinite(parsedFrom) ||
      !Number.isFinite(parsedTo)
    ) {
      setError(t("angle.enterFiniteValues"));
      return;
    }

    setBusy(true);
    setError("");
    try {
      const now = new Date().toISOString();
      const item: SavedAngleConversion = {
        id: makeId(),
        name,
        color: saveColor,
        fromUnitId,
        toUnitId,
        fromValue,
        createdAt: now,
        updatedAt: now,
      };

      await saveAngleConversion(item);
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

  function loadSaved(item: SavedAngleConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(formatAngleValue(convertAngle(Number(item.fromValue), item.fromUnitId, item.toUnitId)));
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("angle.loadedSaved", { name: item.name }));
    setError("");
  }

  function loadRecent(item: RecentAngleConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(item.toValue);
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("angle.recentLoaded"));
    setError("");
  }

  async function renameSaved(item: SavedAngleConversion) {
    const nextName = window.prompt(t("angle.renamePrompt"), item.name);
    if (nextName === null || !nextName.trim()) return;

    setBusy(true);
    try {
      await saveAngleConversion({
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

  async function changeSavedColor(item: SavedAngleConversion) {
    const currentIndex = SAVE_COLORS.indexOf(item.color);
    const nextColor = SAVE_COLORS[(currentIndex + 1) % SAVE_COLORS.length];

    setBusy(true);
    try {
      await saveAngleConversion({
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

  async function removeSaved(item: SavedAngleConversion) {
    if (!window.confirm(t("angle.deleteConfirm", { name: item.name }))) return;

    setBusy(true);
    try {
      await deleteSavedAngleConversion(item.id);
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
    <div className={`${styles.workspace} weight-converter-workspace angle-converter-workspace`} dir={direction}>
      <section className="weight-converter-panel" aria-label={t("angle.panelLabel")}>
        <div className="weight-converter-heading">
  <div>
    <h2>{t("common.workspace")}</h2>
  </div>
  <span className="weight-live-indicator"><i /> {t("angle.liveConversion")}</span>
</div>

        <div className="weight-converter-fields">
          <div className="weight-value-card">
            <UnitPicker side="from" unitId={fromUnitId} onChange={changeFromUnit} t={t} />
            <input
              className="weight-value-input"
              type="text"
                            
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
            <UnitPicker side="to" unitId={toUnitId} onChange={changeToUnit} t={t} />
            <input
              className="weight-value-input"
              type="text"
                            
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
            {`+ ${t("angle.saveConversion")}`}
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
                  <span>{item.fromValue} {getAngleUnit(item.fromUnitId)?.symbol} ג†’ {getAngleUnit(item.toUnitId)?.symbol}</span>
                </button>
                <div className="weight-saved-tools">
                  <button type="button" onClick={() => void renameSaved(item)} disabled={busy} aria-label={`Rename ${item.name}`}>{t("common.rename")}</button>
                  <button type="button" onClick={() => void changeSavedColor(item)} disabled={busy} aria-label={`Change color of ${item.name}`}>{t("angle.color")}</button>
                  <button type="button" onClick={() => void removeSaved(item)} disabled={busy} aria-label={`Delete ${item.name}`}>{t("common.delete")}</button>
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
                <span>{item.fromValue} {getAngleUnit(item.fromUnitId)?.symbol}</span>
                <span className="weight-recent-arrow">ג†’</span>
                <strong>{item.toValue} {getAngleUnit(item.toUnitId)?.symbol}</strong>
                <time>{new Date(item.createdAt).toLocaleString(language)}</time>
              </button>
            ))}
          </div>
        )}
      </section>

      </div>

      {error && <p className="weight-feedback is-error" role="alert">{error}</p>}
      {message && <p className="weight-feedback" role="status">{message}</p>}

      <img src="/images/explanatory-illustration/angle-converter-illustration.png" alt="Angle conversion showing a right angle equivalent to ninety degrees, pi over two radians, and one hundred gradians" className="tool-explanatory-illustration" />

<ToolExplanation content={toolContent} />
    </div>
  );
}
