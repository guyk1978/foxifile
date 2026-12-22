import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "PDF-Dateien zusammenführen",
  intro: "Führen Sie mehrere PDF-Dokumente direkt in Ihrem Browser zu einer Datei zusammen. Fügen Sie Ihre Dateien hinzu, bringen Sie sie in die gewünschte Reihenfolge und erstellen Sie ein gemeinsames PDF, ohne Ihre Dokumente auf einen Server hochzuladen.",
  sections: [
    {
      heading: "Was macht das PDF-Zusammenfügen-Tool?",
      paragraphs: [
        "Das Tool kombiniert zwei oder mehr PDF-Dateien zu einem Dokument. Alle Seiten jeder ausgewählten Datei werden in das fertige PDF übernommen und behalten ihre ursprüngliche Reihenfolge innerhalb des jeweiligen Dokuments."
      ]
    },
    {
      heading: "Für wen ist dieses Tool geeignet?",
      paragraphs: [
        "Es eignet sich, um zusammengehörige Dokumente wie Berichte, Formulare, Rechnungen, Verträge oder Scans in einer einzigen PDF-Datei zusammenzufassen."
      ]
    },
    {
      heading: "Wie führt man PDF-Dateien zusammen?",
      bullets: [
        "Wählen Sie mindestens zwei PDF-Dateien aus oder ziehen Sie sie in den Upload-Bereich.",
        "Überprüfen Sie die Liste der ausgewählten Dateien.",
        "Ändern Sie die Reihenfolge mit den Pfeiltasten nach oben und unten.",
        "Entfernen Sie Dateien, die nicht enthalten sein sollen.",
        "Starten Sie das Zusammenfügen und speichern Sie das fertige PDF."
      ]
    },
    {
      heading: "Dateireihenfolge und Ergebnis",
      paragraphs: [
        "Die Dateien werden in der angezeigten Reihenfolge zusammengeführt. Auf alle Seiten der ersten Datei folgen die Seiten der zweiten Datei und so weiter. Sie können die Reihenfolge vor dem Start ändern.",
        "Das fertige Dokument wird als foxifile-merged.pdf heruntergeladen."
      ]
    },
    {
      heading: "Ihre Dateien und Datenschutz",
      paragraphs: [
        "Ihre PDF-Dateien werden lokal in Ihrem Browser verarbeitet und nicht auf einen Server hochgeladen. Das Zusammenfügen findet auf Ihrem Gerät statt, und Sie können das fertige Dokument direkt speichern."
      ]
    }
  ]
};

export default content;