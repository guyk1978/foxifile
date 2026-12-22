import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "PDF-Dokumente vergleichen",
  intro: "Vergleichen Sie zwei Versionen einer PDF-Datei, um hinzugefügten, entfernten oder unveränderten Text zu erkennen. FoxiFile vergleicht den extrahierten Text Seite für Seite und zeigt die Unterschiede in einem übersichtlichen Bericht.",
  sections: [
    {
      heading: "Was macht das PDF-Vergleichstool?",
      paragraphs: [
        "Das Tool liest den Text aus einer ursprünglichen und einer aktualisierten PDF-Datei und vergleicht anschließend die entsprechenden Seiten und Zeilen. Die Ergebnisse zeigen hinzugefügte und entfernte Zeilen sowie Seiten mit Änderungen."
      ]
    },
    {
      heading: "Für wen ist das Tool geeignet?",
      paragraphs: [
        "Es eignet sich zum Prüfen überarbeiteter Verträge, Berichte, Handbücher, Angebote und anderer textbasierter PDF-Dokumente. So lassen sich Änderungen zwischen einer älteren und einer neueren Version erkennen."
      ]
    },
    {
      heading: "So vergleichen Sie zwei PDFs",
      bullets: [
        "Laden Sie die ursprüngliche PDF-Datei im ersten Dateibereich hoch.",
        "Laden Sie die aktualisierte PDF-Datei im zweiten Dateibereich hoch.",
        "Starten Sie den PDF-Vergleich und warten Sie, bis der Text extrahiert und verglichen wurde.",
        "Prüfen Sie die Zusammenfassung und die seitenweise Liste der hinzugefügten und entfernten Zeilen."
      ]
    },
    {
      heading: "Unterstützte Dateien und Einschränkungen",
      bullets: [
        "Beide Dateien müssen PDF-Dokumente sein.",
        "Jede Datei darf bis zu 100 MB groß sein und höchstens 250 Seiten enthalten.",
        "Der Vergleich basiert auf extrahiertem Text. Seiten werden anhand ihrer Seitennummern zugeordnet.",
        "Gescannte Seiten ohne extrahierbare Textebene können als nicht verfügbar angezeigt werden. Das Tool führt keine OCR-Texterkennung durch.",
        "Verglichen werden Textinhalte, nicht das visuelle Layout, Bilder, Schriftarten oder Formatierungen."
      ]
    },
    {
      heading: "Ihre Dateien bleiben auf Ihrem Gerät",
      paragraphs: [
        "Textextraktion und Vergleich erfolgen lokal in Ihrem Browser. Ihre Dokumente werden nicht auf einen Server hochgeladen. Das Tool zeigt einen Vergleichsbericht an und erstellt keine zusammengeführte oder bearbeitete PDF-Datei."
      ]
    }
  ]
};

export default content;