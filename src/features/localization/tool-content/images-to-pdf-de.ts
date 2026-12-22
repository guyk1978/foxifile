import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Bilder in PDF umwandeln",
  intro: "Wandle JPG-, JPEG- und PNG-Bilder direkt in deinem Browser in PDF-Dateien um. Fasse mehrere Bilder in einer PDF-Datei zusammen oder lade für jedes Bild eine separate PDF-Datei herunter.",
  sections: [
    {
      heading: "Was macht dieses Tool?",
      paragraphs: [
        "Images to PDF wandelt unterstützte Bilddateien in PDF-Dokumente um. Jedes Bild wird auf einer eigenen A4-Seite im Hochformat zentriert und passend skaliert, wobei das ursprüngliche Seitenverhältnis erhalten bleibt."
      ]
    },
    {
      heading: "Für wen ist das Tool geeignet?",
      paragraphs: [
        "Das Tool eignet sich, wenn du Fotos, Scans, Screenshots oder andere JPG- und PNG-Bilder als PDF-Dokumente teilen oder mehrere Bilder in einer Datei zusammenfassen möchtest."
      ]
    },
    {
      heading: "Wie wird das Tool verwendet?",
      bullets: [
        "Wähle eine oder mehrere JPG-, JPEG- oder PNG-Dateien aus oder ziehe sie in den Upload-Bereich.",
        "Sieh dir die Vorschauen an und ändere die Reihenfolge mit den Schaltflächen zum Verschieben nach oben und unten.",
        "Entferne Bilder, die du nicht einfügen möchtest.",
        "Lade für ein einzelnes Bild eine separate PDF-Datei herunter oder wandle alle ausgewählten Bilder in eine gemeinsame PDF-Datei um."
      ]
    },
    {
      heading: "Formate und Einschränkungen",
      paragraphs: [
        "Eingabe: JPG, JPEG und PNG. Ausgabe: PDF. Jedes Bild wird zu einer eigenen Seite in einem A4-Dokument im Hochformat. Die Bilder werden zentriert und unter Beibehaltung ihres Seitenverhältnisses an die Seite angepasst. Seitengröße, Ausrichtung und Ränder sind festgelegt; Einstellungen für Qualität, Komprimierung oder Seitenlayout gibt es nicht. Andere Bildformate, einschließlich HEIC und WebP, werden nicht unterstützt."
      ]
    },
    {
      heading: "Deine Dateien und Datenschutz",
      paragraphs: [
        "Deine Bilder werden lokal in deinem Browser verarbeitet und nicht auf FoxiFile-Server hochgeladen."
      ]
    }
  ]
};

export default content;