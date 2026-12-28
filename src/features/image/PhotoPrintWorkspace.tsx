"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import GlobalToolUploadArea from "@/components/tools/GlobalToolUploadArea";
import UploadedFileName from "@/components/UploadedFileName";
import RelatedToolsSection from "@/components/tools/RelatedToolsSection";
import ToolExplanation from "@/components/tools/ToolExplanation";
import { useToolFileState } from "@/components/tools/ToolPageShellClient";
import { getRelatedTools } from "@/config/tools";
import useLocalization from "@/features/localization/useLocalization";
import { getToolContent } from "@/features/localization/tool-content";
import {
  createPhotoPrintPdf,
  type PhotoFit,
  type PhotoOrientation,
  type PhotoPaper,
  type PhotoPrintSettings,
} from "./photoPrintEngine";
import styles from "./PhotoPrintWorkspace.module.css";

const DEFAULT_SETTINGS: PhotoPrintSettings = {
  paper: "a4",
  orientation: "portrait",
  photosPerPage: 4,
  marginMm: 8,
  spacingMm: 3,
  fit: "fit",
  backgroundColor: "#ffffff",
};

const copy = {
  en: {
    title: "Photo Print",
    intro: "Arrange your photos on printable pages and export them as a PDF.",
    add: "Add photos",
    paper: "Paper size",
    orientation: "Orientation",
    portrait: "Portrait",
    landscape: "Landscape",
    photos: "Photos per page",
    margin: "Margins (mm)",
    spacing: "Spacing (mm)",
    fit: "Image layout",
    background: "Page background",
    fitFull: "Fit — show the full photo",
    fill: "Fill — crop to the cell",
    preview: "Page preview",
    page: "Page",
    export: "Create PDF",
    printing: "Creating PDF…",
    remove: "Remove",
    up: "Move up",
    down: "Move down",
    empty: "Add photos to start arranging your print pages.",
    success: "Your PDF is ready.",
    error: "Could not create the PDF.",
    privacy: "Your photos are processed locally in your browser and are not uploaded.",
  },
  he: {
    title: "הדפסת תמונות",
    intro: "סדרו תמונות בעמודים מוכנים להדפסה וייצאו אותן לקובץ PDF.",
    add: "הוספת תמונות",
    paper: "גודל נייר",
    orientation: "כיוון הדף",
    portrait: "לאורך",
    landscape: "לרוחב",
    photos: "תמונות בעמוד",
    margin: "שוליים (מ״מ)",
    spacing: "רווח (מ״מ)",
    fit: "התאמת תמונה",
    background: "צבע רקע העמוד",
    fitFull: "Fit — הצגת התמונה המלאה",
    fill: "Fill — מילוי התא וחיתוך",
    preview: "תצוגה מקדימה",
    page: "עמוד",
    export: "יצירת PDF",
    printing: "יוצר PDF…",
    remove: "הסרה",
    up: "הזזה למעלה",
    down: "הזזה למטה",
    empty: "הוסיפו תמונות כדי להתחיל לסדר את עמודי ההדפסה.",
    success: "קובץ ה־PDF מוכן.",
    error: "לא ניתן ליצור את קובץ ה־PDF.",
    privacy: "התמונות מעובדות מקומית בדפדפן ואינן מועלות לשרת.",
  },
  es: {
    title: "Imprimir fotos", intro: "Organiza fotos en páginas e impórtalas como PDF.",
    add: "Añadir fotos", paper: "Tamaño de papel", orientation: "Orientación",
    portrait: "Vertical", landscape: "Horizontal", photos: "Fotos por página",
    margin: "Márgenes (mm)", spacing: "Espaciado (mm)", fit: "Ajuste de imagen",
    background: "Color de fondo de la página",
    fitFull: "Fit — mostrar foto completa", fill: "Fill — recortar al espacio",
    preview: "Vista previa", page: "Página", export: "Crear PDF",
    printing: "Creando PDF…", remove: "Eliminar", up: "Subir", down: "Bajar",
    empty: "Añade fotos para comenzar.", success: "El PDF está listo.",
    error: "No se pudo crear el PDF.", privacy: "Las fotos se procesan localmente en tu navegador.",
  },
  fr: {
    title: "Impression photo", intro: "Organisez vos photos sur des pages et exportez-les en PDF.",
    add: "Ajouter des photos", paper: "Format papier", orientation: "Orientation",
    portrait: "Portrait", landscape: "Paysage", photos: "Photos par page",
    margin: "Marges (mm)", spacing: "Espacement (mm)", fit: "Ajustement",
    background: "Couleur de fond de la page",
    fitFull: "Fit — photo entière", fill: "Fill — recadrer à la cellule",
    preview: "Aperçu", page: "Page", export: "Créer le PDF",
    printing: "Création du PDF…", remove: "Supprimer", up: "Monter", down: "Descendre",
    empty: "Ajoutez des photos pour commencer.", success: "Votre PDF est prêt.",
    error: "Impossible de créer le PDF.", privacy: "Les photos sont traitées localement dans votre navigateur.",
  },
  de: {
    title: "Fotos drucken", intro: "Ordne Fotos auf Druckseiten an und exportiere sie als PDF.",
    add: "Fotos hinzufügen", paper: "Papierformat", orientation: "Ausrichtung",
    portrait: "Hochformat", landscape: "Querformat", photos: "Fotos pro Seite",
    margin: "Ränder (mm)", spacing: "Abstand (mm)", fit: "Bildanpassung",
    background: "Seitenhintergrund",
    fitFull: "Fit — ganzes Foto anzeigen", fill: "Fill — Zelle ausfüllen und zuschneiden",
    preview: "Vorschau", page: "Seite", export: "PDF erstellen",
    printing: "PDF wird erstellt…", remove: "Entfernen", up: "Nach oben", down: "Nach unten",
    empty: "Füge Fotos hinzu, um zu beginnen.", success: "Dein PDF ist fertig.",
    error: "PDF konnte nicht erstellt werden.", privacy: "Fotos werden lokal im Browser verarbeitet.",
  },
  it: {
    title: "Stampa foto", intro: "Disponi le foto sulle pagine ed esportale in PDF.",
    add: "Aggiungi foto", paper: "Formato carta", orientation: "Orientamento",
    portrait: "Verticale", landscape: "Orizzontale", photos: "Foto per pagina",
    margin: "Margini (mm)", spacing: "Spaziatura (mm)", fit: "Adattamento",
    background: "Colore di sfondo della pagina",
    fitFull: "Fit — mostra tutta la foto", fill: "Fill — ritaglia nella cella",
    preview: "Anteprima", page: "Pagina", export: "Crea PDF",
    printing: "Creazione PDF…", remove: "Rimuovi", up: "Sposta su", down: "Sposta giù",
    empty: "Aggiungi foto per iniziare.", success: "Il PDF è pronto.",
    error: "Impossibile creare il PDF.", privacy: "Le foto vengono elaborate localmente nel browser.",
  },
  pt: {
    title: "Imprimir fotos", intro: "Organize fotos nas páginas e exporte como PDF.",
    add: "Adicionar fotos", paper: "Tamanho do papel", orientation: "Orientação",
    portrait: "Retrato", landscape: "Paisagem", photos: "Fotos por página",
    margin: "Margens (mm)", spacing: "Espaçamento (mm)", fit: "Ajuste da imagem",
    background: "Cor de fundo da página",
    fitFull: "Fit — mostrar foto completa", fill: "Fill — cortar para preencher",
    preview: "Pré-visualização", page: "Página", export: "Criar PDF",
    printing: "Criando PDF…", remove: "Remover", up: "Mover para cima", down: "Mover para baixo",
    empty: "Adicione fotos para começar.", success: "Seu PDF está pronto.",
    error: "Não foi possível criar o PDF.", privacy: "As fotos são processadas localmente no navegador.",
  },
  ru: {
    title: "Печать фотографий", intro: "Разместите фотографии на страницах и экспортируйте их в PDF.",
    add: "Добавить фото", paper: "Размер бумаги", orientation: "Ориентация",
    portrait: "Книжная", landscape: "Альбомная", photos: "Фото на странице",
    margin: "Поля (мм)", spacing: "Интервал (мм)", fit: "Размещение изображения",
    background: "Цвет фона страницы",
    fitFull: "Fit — показать фото целиком", fill: "Fill — обрезать по ячейке",
    preview: "Предпросмотр", page: "Страница", export: "Создать PDF",
    printing: "Создание PDF…", remove: "Удалить", up: "Вверх", down: "Вниз",
    empty: "Добавьте фотографии, чтобы начать.", success: "PDF готов.",
    error: "Не удалось создать PDF.", privacy: "Фотографии обрабатываются локально в браузере.",
  },
};

