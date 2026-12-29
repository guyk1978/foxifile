import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "QR-Code-Massen-Generator",
  intro: "Erstellen Sie mehrere QR-Codes aus einer Liste mit Texten, Links oder Tabellendaten. Importieren Sie CSV- oder Excel-Dateien, wählen Sie die gewünschten Spalten, passen Sie das Erscheinungsbild an und laden Sie die Codes einzeln oder als ZIP-Datei herunter.",
  sections: [
    {
      heading: "Was ist ein QR-Code-Massen-Generator?",
      paragraphs: [
        "Ein Massen-Generator erstellt viele einzelne QR-Codes aus einer Sammlung von Werten in einem Arbeitsgang. Statt jeden Eintrag einzeln einzugeben, können Sie eine Liste einfügen oder eine Tabelle importieren.",
        "Jede nicht leere Zeile kann einen eigenen QR-Code erzeugen. Doppelte Werte bleiben als separate Einträge erhalten."
      ]
    },
    {
      heading: "Daten hinzufügen",
      paragraphs: [
        "Fügen Sie eine Liste mit einem Wert pro Zeile ein oder importieren Sie eine CSV- oder Excel-Datei. Wenn eine Tabelle mehrere Spalten enthält, wählen Sie die Spalte mit den zu codierenden Inhalten und optional eine weitere Spalte für Bezeichnungen."
      ],
      bullets: [
        "Fügen Sie Texte oder Webadressen ein, jeweils einen Eintrag pro Zeile.",
        "Importieren Sie CSV-Dateien oder Excel-Arbeitsmappen.",
        "Wählen Sie bei Bedarf das Tabellenblatt und die Inhaltsspalte aus.",
        "Verwenden Sie eine weitere Spalte, um QR-Codes zu benennen oder zu kennzeichnen.",
        "Leere Zeilen werden übersprungen; doppelte Werte bleiben erhalten."
      ]
    },
    {
      heading: "QR-Codes anpassen und erstellen",
      paragraphs: [
        "Legen Sie gemeinsame Einstellungen für alle Codes fest: Vordergrund- und Hintergrundfarbe, Bildgröße, Rand und Fehlerkorrekturstufe. Diese Einstellungen gelten für den gesamten Stapel."
      ],
      bullets: [
        "Prüfen Sie, wie viele Einträge erstellt werden können.",
        "Sehen Sie sich die Vorschau an und suchen Sie nach bestimmten Einträgen.",
        "Laden Sie einzelne QR-Codes als PNG-Bilder herunter.",
        "Erstellen Sie eine ZIP-Datei mit allen QR-Bildern.",
        "Drucken Sie eine Seite mit QR-Codes und ihren Bezeichnungen."
      ]
    },
    {
      heading: "So verwenden Sie den Massen-Generator",
      bullets: [
        "Fügen Sie eine Liste ein oder laden Sie eine CSV- oder Excel-Datei hoch.",
        "Wählen Sie bei einer Tabelle das Tabellenblatt und die Inhaltsspalte aus.",
        "Wählen Sie bei Bedarf eine Spalte für Bezeichnungen.",
        "Passen Sie die QR-Code-Einstellungen an.",
        "Erstellen Sie die Codes und prüfen Sie die Ergebnisse.",
        "Laden Sie einzelne Bilder herunter, erstellen Sie eine ZIP-Datei oder drucken Sie die Seite."
      ]
    },
    {
      heading: "Lokale Verarbeitung und Datenschutz",
      paragraphs: [
        "Ihre Liste und Tabellen werden lokal in Ihrem Browser verarbeitet. Die Informationen zur Erstellung der QR-Codes werden nicht zu FoxiFile hochgeladen und nicht an einen externen QR-Code-Dienst gesendet."
      ]
    }
  ]
};

export default content;