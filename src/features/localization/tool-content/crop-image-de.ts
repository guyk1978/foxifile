import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Bilder online zuschneiden",
  intro: "Schneide Bilder direkt im Browser auf den gewünschten Bereich zu. Passe den Zuschnitt an, wähle ein Seitenverhältnis, drehe oder spiegele das Bild, lege die Ausgabemaße fest und lade einzelne Ergebnisse oder ein ZIP-Archiv herunter.",
  sections: [
    {
      heading: "Bilder zuschneiden",
      bullets: [
        "Lade ein oder mehrere Bilder hoch, einschließlich HEIC- und HEIF-Dateien.",
        "Wähle ein Bild aus und ziehe den Zuschneidebereich auf den gewünschten Ausschnitt.",
        "Wähle ein voreingestelltes, freies oder benutzerdefiniertes Seitenverhältnis.",
        "Drehe, spiegele oder vergrößere das Bild und passe anschließend die Ausgabebreite und -höhe an.",
        "Schneide ein Bild oder den gesamten Stapel zu und lade die Ergebnisse einzeln oder als ZIP-Datei herunter."
      ]
    },
    {
      heading: "Zuschnitt- und Exporteinstellungen",
      paragraphs: [
        "Wähle PNG, JPEG oder WebP als Ausgabeformat. Die Qualität von JPEG und WebP lässt sich einstellen; für JPEG-Exporte kannst du außerdem eine Hintergrundfarbe wählen. PNG wird ohne Qualitätseinstellung exportiert.",
        "Der Editor unterstützt quadratische, Hochformat-, Querformat-, klassische und Story-Seitenverhältnisse sowie benutzerdefinierte Werte. Du kannst das Bild außerdem drehen, horizontal oder vertikal spiegeln und den Zoom anpassen."
      ]
    },
    {
      heading: "Ausgabemaße und Datenschutz",
      paragraphs: [
        "Lege Breite und Höhe innerhalb der unterstützten Grenzen fest: maximal 32.767 Pixel pro Seite und insgesamt 100 Millionen Pixel. Auch Quellbilder sind auf 100 Millionen Pixel begrenzt.",
        "Bilder werden lokal in deinem Browser verarbeitet und nicht hochgeladen."
      ]
    }
  ]
};

export default content;