type LanguageKey = keyof typeof copy;
type PhotoItem = { id: string; file: File; url: string };

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function downloadPdf(bytes: Uint8Array) {
  const blob = new Blob([bytes.buffer as ArrayBuffer], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "photo-print.pdf";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function PhotoPrintWorkspace() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<PhotoItem[]>([]);
  const [settings, setSettings] = useState<PhotoPrintSettings>(DEFAULT_SETTINGS);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const { header, setHasFiles, setOpenFilePicker } = useToolFileState();
  const { language } = useLocalization();
  const lang = (copy[language as LanguageKey] ? language : "en") as LanguageKey;
  const text = copy[lang];
  const toolContent = getToolContent(language, "photo-print");
  const relatedTools = getRelatedTools("photo-print", "image", 12);

  useEffect(() => {
    setHasFiles(items.length > 0);
  }, [items.length, setHasFiles]);

  useEffect(() => {
    setOpenFilePicker(() => () => inputRef.current?.click());
    return () => setOpenFilePicker(null);
  }, [setOpenFilePicker]);

  useEffect(() => {
    return () => items.forEach((item) => URL.revokeObjectURL(item.url));
  }, [items]);

  const addFiles = (files: File[]) => {
    const images = files.filter((file) => file.type.startsWith("image/") ||
      /\.(heic|heif|jpg|jpeg|png|webp|bmp|gif|tif|tiff)$/i.test(file.name));

    if (!images.length) {
      setError("Please select image files.");
      return;
    }

    setError("");
    setMessage("");
    setItems((current) => [
      ...current,
      ...images.map((file) => ({
        id: makeId(),
        file,
        url: URL.createObjectURL(file),
      })),
    ]);
  };

  const update = <K extends keyof PhotoPrintSettings>(
    key: K,
    value: PhotoPrintSettings[K],
  ) => setSettings((current) => ({ ...current, [key]: value }));

  const removeItem = (id: string) => {
    setItems((current) => {
      const item = current.find((entry) => entry.id === id);
      if (item) URL.revokeObjectURL(item.url);
      return current.filter((entry) => entry.id !== id);
    });
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    setItems((current) => {
      const next = [...current];
      const target = index + direction;
      if (target < 0 || target >= next.length) return current;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const pageCount = Math.ceil(items.length / settings.photosPerPage);
  const pages = useMemo(() => {
    const result: PhotoItem[][] = [];
    for (let i = 0; i < items.length; i += settings.photosPerPage) {
      result.push(items.slice(i, i + settings.photosPerPage));
    }
    return result;
  }, [items, settings.photosPerPage]);

  const createPdf = async () => {
    if (!items.length || busy) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const bytes = await createPhotoPrintPdf(
        items.map((item) => item.file),
        settings,
      );
      downloadPdf(bytes);
      setMessage(text.success);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : text.error);
    } finally {
      setBusy(false);
    }
  };

  const gridColumns = settings.orientation === "portrait"
    ? ({ 1: 1, 2: 1, 4: 2, 6: 2, 9: 3, 12: 3, 16: 4 } as const)[settings.photosPerPage]
    : ({ 1: 1, 2: 2, 4: 2, 6: 3, 9: 3, 12: 4, 16: 4 } as const)[settings.photosPerPage];

  return (
    <main className={styles.page}>
      {items.length === 0 && <div className="tool-page-header">{header}</div>}

      <GlobalToolUploadArea
        inputRef={inputRef}
        multiple
        accept="image/*,.heic,.heif"
        emptyState={items.length === 0}
        instructionText={items.length === 0 ? text.intro : undefined}
        triggerLabel={text.add}
        wrapperClassName={items.length === 0 ? "ff-global-upload-frame" : styles.hiddenUpload}
        onChange={(event) => {
          const files = Array.from(event.currentTarget.files ?? []);
          event.currentTarget.value = "";
          addFiles(files);
        }}
        onFilesDrop={(files) => addFiles(Array.from(files))}
        showTrigger={items.length === 0}
        showHelper={items.length === 0}
      />

      {items.length > 0 && (
      <div className={styles.layout}>
        <section className={styles.settings}>
          <h2>{text.title}</h2>
          <p>{text.intro}</p>

          <label>{text.paper}
            <select value={settings.paper} onChange={(e) => update("paper", e.target.value as PhotoPaper)}>
              <option value="a4">A4</option>
              <option value="a5">A5</option>
              <option value="letter">Letter</option>
            </select>
          </label>

          <label>{text.orientation}
            <select value={settings.orientation} onChange={(e) => update("orientation", e.target.value as PhotoOrientation)}>
              <option value="portrait">{text.portrait}</option>
              <option value="landscape">{text.landscape}</option>
            </select>
          </label>

          <label>{text.photos}
            <select
              value={settings.photosPerPage}
              onChange={(e) => update("photosPerPage", Number(e.target.value) as PhotoPrintSettings["photosPerPage"])}
            >
              {[1, 2, 4, 6, 9, 12, 16].map((count) => <option key={count} value={count}>{count}</option>)}
            </select>
          </label>

          <label>{text.margin}
            <input type="number" min="0" max="30" step="1" value={settings.marginMm}
              onChange={(e) => update("marginMm", Math.max(0, Math.min(30, Number(e.target.value) || 0)))} />
          </label>

          <label>{text.spacing}
            <input type="number" min="0" max="20" step="1" value={settings.spacingMm}
              onChange={(e) => update("spacingMm", Math.max(0, Math.min(20, Number(e.target.value) || 0)))} />
          </label>

          <label>{text.fit}
            <select value={settings.fit} onChange={(e) => update("fit", e.target.value as PhotoFit)}>
              <option value="fit">{text.fitFull}</option>
              <option value="fill">{text.fill}</option>
            </select>
          </label>

          <label>{text.background}
            <input
              type="color"
              value={settings.backgroundColor}
              onChange={(e) => update("backgroundColor", e.target.value)}
            />
          </label>

          <button type="button" className={styles.exportButton} disabled={!items.length || busy} onClick={createPdf}>
            {busy ? text.printing : text.export}
          </button>

          {message && <p className={styles.success}>{message}</p>}
          {error && <p className={styles.error}>{error}</p>}
          <p className={styles.privacy}>{text.privacy}</p>
        </section>

        <section className={styles.preview}>
          <h2>{text.preview} · {pageCount}</h2>
          {pages.length === 0 ? (
            <p>{text.empty}</p>
          ) : pages.map((pageItems, pageIndex) => (
            <div className={styles.pagePreview} key={pageIndex}>
              <div className={styles.pageHeading}>{text.page} {pageIndex + 1}</div>
              <div
                className={`${styles.paper} ${settings.orientation === "landscape" ? styles.landscape : ""}`}
                style={{
                  gridTemplateColumns: `repeat(${gridColumns}, minmax(0, 1fr))`,
                  gap: `${settings.spacingMm * 0.7}px`,
                  padding: `${settings.marginMm * 0.7}px`,
                  backgroundColor: settings.backgroundColor,
                }}
              >
                {pageItems.map((item) => (
                  <div className={styles.photoCell} key={item.id} style={{ backgroundColor: settings.backgroundColor }}>
                    <img src={item.url} alt={item.file.name}
                      style={{ objectFit: settings.fit === "fit" ? "contain" : "cover" }} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
      )}

      {items.length > 0 && (
        <section className={styles.photoList}>
          <h2>{items.length} photos</h2>
          {items.map((item, index) => (
            <div className={styles.photoRow} key={item.id}>
              <img src={item.url} alt="" />
              <div className={styles.photoName}><UploadedFileName value={item.file.name} /></div>
              <button type="button" onClick={() => moveItem(index, -1)} disabled={index === 0} aria-label={text.up}>↑</button>
              <button type="button" onClick={() => moveItem(index, 1)} disabled={index === items.length - 1} aria-label={text.down}>↓</button>
              <button type="button" onClick={() => removeItem(item.id)}>{text.remove}</button>
            </div>
          ))}
        </section>
      )}

      <div className="tool-explanatory-illustration">
        <img
          src="/images/explanatory-illustration/photo-print-illustration.png"
          alt="Photo Print: arrange photos on printable pages and export them as a PDF"
          loading="lazy"
          decoding="async"
        />
      </div>      <ToolExplanation content={toolContent} />
      <RelatedToolsSection items={relatedTools} />
    </main>
  );
}