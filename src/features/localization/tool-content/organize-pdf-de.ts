import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "PDF-Seiten organisieren",
  intro: "Ordne die Seiten einer PDF-Datei neu an, drehe falsch ausgerichtete Seiten und entferne nicht benötigte Seiten. Sieh dir deine Änderungen in der Vorschau an und speichere eine neu organisierte PDF-Datei.",
  sections: [
    {
      heading: "Was kann das PDF-Organisieren-Tool?",
      paragraphs: [
        "Mit diesem Tool kannst du die Seitenreihenfolge eines Dokuments ändern, einzelne Seiten drehen und überflüssige Seiten entfernen. Vor dem Speichern kannst du die Seitenminiaturen prüfen und eine vergrößerte Vorschau öffnen.",
        "Das Tool erstellt eine neue PDF-Datei mit der ausgewählten Reihenfolge und den gewählten Drehungen. Die Originaldatei wird nicht überschrieben."
      ]
    },
    {
      heading: "Für wen ist das Tool geeignet?",
      paragraphs: [
        "Verwende es, wenn gescannte Seiten in der falschen Reihenfolge stehen, einzelne Seiten seitlich angezeigt werden oder das Dokument Seiten enthält, die du nicht mehr benötigst. Es eignet sich für Berichte, Formulare, Lernunterlagen und gescannte Dokumente."
      ]
    },
    {
      heading: "Wie verwendest du das Tool?",
      bullets: [
        "Lade eine PDF-Datei hoch.",
        "Ziehe die Seitenminiaturen an die gewünschte Position oder verwende die Pfeiltasten.",
        "Drehe einzelne Seiten, wenn ihre Ausrichtung korrigiert werden muss.",
        "Entferne alle Seiten, die nicht in das fertige Dokument gehören.",
        "Öffne die vergrößerte Vorschau, um eine Seite zu prüfen und den Zoom anzupassen.",
        "Speichere die organisierte PDF-Datei, um eine neue Datei zu erstellen und herunterzuladen."
      ]
    },
    {
      heading: "Welche Formate und Optionen werden unterstützt?",
      paragraphs: [
        "Das Tool verarbeitet jeweils ein PDF-Dokument. Du kannst dessen Seiten neu anordnen, drehen, entfernen und in der Vorschau ansehen. Die gespeicherte Datei übernimmt die gewählte Reihenfolge und Drehung."
      ]
    },
    {
      heading: "Was geschieht mit deiner Datei?",
      paragraphs: [
        "Deine PDF-Datei wird lokal in deinem Browser verarbeitet und nicht auf unseren Server hochgeladen. Das Ergebnis wird im Browser erstellt und auf dein Gerät heruntergeladen."
      ]
    }
  ]
};

export default content;