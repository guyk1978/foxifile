import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "PDF-Dateien direkt im Browser kommentieren",
  intro: "Fügen Sie PDF-Dokumenten direkt im Browser Markierungen, Textnotizen und Zeichnungen hinzu. Prüfen Sie Ihre Änderungen und laden Sie eine kommentierte Kopie herunter, ohne die Datei hochzuladen.",
  sections: [
    {
      heading: "Was macht Annotate PDF?",
      paragraphs: [
        "Mit Annotate PDF können Sie PDF-Seiten mit Hervorhebungen, Textnotizen, Freihandzeichnungen, Linien, Pfeilen und Rechtecken versehen.",
        "Sie können zwischen Seiten wechseln, Farben und Linienstärken auswählen, letzte Aktionen rückgängig machen und ausgewählte Anmerkungen löschen."
      ]
    },
    {
      heading: "Für wen ist dieses Tool geeignet?",
      paragraphs: [
        "Das Tool eignet sich, wenn Sie ein Dokument prüfen, wichtige Informationen hervorheben oder vor dem Teilen visuelle Kommentare hinzufügen möchten.",
        "Sie können es für persönliche Dokumente, Lernmaterialien, Arbeitsdateien und andere PDFs verwenden, zu denen Sie visuelles Feedback geben möchten."
      ],
      bullets: [
        "Studierende, die wichtige Textstellen in Lernmaterialien hervorheben.",
        "Berufstätige, die Dokumente prüfen und wichtige Stellen markieren.",
        "Alle, die einem PDF Notizen oder einfache Zeichnungen hinzufügen möchten."
      ]
    },
    {
      heading: "So kommentieren Sie ein PDF",
      paragraphs: [
        "Laden Sie ein PDF hoch, wählen Sie ein Anmerkungswerkzeug und fügen Sie Markierungen auf der Seite hinzu. Wechseln Sie bei Bedarf die Seite und laden Sie anschließend das kommentierte Dokument herunter."
      ],
      bullets: [
        "Wählen Sie eine PDF-Datei aus oder ziehen Sie sie in das Tool.",
        "Wählen Sie Hervorhebung, Textnotiz, Freihandzeichnung, Linie, Pfeil oder Rechteck.",
        "Wählen Sie Farbe und Stärke und fügen Sie die Anmerkung hinzu.",
        "Machen Sie letzte Aktionen rückgängig oder löschen Sie eine ausgewählte Anmerkung.",
        "Laden Sie das fertige PDF herunter."
      ]
    },
    {
      heading: "Anmerkungswerkzeuge und Bearbeitungsoptionen",
      paragraphs: [
        "Wählen Sie eine der voreingestellten Farben oder verwenden Sie die benutzerdefinierte Farbauswahl. Für Zeichen- und Formwerkzeuge stehen vier Linienstärken zur Verfügung.",
        "Beim Export werden die Anmerkungen als Bildebene in das PDF eingebettet. Sie bleiben im Dokument sichtbar, sind jedoch keine separaten, in anderen PDF-Anwendungen bearbeitbaren PDF-Anmerkungsobjekte."
      ],
      bullets: [
        "Bereiche hervorheben und Textnotizen hinzufügen.",
        "Freihand zeichnen oder Linien, Pfeile und Rechtecke hinzufügen.",
        "Aus sechs voreingestellten Farben wählen oder eine eigene Farbe festlegen.",
        "Vier Linienstärken verwenden, letzte Aktionen rückgängig machen und ausgewählte Markierungen löschen."
      ]
    },
    {
      heading: "Ihre Privatsphäre steht an erster Stelle",
      paragraphs: [
        "Ihr PDF wird lokal im Browser gelesen und verarbeitet. Das ausgewählte Dokument wird verwendet, um die Seiten anzuzeigen und das kommentierte PDF zum Download zu erstellen; es wird nicht auf unseren Server hochgeladen.",
        "Anmerkungen bleiben während der Arbeit in der aktuellen Browsersitzung. Laden Sie das fertige PDF herunter, um eine Kopie Ihrer Änderungen zu behalten."
      ]
    }
  ],
  articleLink: {
    label: "Mehr darüber erfahren, wie Sie PDF-Dateien kommentieren",
    href: "/articles/how-to-annotate-pdf/"
  }
};

export default content;