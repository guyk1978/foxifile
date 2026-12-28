import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Bilder aus PDF extrahieren",
  intro: "Extrahiere eingebettete Bildobjekte aus einer PDF-Datei, zeige die Ergebnisse in der Vorschau an, wähle die gewünschten Bilder aus und lade sie als PNG-Dateien oder ZIP-Archiv herunter.",
  sections: [
    {
      heading: "Eingebettete Bilder extrahieren",
      paragraphs: [
        "Dieses Tool sucht nach Bildobjekten, die in ein PDF-Dokument eingebettet sind. Es wandelt nicht ganze PDF-Seiten in Bilder um.",
        "Extrahierte Bilder werden rekonstruiert und als PNG-Dateien exportiert. Die exportierte PNG-Datei kann sich von der ursprünglichen Bildkodierung oder dem ursprünglichen Dateiformat unterscheiden."
      ]
    },
    {
      heading: "Vorschau und Download",
      bullets: [
        "Zeige eine Vorschau der im PDF gefundenen Bilder an.",
        "Wähle einzelne Bilder oder alle verfügbaren Ergebnisse aus.",
        "Lade ein Bild als PNG-Datei herunter oder fasse ausgewählte Bilder in einem ZIP-Archiv zusammen."
      ]
    },
    {
      heading: "Was möglicherweise nicht extrahiert wird",
      paragraphs: [
        "Einige Bilddarstellungen in PDFs werden nicht unterstützt. Inline-Bilder, Bildmasken, wiederholte Bildoperatoren und bestimmte Bildformate sind möglicherweise nicht für die Extraktion verfügbar.",
        "Die Anzahl der gefundenen Bilder kann von der Anzahl der im PDF sichtbaren Bilder abweichen. Sichtbare Inhalte können auch mit Vektorgrafiken oder anderen PDF-Elementen statt mit eigenständigen Bildobjekten erstellt worden sein."
      ]
    },
    {
      heading: "Lokale und private Verarbeitung",
      paragraphs: [
        "Deine PDF-Datei wird lokal im Browser verarbeitet und nicht auf FoxiFile hochgeladen."
      ]
    }
  ]
};

export default content;
