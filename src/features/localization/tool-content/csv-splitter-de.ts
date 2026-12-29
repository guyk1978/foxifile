import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "CSV-Datei aufteilen",
  intro: "Teile eine große CSV-Datei anhand einer festgelegten maximalen Anzahl von Datenzeilen in kleinere Dateien auf. Jede Teildatei enthält die ursprüngliche Kopfzeile; die Verarbeitung erfolgt lokal im Browser.",
  sections: [
    {
      heading: "Was macht der CSV-Splitter?",
      paragraphs: [
        "Das Tool teilt eine CSV-Datei in mehrere kleinere Dateien auf. Lege die maximale Anzahl der Datenzeilen pro Datei fest, um nummerierte Teile zu erstellen."
      ]
    },
    {
      heading: "Kopfzeilen und CSV-Format",
      bullets: [
        "Die ursprüngliche Kopfzeile wird am Anfang jeder Teildatei eingefügt.",
        "Die Kopfzeile wird nicht zur festgelegten Anzahl der Datenzeilen gezählt.",
        "Kommas, Anführungszeichen, maskierte Anführungszeichen und Zeilenumbrüche in zitierten Feldern bleiben erhalten."
      ]
    },
    {
      heading: "So teilst du eine CSV-Datei auf",
      bullets: [
        "Wähle eine CSV-Datei von deinem Gerät aus.",
        "Gib die maximale Anzahl der Datenzeilen pro Datei ein.",
        "Wähle CSV aufteilen, um die Teile zu erstellen.",
        "Lade einzelne Teile oder alle Teile gemeinsam als ZIP-Datei herunter."
      ]
    },
    {
      heading: "Private Verarbeitung im Browser",
      paragraphs: [
        "Die CSV-Datei wird lokal in deinem Browser gelesen und verarbeitet. Sie wird nicht zu FoxiFile hochgeladen und die Originaldatei bleibt unverändert."
      ]
    }
  ]
};

export default content;