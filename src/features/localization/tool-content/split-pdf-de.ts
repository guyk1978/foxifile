import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "PDF-Dateien aufteilen",
  intro: "Teilen Sie ein PDF-Dokument direkt in Ihrem Browser in mehrere kleinere PDF-Dateien auf. Wählen Sie einzelne Seiten oder Seitenbereiche aus und laden Sie alle erstellten Dateien gemeinsam in einem ZIP-Archiv herunter.",
  sections: [
    {
      heading: "Was macht das PDF-Aufteilen-Tool?",
      paragraphs: [
        "Das Tool teilt ein PDF-Dokument anhand der von Ihnen angegebenen Seitengruppen in separate Dateien auf. Jede durch ein Komma getrennte Gruppe erstellt eine eigene PDF-Datei mit den ausgewählten Seiten."
      ]
    },
    {
      heading: "Für wen ist dieses Tool geeignet?",
      paragraphs: [
        "Es eignet sich, wenn Sie Kapitel, Formulare, Rechnungen, bestimmte Abschnitte oder einzelne Seiten aus einem umfangreichen PDF-Dokument trennen möchten, ohne jede Datei manuell erstellen zu müssen."
      ]
    },
    {
      heading: "Wie teilt man eine PDF-Datei auf?",
      bullets: [
        "Wählen Sie eine PDF-Datei aus oder ziehen Sie sie in den Upload-Bereich.",
        "Geben Sie die gewünschten Seitenzahlen oder Seitenbereiche ein und trennen Sie die Gruppen durch Kommas.",
        "Sie können eine einzelne Seite wie 5 oder einen Bereich wie 2-6 angeben.",
        "Kombinieren Sie mehrere Gruppen, zum Beispiel: 1-3, 5, 8-10.",
        "Starten Sie den Vorgang und laden Sie das ZIP-Archiv herunter."
      ]
    },
    {
      heading: "Seitenbereiche und Ausgabedateien",
      paragraphs: [
        "Jede durch ein Komma getrennte Gruppe wird zu einer eigenen PDF-Datei. Die Eingabe 1-3, 5, 8-10 erstellt beispielsweise drei Dateien: eine mit den Seiten 1 bis 3, eine mit Seite 5 und eine mit den Seiten 8 bis 10.",
        "Das Tool prüft, ob die Bereiche gültig sind und die Seitenzahl des Dokuments nicht überschreiten. Die erstellten PDFs werden in einem ZIP-Archiv zusammengefasst, dessen Name auf dem ursprünglichen Dateinamen basiert und mit -split.zip endet."
      ]
    },
    {
      heading: "Ihre Dateien und Datenschutz",
      paragraphs: [
        "Ihre PDF-Datei wird lokal in Ihrem Browser verarbeitet und nicht auf einen Server hochgeladen. Die Aufteilung erfolgt auf Ihrem Gerät und das erstellte ZIP-Archiv kann direkt gespeichert werden."
      ]
    }
  ]
};

export default content;