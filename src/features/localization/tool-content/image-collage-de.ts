import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Fotocollagen online erstellen",
  intro: "Kombiniere mehrere Fotos zu einer Collage. Wähle ein Raster oder ein freies Layout, ordne Bilder an, passe Formen und Rahmen an und exportiere deine Collage als Bilddatei.",
  sections: [
    {
      heading: "Fotos anordnen",
      paragraphs: [
        "Füge bis zu 32 Bilder hinzu und ordne sie in einem Raster oder frei an. Ändere die Reihenfolge, wähle eine einheitliche, breite oder hohe Vorlage und passe Abstände und Hintergrund an."
      ]
    },
    {
      heading: "Bilder individuell gestalten",
      paragraphs: [
        "Schneide Bilder zu, positioniere und drehe sie und wähle Formen wie Kreis, Stern, Herz oder Sechseck. Füge Rahmen hinzu und passe deren Stärke und Farbe an."
      ]
    },
    {
      heading: "So erstellst du eine Collage",
      bullets: [
        "Lade die gewünschten Fotos hoch.",
        "Wähle eine Rastervorlage oder wechsle zum freien Layout.",
        "Ordne die Bilder an und passe ihr Aussehen an.",
        "Lege die Abmessungen und die Hintergrundfarbe fest.",
        "Sieh dir das Ergebnis an und exportiere es als PNG, JPEG oder WebP."
      ]
    },
    {
      heading: "Exporteinstellungen und Grenzen",
      paragraphs: [
        "Du kannst bis zu 32 Bilder verwenden, mit maximal 40 MB pro Bild. Die Ausgabe ist auf 100 Megapixel und eine maximale Abmessung von 32.767 Pixeln begrenzt. Für JPEG- und WebP-Exporte lässt sich die Qualität einstellen."
      ]
    },
    {
      heading: "Datenschutz",
      paragraphs: [
        "Deine Dateien werden lokal im Browser verarbeitet und nicht hochgeladen. Deine Fotos bleiben während der Erstellung und des Exports der Collage auf deinem Gerät."
      ]
    }
  ]
};

export default content;