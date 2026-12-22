import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Bilder online weichzeichnen und schwärzen",
  intro: "Weichzeichnen, verpixeln oder ausgewählte Bildbereiche mit einem schwarzen Rechteck abdecken. Bearbeiten Sie Bilder im Browser und laden Sie die Ergebnisse als PNG oder ZIP herunter.",
  sections: [
    { heading: "Bereich auswählen", paragraphs: ["Laden Sie ein Bild hoch und ziehen Sie über die Bereiche, die Sie ändern möchten. Sie können mehrere Bereiche erstellen und einzeln verwalten."] },
    { heading: "Effekt auswählen", bullets: ["Weichzeichnen: Details unscharf machen.", "Verpixeln: Details in ein Mosaik umwandeln.", "Schwärzen: Den Bereich mit einem schwarzen Rechteck abdecken."] },
    { heading: "Bereiche anpassen", paragraphs: ["Ändern Sie Unschärfe oder Pixelgröße, wählen Sie vorhandene Bereiche aus, machen Sie die letzte Aktion rückgängig oder entfernen Sie alle Bereiche."] },
    { heading: "Bilder herunterladen", paragraphs: ["Exportieren Sie ein bearbeitetes Bild als PNG. Mehrere Bilder können gemeinsam als ZIP heruntergeladen werden."] },
    { heading: "Datenschutz und vertrauliche Informationen", paragraphs: ["Weichzeichnen und Verpixeln verbergen identifizierende Details möglicherweise nicht vollständig und gelten nicht als sichere Schwärzung. Verwenden Sie für vertrauliche Informationen den vollständig schwarzen Effekt und prüfen Sie das exportierte Bild vor dem Teilen. Bilder werden lokal im Browser verarbeitet und nicht hochgeladen."] },
    { heading: "Formate und Grenzen", paragraphs: ["Unterstützt JPEG, PNG, WebP, BMP, HEIC und HEIF. Jede Datei darf bis zu 40 MB groß sein; die Bildgröße ist auf 100 Megapixel begrenzt."] }
  ]
};

export default content;