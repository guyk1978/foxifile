"use client";

import styles from "./EnergyConverterWorkspace.module.css";
import { useEffect, useMemo, useState } from "react";
import useLocalization from "../localization/useLocalization";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { getToolContent } from "@/features/localization/tool-content";
import {
  ENERGY_UNIT_CATEGORIES,
  ENERGY_UNITS,
  convertEnergy,
  formatEnergyValue,
  parseEnergy,
  getEnergyUnit,
  type EnergyUnitCategory,
} from "./energyUnits";
import {
  addRecentEnergyConversion,
  deleteSavedEnergyConversion,
  getRecentEnergyConversions,
  getSavedEnergyConversions,
  saveEnergyConversion,
  type RecentEnergyConversion,
  type SavedEnergyConversion,
} from "./energyConverterStorage";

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
  const [category, setCategory] = useState<EnergyUnitCategory | "All">("All");

  const selected = getEnergyUnit(unitId);

  const getUnitName = (id: string) => {
    const keys: Record<string, string> = {
      joule: "energy.unitJoule",
      kilojoule: "energy.unitKilojoule",
      calorie: "energy.unitCalorie",
      kilocalorie: "energy.unitKilocalorie",
      wh: "energy.unitWattHour",
      kwh: "energy.unitKilowattHour",
      btu: "energy.unitBritishThermalUnit",
    };

    return t(keys[id] ?? id);
  };

  const getCategoryName = (value: EnergyUnitCategory | "All") => {
    const keys: Record<string, string> = {
      "Metric & SI": "energy.categoryMetricSI",
      Thermal: "energy.categoryThermal",
      Electrical: "energy.categoryElectrical",
    };

    return value === "All" ? t("energy.allCategories") : t(keys[value]);
  };

  const filteredUnits = useMemo(() => {
    const query = search.trim().toLowerCase();

    return ENERGY_UNITS.filter((unit) => {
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
          <strong>{selected?.symbol ?? t("energy.selectUnit")}</strong>
          <small>{selected ? getUnitName(selected.id) : t("energy.chooseUnit")}</small>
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
            placeholder={t("energy.searchUnits")}
            aria-label={searchLabel}
            autoFocus
          />

          <div className="weight-unit-categories">
            <button
              type="button"
              className={category === "All" ? "is-active" : ""}
              onClick={() => setCategory("All")}
            >
              {t("energy.allCategories")}
            </button>
            {ENERGY_UNIT_CATEGORIES.map((item) => (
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
              <p className="weight-no-units">{t("energy.noMatchingUnits")}</p>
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

export default function EnergyConverterWorkspace() {
  const { t, direction, language } = useLocalization();
  const toolContent = getToolContent(language, "energy-converter");
  const [fromUnitId, setFromUnitId] = useState("joule");
  const [toUnitId, setToUnitId] = useState("kilojoule");
  const [fromValue, setFromValue] = useState("1000");
  const [toValue, setToValue] = useState("1");
  const [activeSide, setActiveSide] = useState<"from" | "to">("from");

  const [saved, setSaved] = useState<SavedEnergyConversion[]>([]);
  const [recent, setRecent] = useState<RecentEnergyConversion[]>([]);
  const [saveName, setSaveName] = useState("");
  const [saveColor, setSaveColor] = useState(SAVE_COLORS[0]);
  const [showSaveForm, setShowSaveForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [historyEnabled, setHistoryEnabled] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fromUnit = getEnergyUnit(fromUnitId);
  const toUnit = getEnergyUnit(toUnitId);

  useEffect(() => {
    let mounted = true;

    Promise.all([
      getSavedEnergyConversions(),
      getRecentEnergyConversions(),
    ])
      .then(([savedItems, recentItems]) => {
        if (!mounted) return;
        setSaved(savedItems);
        setRecent(recentItems);
      })
      .catch((reason: unknown) => {
        if (mounted) {
          setError(reason instanceof Error ? reason.message : t("energy.errorLoadData"));
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [t]);

  useEffect(() => {
    if (!historyEnabled || loading) return;

    const parsedFrom = parseEnergy(fromValue);
    const parsedTo = parseEnergy(toValue);

    if (parsedFrom === null || parsedTo === null) return;

        const timer = window.setTimeout(async () => {
      try {
        const existing = await getRecentEnergyConversions();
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

        const item: RecentEnergyConversion = {
          id: makeId(),
          fromUnitId,
          toUnitId,
          fromValue,
          toValue,
          createdAt: new Date().toISOString(),
        };

        await addRecentEnergyConversion(item);
        const items = await getRecentEnergyConversions();
        setRecent(items);
      } catch (reason) {
        setError(reason instanceof Error ? reason.message : t("energy.errorSaveRecent"));
      }
    }, 700);

    return () => window.clearTimeout(timer);
  }, [fromValue, toValue, fromUnitId, toUnitId, historyEnabled, loading, t]);

  function updateFromValue(value: string) {
    setFromValue(value);
    setActiveSide("from");
    setHistoryEnabled(true);

    const parsed = parseEnergy(value);
    setToValue(parsed === null ? "" : formatEnergyValue(convertEnergy(parsed, fromUnitId, toUnitId)));
    setMessage("");
  }

  function updateToValue(value: string) {
    setToValue(value);
    setActiveSide("to");
    setHistoryEnabled(true);

    const parsed = parseEnergy(value);
    setFromValue(parsed === null ? "" : formatEnergyValue(convertEnergy(parsed, toUnitId, fromUnitId)));
    setMessage("");
  }

  function recalculate(nextFromId: string, nextToId: string) {
    if (activeSide === "from") {
      const parsed = parseEnergy(fromValue);
      setToValue(parsed === null ? "" : formatEnergyValue(convertEnergy(parsed, nextFromId, nextToId)));
    } else {
      const parsed = parseEnergy(toValue);
      setFromValue(parsed === null ? "" : formatEnergyValue(convertEnergy(parsed, nextToId, nextFromId)));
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
      getSavedEnergyConversions(),
      getRecentEnergyConversions(),
    ]);
    setSaved(savedItems);
    setRecent(recentItems);
  }

  async function handleSave() {
  const name = saveName.trim();
  if (!name) {
    setError(t("energy.enterName"));
    return;
  }

  if (parseEnergy(fromValue) === null || parseEnergy(toValue) === null) {
    setError(t("energy.enterValidValue"));
    return;
  }

  setBusy(true);
  setError("");
  try {
    const now = new Date().toISOString();
    const item: SavedEnergyConversion = {
      id: makeId(),
      name,
      color: saveColor,
      fromUnitId,
      toUnitId,
      fromValue,
      createdAt: now,
      updatedAt: now,
    };

    await saveEnergyConversion(item);
    await refreshLists();
    setSaveName("");
    setShowSaveForm(false);
    setMessage(t("energy.conversionSaved"));
  } catch (reason) {
    setError(reason instanceof Error ? reason.message : t("energy.errorSave"));
  } finally {
    setBusy(false);
  }
}

  function loadSaved(item: SavedEnergyConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(formatEnergyValue(convertEnergy(Number(item.fromValue), item.fromUnitId, item.toUnitId)));
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("energy.loadedSaved", { name: item.name }));
    setError("");
  }

  function loadRecent(item: RecentEnergyConversion) {
    setFromUnitId(item.fromUnitId);
    setToUnitId(item.toUnitId);
    setFromValue(item.fromValue);
    setToValue(item.toValue);
    setActiveSide("from");
    setHistoryEnabled(true);
    setMessage(t("energy.recentLoaded"));
    setError("");
  }

  async function renameSaved(item: SavedEnergyConversion) {
  const nextName = window.prompt(t("energy.renamePrompt"), item.name);
  if (nextName === null || !nextName.trim()) return;

  setBusy(true);
  try {
    await saveEnergyConversion({
      ...item,
      name: nextName.trim(),
      updatedAt: new Date().toISOString(),
    });
    await refreshLists();
    setMessage(t("energy.savedRenamed"));
    setError("");
  } catch (reason) {
    setError(reason instanceof Error ? reason.message : t("energy.errorRename"));
  } finally {
    setBusy(false);
  }
}

async function changeSavedColor(item: SavedEnergyConversion) {
  const currentIndex = SAVE_COLORS.indexOf(item.color);
  const nextColor = SAVE_COLORS[(currentIndex + 1) % SAVE_COLORS.length];

  setBusy(true);
  try {
    await saveEnergyConversion({
      ...item,
      color: nextColor,
      updatedAt: new Date().toISOString(),
    });
    await refreshLists();
  } catch (reason) {
    setError(reason instanceof Error ? reason.message : t("energy.errorUpdateColor"));
  } finally {
    setBusy(false);
  }
}

async function removeSaved(item: SavedEnergyConversion) {
  if (!window.confirm(t("energy.deleteConfirm", { name: item.name }))) return;

  setBusy(true);
  try {
    await deleteSavedEnergyConversion(item.id);
    await refreshLists();
    setMessage(t("energy.savedDeleted"));
    setError("");
  } catch (reason) {
    setError(reason instanceof Error ? reason.message : t("energy.errorDelete"));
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
    setError(t("energy.errorClipboard"));
  }
}

  const conversionExpression = `${fromValue || "0"} ${fromUnit?.symbol ?? ""} = ${toValue || "0"} ${toUnit?.symbol ?? ""}`;

  
return (
  <div className={`${styles.workspace} weight-converter-workspace energy-converter-workspace`} dir={direction}>
    <section className="weight-converter-panel" aria-label={t("energy.panelLabel")}>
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
            label={t("energy.from")}
            searchLabel={t("energy.searchFromUnits")}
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
            aria-label={t("energy.valueToConvertFrom")}
            placeholder={t("energy.enterValue")}
          />
        </div>

        <button
          type="button"
          className="weight-swap-button"
          onClick={swapUnits}
          aria-label={t("energy.swapUnits")}
          title={t("energy.swapUnits")}
        >
          ג‡„
        </button>

        <div className="weight-value-card">
          <UnitPicker
            label={t("energy.to")}
            searchLabel={t("energy.searchToUnits")}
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
            aria-label={t("energy.convertedValue")}
            placeholder={t("energy.enterValue")}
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
          + {t("energy.saveConversion")}
        </button>
        <button
          type="button"
          className="weight-secondary-button"
          onClick={() => void copyText(toValue, t("energy.resultCopied"))}
          disabled={!toValue}
        >
          {t("energy.copyResult")}
        </button>
        <button
          type="button"
          className="weight-secondary-button"
          onClick={() => void copyText(conversionExpression, t("energy.conversionCopied"))}
          disabled={!fromValue || !toValue}
        >
          {t("energy.copyConversion")}
        </button>
      </div>

      {showSaveForm && (
        <div className="weight-save-form">
          <label>
            {t("energy.conversionName")}
            <input
              type="text"
              value={saveName}
              onChange={(event) => setSaveName(event.target.value)}
              placeholder={t("energy.exampleName")}
              maxLength={60}
            />
          </label>
          <div className="weight-save-colors" aria-label={t("energy.chooseColor")}>
            {SAVE_COLORS.map((color) => (
              <button
                type="button"
                key={color}
                className={saveColor === color ? "is-selected" : ""}
                style={{ backgroundColor: color }}
                aria-label={t("energy.chooseColorValue", { color })}
                aria-pressed={saveColor === color}
                onClick={() => setSaveColor(color)}
              />
            ))}
          </div>
          <div className="weight-save-form-actions">
            <button
              type="button"
              className="weight-secondary-button"
              onClick={() => setShowSaveForm(false)}
            >
              {t("energy.cancel")}
            </button>
            <button
              type="button"
              className="weight-primary-button"
              onClick={() => void handleSave()}
              disabled={busy}
            >
              {busy ? t("energy.saving") : t("energy.save")}
            </button>
          </div>
        </div>
      )}
    </section>

    <div className="weight-library-layout">
    <section className="weight-library-panel" aria-label={t("energy.savedConversions")}>
      <div className="weight-section-heading">
        <div>
          <h2>{t("energy.savedConversions")}</h2>
          <p>{t("energy.savedShortcuts")}</p>
        </div>
        <span>{saved.length}</span>
      </div>

      {loading ? (
        <p className="weight-empty-state">{t("energy.loadingSaved")}</p>
      ) : saved.length === 0 ? (
        <p className="weight-empty-state">{t("energy.emptySaved")}</p>
      ) : (
        <div className="weight-saved-grid">
          {saved.map((item) => (
            <article className="weight-saved-card" key={item.id} style={{ borderTopColor: item.color }}>
              <button
                type="button"
                className="weight-saved-load"
                onClick={() => loadSaved(item)}
                title={t("energy.loadSaved", { name: item.name })}
              >
                <strong>{item.name}</strong>
                <span>{item.fromValue} {getEnergyUnit(item.fromUnitId)?.symbol} ג†’ {getEnergyUnit(item.toUnitId)?.symbol}</span>
              </button>
              <div className="weight-saved-tools">
                <button
                  type="button"
                  onClick={() => void renameSaved(item)}
                  disabled={busy}
                  aria-label={t("energy.renameSaved", { name: item.name })}
                >
                  {t("energy.rename")}
                </button>
                <button
                  type="button"
                  onClick={() => void changeSavedColor(item)}
                  disabled={busy}
                  aria-label={t("energy.changeSavedColor", { name: item.name })}
                >
                  {t("energy.color")}
                </button>
                <button
                  type="button"
                  onClick={() => void removeSaved(item)}
                  disabled={busy}
                  aria-label={t("energy.deleteSaved", { name: item.name })}
                >
                  {t("energy.delete")}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>

    <section className="weight-library-panel weight-recent-panel" aria-label={t("energy.recentConversions")}>
      <div className="weight-section-heading">
        <div>
          <h2>{t("energy.recentConversions")}</h2>
          <p>{t("energy.latestCalculations")}</p>
        </div>
        <span>{recent.length}</span>
      </div>

      {loading ? (
        <p className="weight-empty-state">{t("energy.loadingHistory")}</p>
      ) : recent.length === 0 ? (
        <p className="weight-empty-state">{t("energy.emptyRecent")}</p>
      ) : (
        <div className="weight-recent-list">
          {recent.slice(0, 10).map((item) => (
            <button
              type="button"
              className="weight-recent-item"
              key={item.id}
              onClick={() => loadRecent(item)}
            >
              <span>{item.fromValue} {getEnergyUnit(item.fromUnitId)?.symbol}</span>
              <span className="weight-recent-arrow">ג†’</span>
              <strong>{item.toValue} {getEnergyUnit(item.toUnitId)?.symbol}</strong>
              <time>{new Date(item.createdAt).toLocaleString()}</time>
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
          src="/images/explanatory-illustration/energy-converter-illustration.png"
          alt="Energy conversion showing one kilowatt-hour equivalent to 3.6 megajoules and 3,600,000 joules"
          loading="lazy"
        />
      </div>
<ToolExplanation content={toolContent} />
  </div>
);
}