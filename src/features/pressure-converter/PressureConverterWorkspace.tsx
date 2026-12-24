"use client";

import styles from "./PressureConverterWorkspace.module.css";
import { useEffect, useMemo, useState } from "react";
import useLocalization from "../localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import {
  PRESSURE_UNIT_CATEGORIES,
  PRESSURE_UNITS,
  convertPressure,
  formatPressureValue,
  getPressureUnit,
  type PressureUnitCategory,
} from "./pressureUnits";
import {
  addRecentPressureConversion,
  deleteSavedPressureConversion,
  getRecentPressureConversions,
  getSavedPressureConversions,
  savePressureConversion,
  type RecentPressureConversion,
  type SavedPressureConversion,
} from "./pressureConverterStorage";

const SAVE_COLORS = ["#FFB36B", "#F4D06F", "#A8D5BA", "#9CC7E8", "#C6B4E5", "#F0A6A6"];

const PRESSURE_STORAGE_ERROR_TRANSLATION_KEYS: Record<string, string> = {
  "IndexedDB is not available in this browser.": "pressureConverter.storageIndexedDbUnavailable",
  "Could not open the pressure converter database.": "pressureConverter.storageOpenDatabase",
  "The pressure converter database is blocked by another open connection.": "pressureConverter.storageDatabaseBlocked",
  "Could not load saved pressure conversions.": "pressureConverter.storageLoadSaved",
  "Could not save the pressure conversion.": "pressureConverter.storageSaveSaved",
  "Saving the pressure conversion was aborted.": "pressureConverter.storageSaveAborted",
  "Could not delete the saved pressure conversion.": "pressureConverter.storageDeleteSaved",
  "Deleting the saved pressure conversion was aborted.": "pressureConverter.storageDeleteAborted",
  "Could not load recent pressure conversions.": "pressureConverter.storageLoadRecent",
  "Could not update recent pressure conversions.": "pressureConverter.storageUpdateRecent",
  "Updating recent pressure conversions was aborted.": "pressureConverter.storageUpdateRecentAborted",
};

function getLocalizedPressureErrorMessage(
  reason: unknown,
  fallbackKey: string,
  t: ReturnType<typeof useLocalization>["t"],
): string {
  if (reason instanceof Error) {
    const translationKey = PRESSURE_STORAGE_ERROR_TRANSLATION_KEYS[reason.message];
    if (translationKey) return t(translationKey);
  }

  return t(fallbackKey);
}

type UnitPickerProps = {
  side: "from" | "to";
  unitId: string;
  onChange: (unitId: string) => void;
};

