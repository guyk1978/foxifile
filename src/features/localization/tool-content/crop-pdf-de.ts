import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "PDF-Seiten online zuschneiden",
  intro: "Schneiden Sie PDF-Seiten zu, indem Sie die Seitenränder anpassen oder einen eigenen Bereich auswählen. Wenden Sie denselben Zuschnitt auf alle Seiten an oder wählen Sie einen bestimmten Seitenbereich und laden Sie ein neues PDF herunter.",
  sections: [
    {
      heading: "Was macht das PDF-Zuschneidewerkzeug?",
      paragraphs: [
        "Mit diesem Werkzeug können Sie den sichtbaren Seitenbereich eines PDFs ändern. Sie können überflüssige Ränder entfernen oder einen eigenen rechteckigen Bereich festlegen, um zu bestimmen, welcher Teil jeder Seite angezeigt wird.",
        "Beim Zuschneiden werden die Anzeigebegrenzungen der Seite geändert. Es wird nicht garantiert, dass Inhalte außerhalb des sichtbaren Bereichs dauerhaft aus der PDF-Datei gelöscht werden."
      ]
    },
    {
      heading: "Für wen ist dieses Werkzeug geeignet?",
      paragraphs: [
        "Das Werkzeug ist hilfreich, wenn PDF-Seiten zu breite Ränder haben, Inhalte enger eingerahmt werden sollen oder ein einheitlicheres Seitenlayout benötigt wird."
      ],
      bullets: [
        "Studierende, die Notizen, Handouts und Lernmaterialien vorbereiten.",
        "Berufstätige, die das Seitenlayout von Berichten und Dokumenten anpassen.",
        "Alle, die sichtbare Ränder verkleinern oder einen bestimmten Bereich von PDF-Seiten hervorheben möchten."
      ]
    },
    {
      heading: "So schneiden Sie ein PDF zu",
      paragraphs: [
        "Laden Sie ein PDF hoch, um das Dokument zu öffnen und eine Vorschau der ersten Seite anzuzeigen. Wählen Sie eine Zuschneidemethode, legen Sie die betroffenen Seiten fest und laden Sie das zugeschnittene PDF herunter."
      ],
      bullets: [
        "Wählen Sie Ränder zuschneiden, um separate Werte für den oberen, unteren, linken und rechten Rand in Millimetern einzugeben.",
        "Wählen Sie Freier Zuschnitt, um einen rechteckigen Bereich auf der Seite zu markieren. Ziehen Sie innerhalb des Bereichs, um ihn zu verschieben, oder verwenden Sie den Eckgriff, um seine Größe zu ändern. Sie können die Auswahl zurücksetzen und einen neuen Bereich markieren.",
        "Wenden Sie den Zuschnitt auf alle Seiten an oder deaktivieren Sie Alle Seiten und geben Sie einen Seitenbereich ein, zum Beispiel: 1-3, 5, 8-10.",
        "Verwenden Sie die Vorschau der ersten Seite als visuelle Orientierung beim Anpassen der Einstellungen. Die Vorschau zeigt kein separates Ergebnis für jede ausgewählte Seite.",
        "Wählen Sie Zugeschnittenes PDF herunterladen, um die neue Datei zu erstellen und zu speichern. Der Name der heruntergeladenen Datei endet mit -cropped.pdf."
      ]
    },
    {
      heading: "Zuschneideoptionen und unterstützte Dateien",
      paragraphs: [
        "Das Werkzeug verarbeitet jeweils eine PDF-Datei. Beim Zuschneiden über Ränder werden für jede Seite Werte in Millimetern verwendet. Beim freien Zuschnitt können Sie in der Vorschau einen rechteckigen Bereich zeichnen, verschieben und in der Größe ändern.",
        "Wenn mehrere Seiten ausgewählt sind, werden dieselben Randwerte oder derselbe relative freie Auswahlbereich auf alle ausgewählten Seiten angewendet. Für einzelne Seiten können keine unterschiedlichen freien Zuschnittbereiche festgelegt werden.",
        "Das Werkzeug aktualisiert die Crop Box der PDF-Seiten, anstatt sie in Bilder umzuwandeln. Inhalte außerhalb des zugeschnittenen Bereichs können in der zugrunde liegenden PDF-Datei erhalten bleiben und in manchen PDF-Viewern oder Bearbeitungsprogrammen weiterhin zugänglich sein. Verwenden Sie den visuellen Zuschnitt nicht als sichere Methode, um vertrauliche Informationen zu entfernen."
      ]
    },
    {
      heading: "Ihre Privatsphäre steht an erster Stelle",
      paragraphs: [
        "Ihr PDF wird lokal in Ihrem Browser gelesen und verarbeitet. Das Dokument wird zum Zuschneiden nicht auf den FoxiFile-Server hochgeladen.",
        "Die Originaldatei bleibt unverändert. Das Werkzeug erstellt eine separate zugeschnittene PDF-Datei, die Sie herunterladen und auf Ihrem Gerät speichern können."
      ]
    }
  ]
};

export default content;