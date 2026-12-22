import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "HTML-zu-PDF-Konverter",
  intro: "Konvertiere HTML-Dateien und ZIP-Archive mit Webseiten direkt im Browser in PDF-Dokumente. Sieh dir die vorbereitete Seite an und drucke sie oder lade eine PDF-Datei herunter.",
  sections: [
    {
      heading: "Was das Tool macht",
      paragraphs: [
        "Das Tool wandelt ein HTML-Dokument oder ein unterstütztes HTML-Projekt in einem ZIP-Archiv in eine PDF-Datei um. ZIP-Archive können lokale Bilder, Stylesheets und Schriftarten enthalten, auf die die Seite verweist."
      ]
    },
    {
      heading: "So konvertierst du HTML in PDF",
      bullets: [
        "Füge eine HTML-Datei oder ein ZIP-Archiv mit der Seite und ihren lokalen Ressourcen hinzu.",
        "Wähle das Dokument aus und überprüfe die Vorschau.",
        "Wähle Drucken für den Druckdialog des Browsers oder PDF herunterladen für eine PDF im A4-Hochformat.",
        "Speichere die PDF-Datei auf deinem Gerät."
      ]
    },
    {
      heading: "Datenschutz und Sicherheit",
      paragraphs: [
        "Deine Dateien werden lokal im Browser verarbeitet und nicht hochgeladen. Aus Sicherheitsgründen werden Skripte, eingebettete Frames, Formulare und aktive Links aus dem vorbereiteten Dokument entfernt. Externe Ressourcen werden nicht abgerufen."
      ]
    },
    {
      heading: "Wichtige Hinweise",
      paragraphs: [
        "Das PDF-Layout kann je nach Formatierung, Schriftarten und Browserdarstellung von der ursprünglichen Seite abweichen. Der direkte Download verwendet A4-Seiten im Hochformat und bildet nicht jedes Weblayout exakt nach."
      ]
    }
  ]
};

export default content;