function UnitPicker({ side, unitId, onChange }: UnitPickerProps) {
  const { t } = useLocalization();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<PressureUnitCategory | "All">("All");

  const selected = getPressureUnit(unitId);
  const unitNameKeys: Record<string, string> = {
    pascal: "pressureConverter.unitPascal",
    kilopascal: "pressureConverter.unitKilopascal",
    megapascal: "pressureConverter.unitMegapascal",
    bar: "pressureConverter.unitBar",
    millibar: "pressureConverter.unitMillibar",
    psi: "pressureConverter.unitPsi",
    atmosphere: "pressureConverter.unitAtmosphere",
    torr: "pressureConverter.unitTorr",
    mmhg: "pressureConverter.unitMmhg",
    inhg: "pressureConverter.unitInhg",
  };
  const categoryNameKeys: Record<PressureUnitCategory, string> = {
    Metric: "pressureConverter.categoryMetric",
    "Imperial & US": "pressureConverter.categoryImperialUs",
  };
  const getUnitName = (id: string) => {
    const unit = getPressureUnit(id);
    return unit ? t(unitNameKeys[id] ?? unit.name) : t("pressureConverter.chooseUnit");
  };
  const getCategoryName = (value: PressureUnitCategory | "All") =>
    value === "All"
      ? t("pressureConverter.allCategories")
      : t(categoryNameKeys[value]);
  const label = t(side === "from" ? "pressureConverter.from" : "pressureConverter.to");
  const searchLabel = t(
    side === "from" ? "pressureConverter.searchFromUnits" : "pressureConverter.searchToUnits",
  );

  const filteredUnits = useMemo(() => {
    const query = search.trim().toLowerCase();

    return PRESSURE_UNITS.filter((unit) => {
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
          <strong>{selected?.symbol ?? t("pressureConverter.selectUnit")}</strong>
          <small>{selected ? getUnitName(selected.id) : t("pressureConverter.chooseUnit")}</small>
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
            placeholder={searchLabel}
            aria-label={searchLabel}
            autoFocus
          />

          <div className="weight-unit-categories">
            <button
              type="button"
              className={category === "All" ? "is-active" : ""}
              onClick={() => setCategory("All")}
            >
              {t("pressureConverter.allCategories")}
            </button>
            {PRESSURE_UNIT_CATEGORIES.map((item) => (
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
              <p className="weight-no-units">{t("pressureConverter.noMatchingUnits")}</p>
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

function parsePressure(value: string): number | null {
  if (!value.trim()) return null;

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export default function PressureConverterWorkspace() {
  const { t, language, direction } = useLocalization();
  const toolContent = getToolContent(language, "pressure-converter");
  const [fromUnitId, setFromUnitId] = useState("bar");
  const [toUnitId, setToUnitId] = useState("psi");
  const [fromValue, setFromValue] = useState("1");
  const [toValue, setToValue] = useState("14.503774");
  const [activeSide, setActiveSide] = useState<"from" | "to">("from");

  const [saved, setSaved] = useState<SavedPressureConversion[]>([]);
  const [recent, setRecent] = useState<RecentPressureConversion[]>([]);
  const [saveName, setSaveName] = useState("");
  const [saveColor, setSaveColor] = useState(SAVE_COLORS[0]);
  const [showSaveForm, setShowSaveForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [historyEnabled, setHistoryEnabled] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fromUnit = getPressureUnit(fromUnitId);
  const toUnit = getPressureUnit(toUnitId);

  useEffect(() => {
    let mounted = true;

    Promise.all([
      getSavedPressureConversions(),
      getRecentPressureConversions(),
    ])
      .then(([savedItems, recentItems]) => {
        if (!mounted) return;
        setSaved(savedItems);
        setRecent(recentItems);
      })
      .catch((reason: unknown) => {
        if (mounted) {
          setError(getLocalizedPressureErrorMessage(reason, "pressureConverter.errorLoadData", t));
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

    const parsedFrom = parsePressure(fromValue);
    const parsedTo = parsePressure(toValue);

    if (parsedFrom === null || parsedTo === null) return;

        const timer = window.setTimeout(async () => {
      try {
        const existing = await getRecentPressureConversions();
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

        const item: RecentPressureConversion = {
          id: makeId(),
          fromUnitId,
          toUnitId,
          fromValue,
          toValue,
          createdAt: new Date().toISOString(),
        };

        await addRecentPressureConversion(item);
        const items = await getRecentPressureConversions();
        setRecent(items);
      } catch (reason) {
        setError(getLocalizedPressureErrorMessage(reason, "pressureConverter.errorSaveRecent", t));
      }
    }, 700);

    return () => window.clearTimeout(timer);
  }, [fromValue, toValue, fromUnitId, toUnitId, historyEnabled, loading]);

  function updateFromValue(value: string) {
    setFromValue(value);
    setActiveSide("from");
    setHistoryEnabled(true);

    const parsed = parsePressure(value);
    setToValue(parsed === null ? "" : formatPressureValue(convertPressure(parsed, fromUnitId, toUnitId)));
    setMessage("");
  }

  function updateToValue(value: string) {
    setToValue(value);
    setActiveSide("to");
    setHistoryEnabled(true);

    const parsed = parsePressure(value);
    setFromValue(parsed === null ? "" : formatPressureValue(convertPressure(parsed, toUnitId, fromUnitId)));
    setMessage("");
  }

  function recalculate(nextFromId: string, nextToId: string) {
    if (activeSide === "from") {
      const parsed = parsePressure(fromValue);
      setToValue(parsed === null ? "" : formatPressureValue(convertPressure(parsed, nextFromId, nextToId)));
    } else {
      const parsed = parsePressure(toValue);
      setFromValue(parsed === null ? "" : formatPressureValue(convertPressure(parsed, nextToId, nextFromId)));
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
      getSavedPressureConversions(),
      getRecentPressureConversions(),
    ]);
    setSaved(savedItems);
    setRecent(recentItems);
  }

  async function handleSave() {
    const name = saveName.trim();
    if (!name) {
      setError(t("pressureConverter.enterName"));
      return;
    }

    if (parsePressure(fromValue) === null || parsePressure(toValue) === null) {
      setError(t("pressureConverter.enterValidPressure"));
      return;
    }

    setBusy(true);
    setError("");
    try {
      const now = new Date().toISOString();
      const item: SavedPressureConversion = {
        id: makeId(),
        name,
        color: saveColor,
        fromUnitId,
        toUnitId,
        fromValue,
        createdAt: now,
        updatedAt: now,
      };

      await savePressureConversion(item);
      await refreshLists();
      setSaveName("");
      setShowSaveForm(false);
      setMessage(t("pressureConverter.conversionSaved"));
    } catch (reason) {
      setError(getLocalizedPressureErrorMessage(reason, "pressureConverter.errorSave", t));
    } finally {
      setBusy(false);
    }
  }

  function loadSaved(item: SavedPressureConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(formatPressureValue(convertPressure(Number(item.fromValue), item.fromUnitId, item.toUnitId)));
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("pressureConverter.loadedSaved", { name: item.name }));
    setError("");
  }

  function loadRecent(item: RecentPressureConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(item.toValue);
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("pressureConverter.recentLoaded"));
    setError("");
  }

  async function renameSaved(item: SavedPressureConversion) {
    const nextName = window.prompt(t("pressureConverter.renamePrompt"), item.name);
    if (nextName === null || !nextName.trim()) return;

    setBusy(true);
    try {
      await savePressureConversion({
        ...item,
        name: nextName.trim(),
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
      setMessage(t("pressureConverter.savedRenamed"));
      setError("");
    } catch (reason) {
      setError(getLocalizedPressureErrorMessage(reason, "pressureConverter.errorRename", t));
    } finally {
      setBusy(false);
    }
  }

  async function changeSavedColor(item: SavedPressureConversion) {
    const currentIndex = SAVE_COLORS.indexOf(item.color);
    const nextColor = SAVE_COLORS[(currentIndex + 1) % SAVE_COLORS.length];

    setBusy(true);
    try {
      await savePressureConversion({
        ...item,
        color: nextColor,
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
    } catch (reason) {
      setError(getLocalizedPressureErrorMessage(reason, "pressureConverter.errorUpdateColor", t));
    } finally {
      setBusy(false);
    }
  }

  async function removeSaved(item: SavedPressureConversion) {
    if (!window.confirm(t("pressureConverter.deleteConfirm", { name: item.name }))) return;

    setBusy(true);
    try {
      await deleteSavedPressureConversion(item.id);
      await refreshLists();
      setMessage(t("pressureConverter.savedDeleted"));
      setError("");
    } catch (reason) {
      setError(getLocalizedPressureErrorMessage(reason, "pressureConverter.errorDelete", t));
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
      setError(t("pressureConverter.errorClipboard"));
    }
  }

  const conversionExpression = `${fromValue || "0"} ${fromUnit?.symbol ?? ""} = ${toValue || "0"} ${toUnit?.symbol ?? ""}`;

  return (
    <div className={styles.workspace} dir={direction}>
      <section className="weight-converter-panel" aria-label={t("pressureConverter.panelLabel")}>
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
            <UnitPicker side="from" unitId={fromUnitId} onChange={changeFromUnit} />
            <input
              className="weight-value-input"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={fromValue}
              onChange={(event) => updateFromValue(event.target.value)}
              aria-label={t("pressureConverter.valueToConvertFrom")}
              placeholder={t("pressureConverter.enterValue")}
            />
          </div>

          <button
            type="button"
            className="weight-swap-button"
            onClick={swapUnits}
            aria-label={t("pressureConverter.swapUnits")}
            title={t("pressureConverter.swapUnits")}
          >
            ג‡„
          </button>

          <div className="weight-value-card">
            <UnitPicker side="to" unitId={toUnitId} onChange={changeToUnit} />
            <input
              className="weight-value-input"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={toValue}
              onChange={(event) => updateToValue(event.target.value)}
              aria-label={t("pressureConverter.convertedValue")}
              placeholder={t("pressureConverter.enterValue")}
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
            + {t("pressureConverter.saveConversion")}
          </button>
          <button
            type="button"
            className="weight-secondary-button"
            onClick={() => void copyText(toValue, t("pressureConverter.resultCopied"))}
            disabled={!toValue}
          >
            {t("pressureConverter.copyResult")}
          </button>
          <button
            type="button"
            className="weight-secondary-button"
            onClick={() => void copyText(conversionExpression, t("pressureConverter.conversionCopied"))}
            disabled={!fromValue || !toValue}
          >
            {t("pressureConverter.copyConversion")}
          </button>
        </div>

        {showSaveForm && (
          <div className="weight-save-form">
            <label>
              {t("pressureConverter.conversionName")}
              <input
                type="text"
                value={saveName}
                onChange={(event) => setSaveName(event.target.value)}
                placeholder={t("pressureConverter.exampleName")}
                maxLength={60}
              />
            </label>
            <div className="weight-save-colors" aria-label={t("pressureConverter.chooseColor")}>
              {SAVE_COLORS.map((color) => (
                <button
                  type="button"
                  key={color}
                  className={saveColor === color ? "is-selected" : ""}
                  style={{ backgroundColor: color }}
                  aria-label={t("pressureConverter.chooseColorValue", { color })}
                  aria-pressed={saveColor === color}
                  onClick={() => setSaveColor(color)}
                />
              ))}
            </div>
            <div className="weight-save-form-actions">
              <button type="button" className="weight-secondary-button" onClick={() => setShowSaveForm(false)}>
                {t("pressureConverter.cancel")}
              </button>
              <button type="button" className="weight-primary-button" onClick={() => void handleSave()} disabled={busy}>
                {busy ? t("pressureConverter.saving") : t("pressureConverter.save")}
              </button>
            </div>
          </div>
        )}
      </section>

      <div className="weight-library-layout">
      <section className="weight-library-panel" aria-label={t("pressureConverter.savedConversions")}>
        <div className="weight-section-heading">
          <div>
            <h2>{t("pressureConverter.savedConversions")}</h2>
            <p>{t("pressureConverter.savedShortcuts")}</p>
          </div>
          <span>{saved.length}</span>
        </div>

        {loading ? (
          <p className="weight-empty-state">{t("pressureConverter.loadingSaved")}</p>
        ) : saved.length === 0 ? (
          <p className="weight-empty-state">{t("pressureConverter.emptySaved")}</p>
        ) : (
          <div className="weight-saved-grid">
            {saved.map((item) => (
              <article className="weight-saved-card" key={item.id} style={{ borderTopColor: item.color }}>
                <button
                  type="button"
                  className="weight-saved-load"
                  onClick={() => loadSaved(item)}
                  title={t("pressureConverter.loadSaved", { name: item.name })}
                >
                  <strong>{item.name}</strong>
                  <span>{item.fromValue} {getPressureUnit(item.fromUnitId)?.symbol} ג†’ {getPressureUnit(item.toUnitId)?.symbol}</span>
                </button>
                <div className="weight-saved-tools">
                  <button type="button" onClick={() => void renameSaved(item)} disabled={busy} aria-label={t("pressureConverter.renameSaved", { name: item.name })}>{t("pressureConverter.rename")}</button>
                  <button type="button" onClick={() => void changeSavedColor(item)} disabled={busy} aria-label={t("pressureConverter.changeSavedColor", { name: item.name })}>{t("pressureConverter.color")}</button>
                  <button type="button" onClick={() => void removeSaved(item)} disabled={busy} aria-label={t("pressureConverter.deleteSaved", { name: item.name })}>{t("pressureConverter.delete")}</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="weight-library-panel weight-recent-panel" aria-label={t("pressureConverter.recentConversions")}>
        <div className="weight-section-heading">
          <div>
            <h2>{t("pressureConverter.recentConversions")}</h2>
            <p>{t("pressureConverter.latestCalculations")}</p>
          </div>
          <span>{recent.length}</span>
        </div>

        {loading ? (
          <p className="weight-empty-state">{t("pressureConverter.loadingHistory")}</p>
        ) : recent.length === 0 ? (
          <p className="weight-empty-state">{t("pressureConverter.emptyRecent")}</p>
        ) : (
          <div className="weight-recent-list">
            {recent.slice(0, 10).map((item) => (
              <button
                type="button"
                className="weight-recent-item"
                key={item.id}
                onClick={() => loadRecent(item)}
              >
                <span>{item.fromValue} {getPressureUnit(item.fromUnitId)?.symbol}</span>
                <span className="weight-recent-arrow">ג†’</span>
                <strong>{item.toValue} {getPressureUnit(item.toUnitId)?.symbol}</strong>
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
          src="/images/explanatory-illustration/pressure-converter-illustration.png"
          alt="Pressure conversion showing one bar equivalent to one hundred kilopascals and fourteen point five psi"
          loading="lazy"
        />
      </div>
<ToolExplanation content={toolContent} />
    </div>
  );
}
