import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Farben aus Bildern auswählen",
  intro: "Lade ein Bild hoch und wähle ein Pixel aus, um dessen Farbe zu bestimmen. Kopiere den genauen HEX-, RGB- oder RGBA-Wert, prüfe die Position und rufe zuletzt ausgewählte Farben erneut auf.",
  sections: [
    {
      heading: "So verwendest du den Farbwähler",
      paragraphs: [
        "Lade ein PNG-, JPG-, JPEG- oder WebP-Bild hoch. Klicke oder tippe auf das Bild, um die Farbe des jeweiligen Pixels auszuwählen. Mit der Tastatur kannst du auch die Bildmitte auswählen.",
        "Die ausgewählte Farbe wird mit ihren Farbwerten und Bildkoordinaten angezeigt. Über die Kopierfunktionen kannst du das gewünschte Format kopieren."
      ]
    },
    {
      heading: "Farbformate und Verlauf",
      bullets: [
        "HEX: hexadezimaler Farbwert, bei transparenten Pixeln einschließlich eines Alpha-Anteils.",
        "RGB: Werte der roten, grünen und blauen Farbkanäle.",
        "RGBA: RGB-Werte zusammen mit der Transparenz des Pixels.",
        "Letzte Farben: Rufe bis zu 20 Farben erneut auf, die du während deiner aktuellen Arbeitssitzung ausgewählt hast."
      ]
    },
    {
      heading: "Bildformate und Grenzen",
      bullets: [
        "Unterstützte Formate: PNG, JPG, JPEG und WebP.",
        "Maximale Dateigröße: 50 MB.",
        "Maximale Abmessungen: 32.767 Pixel pro Seite und insgesamt 40 Megapixel."
      ]
    },
    {
      heading: "Deine Privatsphäre",
      paragraphs: [
        "Das Bild wird lokal in deinem Browser verarbeitet und nicht auf einen Server hochgeladen. Während der Farbauswahl bleibt es auf deinem Gerät."
      ]
    }
  ],
  articleLink: {
    label: "Mehr über das Auswählen von Bildfarben erfahren",
    href: "/articles/pick-colors-from-image-online/"
  }
};

export default content;