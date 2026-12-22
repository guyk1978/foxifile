import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Haftnotizen",
  intro: "Erstellen, bearbeiten und organisieren Sie Notizen direkt im Browser. Fügen Sie Bilder und Tags hinzu, wählen Sie Farben und Textrichtung und ordnen Sie Notizen per Drag-and-drop neu an.",
  sections: [
    {
      heading: "Notizen erstellen und bearbeiten",
      paragraphs: [
        "Erstellen Sie Notizen mit einem Titel und Textinhalt. Öffnen Sie eine Notiz, um ihren Text, Titel und weitere Angaben zu bearbeiten.",
        "Jede Notiz zeigt ihr Erstellungsdatum und kann bearbeitet oder gelöscht werden."
      ]
    },
    {
      heading: "Organisieren und anpassen",
      bullets: [
        "Wählen Sie aus acht Notizfarben.",
        "Fügen Sie durch Kommas getrennte Tags hinzu, um zusammengehörige Notizen zu gruppieren.",
        "Legen Sie eine Nummer fest und ändern Sie die Textrichtung.",
        "Ziehen Sie Notizen an eine andere Position, um ihre Reihenfolge zu ändern."
      ]
    },
    {
      heading: "Mit Notizinhalten arbeiten",
      paragraphs: [
        "Fügen Sie einer Notiz ein Bild hinzu oder entfernen Sie das vorhandene Bild. Kopieren Sie Titel und Inhalt einer Notiz in die Zwischenablage."
      ]
    },
    {
      heading: "Datenschutz und lokale Speicherung",
      paragraphs: [
        "Notizen und angehängte Bilder werden mit IndexedDB lokal in Ihrem Browser gespeichert. Dieses Tool lädt Ihre Notizen nicht auf einen Server hoch.",
        "Das Löschen von Browserdaten oder des Website-Speichers kann gespeicherte Notizen dauerhaft entfernen."
      ]
    }
  ]
};

export default content;