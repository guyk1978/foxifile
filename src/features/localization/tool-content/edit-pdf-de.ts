import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "PDF bearbeiten",
  intro: "Fügen Sie PDF-Seiten direkt im Browser Text, Bilder und Unterschriften hinzu. Positionieren und gestalten Sie die hinzugefügten Inhalte und laden Sie anschließend eine bearbeitete Kopie Ihres Dokuments herunter.",
  sections: [
    {
      heading: "Was macht dieses Tool?",
      paragraphs: [
        "Mit PDF bearbeiten können Sie neuen Text und Bilder über vorhandenen PDF-Seiten platzieren. Das eignet sich zum Hinzufügen von Notizen, Beschriftungen, Kontaktdaten und Bildunterschriften. Bereits im Originaldokument vorhandener Text wird nicht direkt umgeschrieben."
      ]
    },
    {
      heading: "Für wen ist das Tool gedacht?",
      paragraphs: [
        "Verwenden Sie das Tool, wenn Sie Informationen zu einem PDF hinzufügen, ein Unterschriftsbild platzieren oder ein Dokument ohne zusätzliche Desktop-Software um Text und Grafiken ergänzen möchten."
      ]
    },
    {
      heading: "Wie wird das Tool verwendet?",
      bullets: [
        "Laden Sie eine PDF-Datei hoch oder ziehen Sie sie in den Arbeitsbereich.",
        "Wechseln Sie mit den Navigationssteuerungen zwischen den Seiten.",
        "Geben Sie Text ein und fügen Sie ihn der aktuellen Seite hinzu oder laden Sie ein PNG- oder JPEG-Bild hoch.",
        "Wählen Sie ein hinzugefügtes Element aus und ziehen Sie es an die gewünschte Stelle. Mit den Griffen können Sie es skalieren oder drehen.",
        "Passen Sie die verfügbaren Text- oder Bildeinstellungen an und entfernen Sie hinzugefügte Elemente bei Bedarf.",
        "Laden Sie die bearbeitete PDF-Datei anschließend herunter."
      ]
    },
    {
      heading: "Text- und Bildoptionen",
      paragraphs: [
        "Für Text stehen Schriftgröße, Farbe, normale oder fette Schrift, Ausrichtung, Deckkraft sowie die Schreibrichtung von links nach rechts oder rechts nach links zur Verfügung. Bilder lassen sich verschieben, skalieren, drehen und in ihrer Deckkraft anpassen. Bilder müssen im PNG- oder JPEG-Format vorliegen und dürfen jeweils höchstens 15 MB groß sein."
      ]
    },
    {
      heading: "PDF exportieren",
      paragraphs: [
        "Die exportierte Datei enthält die ursprünglichen Dokumentseiten sowie den Text und die Bilder, die Sie den jeweiligen Seiten hinzugefügt haben. Neuer Text wird als Bildinhalt in das PDF eingebettet. Der Download verwendet den ursprünglichen Dateinamen mit dem Zusatz -edited.pdf."
      ]
    },
    {
      heading: "Ihre Dateien und Datenschutz",
      paragraphs: [
        "Ihr PDF und die hinzugefügten Bilder werden lokal in Ihrem Browser verarbeitet und nicht auf FoxiFile-Server hochgeladen."
      ]
    }
  ]
};

export default content;