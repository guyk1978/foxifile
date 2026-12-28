import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Mehrere Fotos auf einer Seite drucken",
  intro: "Ordne deine Fotos auf druckfertigen Seiten an und erstelle direkt im Browser eine PDF-Datei. Wähle Papierformat, Ausrichtung, Fotos pro Seite, Seitenränder und Abstände. Deine Fotos bleiben auf deinem Gerät.",
  sections: [
    {
      heading: "Ein Drucklayout für Fotos erstellen",
      paragraphs: [
        "Mit Photo Print kannst du mehrere Bilder auf einem Blatt platzieren, statt jedes Foto einzeln zu drucken. Wähle A4, A5 oder Letter sowie Hoch- oder Querformat.",
        "Wähle 1, 2, 4, 6, 9, 12 oder 16 Fotos pro Seite. Passe die Ränder und Abstände zwischen den Bildern an deinen Drucker und dein Papier an."
      ]
    },
    {
      heading: "Fotos einpassen oder ausfüllen",
      paragraphs: [
        "Mit Fit wird das gesamte Foto ohne Zuschneiden angezeigt. Fill füllt den verfügbaren Bildbereich vollständig aus und schneidet bei Bedarf die Ränder ab."
      ]
    },
    {
      heading: "Vorschau und Export",
      bullets: [
        "Füge mehrere Bilder hinzu und ändere ihre Reihenfolge vor dem Drucken.",
        "Entferne einzelne Fotos aus dem Layout.",
        "Sieh dir die Seiten während der Anpassung der Einstellungen an.",
        "Exportiere die fertigen Seiten als PDF oder drucke sie aus."
      ]
    },
    {
      heading: "Private Verarbeitung im Browser",
      paragraphs: [
        "Photo Print verarbeitet deine Bilder lokal im Browser. Deine Fotos werden zur Verarbeitung nicht auf FoxiFile hochgeladen."
      ]
    }
  ]
};

export default content;