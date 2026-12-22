import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "PDF in Bilder umwandeln",
  intro: "Wandle PDF-Seiten direkt im Browser in einzelne PNG- oder JPG-Bilder um. Wähle die gewünschten Seiten aus, passe die Auflösung an und lade die Bilder einzeln oder gemeinsam als ZIP-Datei herunter.",
  sections: [
    {
      heading: "Was macht dieses Tool?",
      paragraphs: [
        "PDF to Images wandelt die Seiten eines PDF-Dokuments in separate Bilddateien um. Du kannst die Seiten als PNG oder JPG exportieren und die Renderauflösung festlegen."
      ]
    },
    {
      heading: "Für wen ist das Tool geeignet?",
      paragraphs: [
        "Verwende dieses Tool, wenn du Bildversionen von PDF-Seiten zum Teilen, für Präsentationen, Dokumente, Websites oder andere Anwendungen benötigst, bei denen einzelne Bilddateien erforderlich sind."
      ]
    },
    {
      heading: "Wie wird das Tool verwendet?",
      bullets: [
        "Wähle eine PDF-Datei aus oder ziehe sie in den Upload-Bereich.",
        "Wähle alle Seiten, einen Seitenbereich oder bestimmte Seiten aus. Du kannst Seiten auch in der Miniaturansicht auswählen.",
        "Wähle PNG oder JPG und stelle die Auflösung auf 96, 150, 200 oder 300 DPI ein.",
        "Bei JPG kannst du die Bildqualität zwischen 60 % und 100 % anpassen.",
        "Starte die Umwandlung und lade die Bilder einzeln oder gemeinsam in einer ZIP-Datei herunter."
      ]
    },
    {
      heading: "Formate und Einstellungen",
      paragraphs: [
        "Eingabe: PDF. Ausgabe: PNG oder JPG. Du kannst alle Seiten oder einen Bereich beziehungsweise eine Liste bestimmter Seiten umwandeln. Seitenlisten unterstützen durch Kommas getrennte Zahlen und Bereiche, zum Beispiel: 1, 3, 5-7. Verfügbare Auflösungen sind 96, 150, 200 und 300 DPI. Die JPG-Qualität lässt sich von 60 % bis 100 % einstellen; diese Option ist nur für die JPG-Ausgabe verfügbar."
      ]
    },
    {
      heading: "Vorschau und Downloads",
      paragraphs: [
        "Das Tool zeigt Seitenminiaturen an, damit du die Seiten vor der Umwandlung prüfen und auswählen kannst. Du kannst eine vergrößerte Vorschau öffnen, die Zoomstufe ändern und zwischen den Seiten wechseln. Umgewandelte Bilder lassen sich einzeln oder gemeinsam als ZIP-Archiv herunterladen."
      ]
    },
    {
      heading: "Deine Dateien und Datenschutz",
      paragraphs: [
        "Dein PDF wird lokal in deinem Browser verarbeitet und nicht auf FoxiFile-Server hochgeladen."
      ]
    }
  ]
};

export default content;