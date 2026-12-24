"use client";

import styles from "./DataStorageConverterWorkspace.module.css";
import { useEffect, useMemo, useState } from "react";
import useLocalization from "../localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import {
  DATA_STORAGE_UNIT_CATEGORIES,
  DATA_STORAGE_UNITS,
  convertDataStorage,
  formatDataStorageValue,
  getDataStorageUnit,
  type DataStorageUnitCategory,
} from "./dataStorageUnits";
import {
  addRecentDataStorageConversion,
  deleteSavedDataStorageConversion,
  getRecentDataStorageConversions,
  getSavedDataStorageConversions,
  saveDataStorageConversion,
  type RecentDataStorageConversion,
  type SavedDataStorageConversion,
} from "./dataStorageConverterStorage";

const SAVE_COLORS = ["#FFB36B", "#F4D06F", "#A8D5BA", "#9CC7E8", "#C6B4E5", "#F0A6A6"];

type UnitPickerProps = {
  side: "from" | "to";
  unitId: string;
  onChange: (unitId: string) => void;
  t: ReturnType<typeof useLocalization>["t"];
};

function getLocalizedDataStorageUnitName(
  unitId: string,
  fallback: string,
  t: ReturnType<typeof useLocalization>["t"]
): string {
  const keys: Record<string, string> = {
    bit: "dataStorage.unitBit",
    byte: "dataStorage.unitByte",
    kb: "dataStorage.unitKilobyte",
    mb: "dataStorage.unitMegabyte",
    gb: "dataStorage.unitGigabyte",
    tb: "dataStorage.unitTerabyte",
    pb: "dataStorage.unitPetabyte",
    kib: "dataStorage.unitKibibyte",
    mib: "dataStorage.unitMebibyte",
    gib: "dataStorage.unitGibibyte",
    tib: "dataStorage.unitTebibyte",
  };

  const key = keys[unitId];
  return key ? t(key as Parameters<typeof t>[0]) : fallback;
}

function getLocalizedDataStorageCategory(
  category: DataStorageUnitCategory,
  t: ReturnType<typeof useLocalization>["t"]
): string {
  const keys: Record<DataStorageUnitCategory, string> = {
    Basic: "dataStorage.basic",
    "Decimal (SI)": "dataStorage.decimalSi",
    "Binary (IEC)": "dataStorage.binaryIec",
  };

  return t(keys[category] as Parameters<typeof t>[0]);
}

