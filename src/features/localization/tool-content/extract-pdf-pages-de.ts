import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "PDF-Seiten online extrahieren",
  intro: "Wählen Sie die benötigten Seiten aus einer PDF-Datei aus und erstellen Sie ein neues Dokument, das nur diese Seiten enthält. Exportieren Sie Ihre Auswahl als eine PDF-Datei oder als einzelne PDF-Dateien in einem ZIP-Archiv.",
  sections: [
    {
      heading: "Was macht das PDF-Seiten-Tool?",
      paragraphs: [
        "Mit diesem Tool können Sie bestimmte Seiten aus einem PDF-Dokument auswählen und daraus neue PDF-Dateien erstellen. Sie behalten nur die benötigten Seiten, ohne das Originaldokument zu verändern.",
        "Standardmäßig sind alle Seiten ausgewählt. Sie können die Auswahl für einzelne Seiten ändern oder Seitenzahlen und Seitenbereiche eingeben."
      ]
    },
    {
      heading: "Für wen ist dieses Tool geeignet?",
      paragraphs: [
        "Es ist hilfreich, wenn Sie nur einen Teil eines PDF-Dokuments und nicht die gesamte Datei benötigen."
      ],
      bullets: [
        "Studierende, die ausgewählte Seiten aus Lernmaterialien zusammenstellen möchten.",
        "Fachkräfte, die bestimmte Abschnitte aus Berichten oder Dokumenten vorbereiten.",
        "Alle, die ausgewählte PDF-Seiten trennen, teilen oder organisieren möchten."
      ]
    },
    {
      heading: "So extrahieren Sie PDF-Seiten",
      paragraphs: [
        "Fügen Sie eine PDF-Datei hinzu, wählen Sie die gewünschten Seiten aus und legen Sie fest, wie die Ergebnisse gespeichert werden sollen."
      ],
      bullets: [
        "Wählen Sie einzelne Seiten im Raster mit den Seitenzahlen aus oder ab.",
        "Verwenden Sie Select All oder Deselect All, um die Auswahl schnell zu ändern.",
        "Geben Sie Seitenzahlen oder Bereiche ein, zum Beispiel: 1, 3, 5-8, 12.",
        "Wählen Sie eine zusammengeführte PDF-Datei oder separate PDF-Dateien in einem ZIP-Archiv.",
        "Laden Sie die erstellte Datei oder das Archiv herunter."
      ]
    },
    {
      heading: "Unterstützte Dateien und Exportoptionen",
      paragraphs: [
        "Das Tool verarbeitet jeweils ein PDF-Dokument. Sie können einzelne Seiten oder aufsteigende Seitenbereiche innerhalb dieses Dokuments auswählen.",
        "Exportieren Sie alle ausgewählten Seiten in einer PDF-Datei oder erstellen Sie für jede ausgewählte Seite eine eigene PDF-Datei und laden Sie diese gemeinsam als ZIP-Archiv herunter. Die Seiten bleiben in ihrer ursprünglichen aufsteigenden Reihenfolge."
      ]
    },
    {
      heading: "Ihre Privatsphäre steht an erster Stelle",
      paragraphs: [
        "Die PDF-Datei wird direkt in Ihrem Browser gelesen und verarbeitet. Ihr Dokument wird für die Seitenauswahl nicht auf den FoxiFile-Server hochgeladen.",
        "Das Tool erstellt neue Ausgabedateien und verändert das Original-PDF nicht. Laden Sie die Ergebnisse herunter, um sie auf Ihrem Gerät zu speichern."
      ]
    }
  ],
  articleLink: {
    label: "Mehr über das Extrahieren von PDF-Seiten erfahren",
    href: "/articles/extract-pdf-pages-online/"
  }
};

export default content;