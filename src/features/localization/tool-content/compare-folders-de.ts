import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Ordner vergleichen",
  intro: "Vergleichen Sie zwei Ordner und finden Sie hinzugefügte, fehlende, geänderte oder identische Dateien. FoxiFile vergleicht Dateiinhalte direkt im Browser mit SHA-256 und ermöglicht den Download eines CSV-Berichts.",
  sections: [
    {
      heading: "Was macht der Ordnervergleich?",
      paragraphs: [
        "Das Tool vergleicht die relativen Pfade und Inhalte der Dateien in zwei ausgewählten Ordnern, einschließlich verschachtelter Unterordner. Mithilfe von SHA-256-Hashes wird festgestellt, ob Dateien mit demselben Pfad identische Inhalte haben."
      ]
    },
    {
      heading: "Vergleichsergebnisse verstehen",
      bullets: [
        "Hinzugefügt: Die Datei ist nur im zweiten Ordner vorhanden.",
        "Fehlt: Die Datei ist nur im ersten Ordner vorhanden.",
        "Geändert: Die Datei ist in beiden Ordnern vorhanden, aber ihr Inhalt unterscheidet sich.",
        "Identisch: Die Datei ist in beiden Ordnern vorhanden und ihr Inhalt stimmt überein."
      ]
    },
    {
      heading: "So vergleichen Sie zwei Ordner",
      bullets: [
        "Wählen Sie den ersten Ordner aus.",
        "Wählen Sie den zweiten Ordner aus.",
        "Starten Sie den Vergleich und warten Sie, bis die Hash-Berechnung abgeschlossen ist.",
        "Filtern Sie die Ergebnisse nach Status, um bestimmte Unterschiede zu prüfen.",
        "Laden Sie den Vergleichsbericht als CSV-Datei herunter."
      ]
    },
    {
      heading: "Private Verarbeitung im Browser",
      paragraphs: [
        "Die Ordnerinhalte werden lokal in Ihrem Browser gelesen und verglichen. Ihre Dateien werden nicht zu FoxiFile hochgeladen. Die SHA-256-Hashes werden im Browser berechnet, um die Dateiinhalte zu vergleichen."
      ]
    }
  ]
};

export default content;