function UnitPicker({ side, unitId, onChange, t }: UnitPickerProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<DataStorageUnitCategory | "All">("All");

  const selected = getDataStorageUnit(unitId);
  const label = t(side === "from" ? "dataStorage.from" : "dataStorage.to");

  const filteredUnits = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();

    return DATA_STORAGE_UNITS.filter((unit) => {
      const matchesCategory = category === "All" || unit.category === category;
      const localizedName = getLocalizedDataStorageUnitName(unit.id, unit.name, t);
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
          <strong>{selected?.symbol ?? t("dataStorage.selectUnit")}</strong>
          <small>
            {selected
              ? getLocalizedDataStorageUnitName(selected.id, selected.name, t)
              : t("dataStorage.chooseUnit")}
          </small>
        </span>
        <span className="weight-chevron" aria-hidden="true">&#9662;</span>
      </button>

      {open && (
        <div className="weight-unit-menu">
          <input
            className="weight-unit-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t("dataStorage.searchUnits")}
            aria-label={t(
              side === "from"
                ? "dataStorage.searchFromUnits"
                : "dataStorage.searchToUnits"
            )}
            autoFocus
          />

          <div className="weight-unit-categories">
            <button
              type="button"
              className={category === "All" ? "is-active" : ""}
              onClick={() => setCategory("All")}
            >
              {t("dataStorage.allCategories")}
            </button>
            {DATA_STORAGE_UNIT_CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                className={category === item ? "is-active" : ""}
                onClick={() => setCategory(item)}
              >
                {getLocalizedDataStorageCategory(item, t)}
              </button>
            ))}
          </div>

          <div className="weight-unit-options">
            {filteredUnits.length === 0 ? (
              <p className="weight-no-units">{t("dataStorage.noMatchingUnits")}</p>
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
                    <strong>
                      {getLocalizedDataStorageUnitName(unit.id, unit.name, t)}
                    </strong>
                    <small>{getLocalizedDataStorageCategory(unit.category, t)}</small>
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

function parseDataStorage(value: string): number | null {
  if (!value.trim()) return null;

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export default function DataStorageConverterWorkspace() {
  const { t, direction, language } = useLocalization();
  const toolContent = getToolContent(language, "data-storage-converter");
  const [fromUnitId, setFromUnitId] = useState("gb");
  const [toUnitId, setToUnitId] = useState("gib");
  const [fromValue, setFromValue] = useState("1");
  const [toValue, setToValue] = useState("0.931322574615");
  const [activeSide, setActiveSide] = useState<"from" | "to">("from");

  const [saved, setSaved] = useState<SavedDataStorageConversion[]>([]);
  const [recent, setRecent] = useState<RecentDataStorageConversion[]>([]);
  const [saveName, setSaveName] = useState("");
  const [saveColor, setSaveColor] = useState(SAVE_COLORS[0]);
  const [showSaveForm, setShowSaveForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [historyEnabled, setHistoryEnabled] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fromUnit = getDataStorageUnit(fromUnitId);
  const toUnit = getDataStorageUnit(toUnitId);

  useEffect(() => {
    let mounted = true;

    Promise.all([
      getSavedDataStorageConversions(),
      getRecentDataStorageConversions(),
    ])
      .then(([savedItems, recentItems]) => {
        if (!mounted) return;
        setSaved(savedItems);
        setRecent(recentItems);
      })
      .catch((reason: unknown) => {
        if (mounted) {
          setError(reason instanceof Error ? reason.message : t("dataStorage.errorLoadData"));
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

    const parsedFrom = parseDataStorage(fromValue);
    const parsedTo = parseDataStorage(toValue);

    if (parsedFrom === null || parsedTo === null) return;

        const timer = window.setTimeout(async () => {
      try {
        const existing = await getRecentDataStorageConversions();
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

        const item: RecentDataStorageConversion = {
          id: makeId(),
          fromUnitId,
          toUnitId,
          fromValue,
          toValue,
          createdAt: new Date().toISOString(),
        };

        await addRecentDataStorageConversion(item);
        const items = await getRecentDataStorageConversions();
        setRecent(items);
      } catch (reason) {
        setError(reason instanceof Error ? reason.message : t("dataStorage.errorSaveRecent"));
      }
    }, 700);

    return () => window.clearTimeout(timer);
  }, [fromValue, toValue, fromUnitId, toUnitId, historyEnabled, loading]);

  function updateFromValue(value: string) {
    setFromValue(value);
    setActiveSide("from");
    setHistoryEnabled(true);

    const parsed = parseDataStorage(value);
    setToValue(parsed === null ? "" : formatDataStorageValue(convertDataStorage(parsed, fromUnitId, toUnitId)));
    setMessage("");
  }

  function updateToValue(value: string) {
    setToValue(value);
    setActiveSide("to");
    setHistoryEnabled(true);

    const parsed = parseDataStorage(value);
    setFromValue(parsed === null ? "" : formatDataStorageValue(convertDataStorage(parsed, toUnitId, fromUnitId)));
    setMessage("");
  }

  function recalculate(nextFromId: string, nextToId: string) {
    if (activeSide === "from") {
      const parsed = parseDataStorage(fromValue);
      setToValue(parsed === null ? "" : formatDataStorageValue(convertDataStorage(parsed, nextFromId, nextToId)));
    } else {
      const parsed = parseDataStorage(toValue);
      setFromValue(parsed === null ? "" : formatDataStorageValue(convertDataStorage(parsed, nextToId, nextFromId)));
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
      getSavedDataStorageConversions(),
      getRecentDataStorageConversions(),
    ]);
    setSaved(savedItems);
    setRecent(recentItems);
  }

  async function handleSave() {
    const name = saveName.trim();
    if (!name) {
      setError(t("dataStorage.enterName"));
      return;
    }

    if (parseDataStorage(fromValue) === null || parseDataStorage(toValue) === null) {
      setError(t("dataStorage.enterValidValue"));
      return;
    }

    setBusy(true);
    setError("");
    try {
      const now = new Date().toISOString();
      const item: SavedDataStorageConversion = {
        id: makeId(),
        name,
        color: saveColor,
        fromUnitId,
        toUnitId,
        fromValue,
        createdAt: now,
        updatedAt: now,
      };

      await saveDataStorageConversion(item);
      await refreshLists();
      setSaveName("");
      setShowSaveForm(false);
      setMessage(t("dataStorage.conversionSaved"));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("dataStorage.errorSave"));
    } finally {
      setBusy(false);
    }
  }

  function loadSaved(item: SavedDataStorageConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(formatDataStorageValue(convertDataStorage(Number(item.fromValue), item.fromUnitId, item.toUnitId)));
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("dataStorage.loadedSaved", { name: item.name }));
    setError("");
  }

  function loadRecent(item: RecentDataStorageConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(item.toValue);
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("dataStorage.recentLoaded"));
    setError("");
  }

  async function renameSaved(item: SavedDataStorageConversion) {
    const nextName = window.prompt(t("dataStorage.renamePrompt"), item.name);
    if (nextName === null || !nextName.trim()) return;

    setBusy(true);
    try {
      await saveDataStorageConversion({
        ...item,
        name: nextName.trim(),
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
      setMessage(t("dataStorage.savedRenamed"));
      setError("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("dataStorage.errorRename"));
    } finally {
      setBusy(false);
    }
  }

  async function changeSavedColor(item: SavedDataStorageConversion) {
    const currentIndex = SAVE_COLORS.indexOf(item.color);
    const nextColor = SAVE_COLORS[(currentIndex + 1) % SAVE_COLORS.length];

    setBusy(true);
    try {
      await saveDataStorageConversion({
        ...item,
        color: nextColor,
        updatedAt: new Date().toISOString(),
      });
      await refreshLists();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("dataStorage.errorUpdateColor"));
    } finally {
      setBusy(false);
    }
  }

  async function removeSaved(item: SavedDataStorageConversion) {
    if (!window.confirm(t("dataStorage.deleteConfirm", { name: item.name }))) return;

    setBusy(true);
    try {
      await deleteSavedDataStorageConversion(item.id);
      await refreshLists();
      setMessage(t("dataStorage.savedDeleted"));
      setError("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("dataStorage.errorDelete"));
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
      setError(t("dataStorage.errorClipboard"));
    }
  }

  const conversionExpression = `${fromValue || "0"} ${fromUnit?.symbol ?? ""} = ${toValue || "0"} ${toUnit?.symbol ?? ""}`;

  return (
    <div className={styles.workspace} dir={direction}>
      <section className="weight-converter-panel" aria-label={t("dataStorage.panelLabel")}>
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
              aria-label={t("dataStorage.valueToConvertFrom")}
              placeholder={t("dataStorage.enterValue")}
            />
          </div>

          <button
            type="button"
            className="weight-swap-button"
            onClick={swapUnits}
            aria-label={t("dataStorage.swapUnits")}
            title={t("dataStorage.swapUnits")}
          >&#8644;</button>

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
              aria-label={t("dataStorage.convertedValue")}
              placeholder={t("dataStorage.enterValue")}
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
            {t("dataStorage.saveConversion")}
          </button>
          <button
            type="button"
            className="weight-secondary-button"
            onClick={() => void copyText(toValue, t("dataStorage.resultCopied"))}
            disabled={!toValue}
          >
            {t("dataStorage.copyResult")}
          </button>
          <button
            type="button"
            className="weight-secondary-button"
            onClick={() => void copyText(conversionExpression, t("dataStorage.conversionCopied"))}
            disabled={!fromValue || !toValue}
          >
            {t("dataStorage.copyConversion")}
          </button>
        </div>

        {showSaveForm && (
          <div className="weight-save-form">
            <label>
              {t("dataStorage.conversionName")}
              <input
                type="text"
                value={saveName}
                onChange={(event) => setSaveName(event.target.value)}
                placeholder={t("dataStorage.exampleName")}
                maxLength={60}
              />
            </label>
            <div className="weight-save-colors" aria-label={t("dataStorage.chooseColor")}>
              {SAVE_COLORS.map((color) => (
                <button
                  type="button"
                  key={color}
                  className={saveColor === color ? "is-selected" : ""}
                  style={{ backgroundColor: color }}
                  aria-label={t("dataStorage.chooseColorValue", { color })}
                  aria-pressed={saveColor === color}
                  onClick={() => setSaveColor(color)}
                />
              ))}
            </div>
            <div className="weight-save-form-actions">
              <button type="button" className="weight-secondary-button" onClick={() => setShowSaveForm(false)}>
                {t("dataStorage.cancel")}
              </button>
              <button type="button" className="weight-primary-button" onClick={() => void handleSave()} disabled={busy}>
                {busy ? t("dataStorage.saving") : t("dataStorage.save")}
              </button>
            </div>
          </div>
        )}
      </section>

      <div className="weight-library-layout">
        <section className="weight-library-panel" aria-label={t("dataStorage.savedConversions")}>
        <div className="weight-section-heading">
          <div>
            <h2>{t("dataStorage.savedConversions")}</h2>
            <p>{t("dataStorage.savedShortcuts")}</p>
          </div>
          <span>{saved.length}</span>
        </div>

        {loading ? (
          <p className="weight-empty-state">{t("dataStorage.loadingSaved")}</p>
        ) : saved.length === 0 ? (
          <p className="weight-empty-state">{t("dataStorage.emptySaved")}</p>
        ) : (
          <div className="weight-saved-grid">
            {saved.map((item) => (
              <article className="weight-saved-card" key={item.id} style={{ borderTopColor: item.color }}>
                <button
                  type="button"
                  className="weight-saved-load"
                  onClick={() => loadSaved(item)}
                  title={t("dataStorage.loadSaved", { name: item.name })}
                >
                  <strong>{item.name}</strong>
                  <span>{item.fromValue} {getDataStorageUnit(item.fromUnitId)?.symbol} &#8594; {getDataStorageUnit(item.toUnitId)?.symbol}</span>
                </button>
                <div className="weight-saved-tools">
                  <button type="button" onClick={() => void renameSaved(item)} disabled={busy} aria-label={t("dataStorage.renameSaved", { name: item.name })}>{t("dataStorage.rename")}</button>
                  <button type="button" onClick={() => void changeSavedColor(item)} disabled={busy} aria-label={t("dataStorage.changeSavedColor", { name: item.name })}>{t("dataStorage.color")}</button>
                  <button type="button" onClick={() => void removeSaved(item)} disabled={busy} aria-label={t("dataStorage.deleteSaved", { name: item.name })}>{t("dataStorage.delete")}</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="weight-library-panel weight-recent-panel" aria-label={t("dataStorage.recentConversions")}>
        <div className="weight-section-heading">
          <div>
            <h2>{t("dataStorage.recentConversions")}</h2>
            <p>{t("dataStorage.latestCalculations")}</p>
          </div>
          <span>{recent.length}</span>
        </div>

        {loading ? (
          <p className="weight-empty-state">{t("dataStorage.loadingHistory")}</p>
        ) : recent.length === 0 ? (
          <p className="weight-empty-state">{t("dataStorage.emptyRecent")}</p>
        ) : (
          <div className="weight-recent-list">
            {recent.slice(0, 10).map((item) => (
              <button
                type="button"
                className="weight-recent-item"
                key={item.id}
                onClick={() => loadRecent(item)}
              >
                <span>{item.fromValue} {getDataStorageUnit(item.fromUnitId)?.symbol}</span>
                <span className="weight-recent-arrow">&#8594;</span>
                <strong>{item.toValue} {getDataStorageUnit(item.toUnitId)?.symbol}</strong>
                <time>{new Date(item.createdAt).toLocaleString(language)}</time>
              </button>
            ))}
          </div>
        )}
      </section>
      </div>

            <div className="tool-explanatory-illustration">
        <img
          src="/images/explanatory-illustration/data-storage-converter-illustration.png"
          alt="Digital storage units converted from kilobytes to megabytes, gigabytes, and terabytes"
          loading="lazy"
        />
      </div>
<ToolExplanation content={toolContent} />
      {error && <p className="weight-feedback is-error" role="alert">{error}</p>}
      {message && <p className="weight-feedback" role="status">{message}</p>}
    </div>
  );
}