import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "PDF-Dateien komprimieren, ohne sie hochzuladen",
  intro: "Verringere die Größe deiner PDF-Dateien direkt im Browser. Wähle eine Komprimierungsstufe, verarbeite einzelne oder mehrere Dateien und lade die Ergebnisse herunter, ohne deine Dokumente auf einen Server hochzuladen.",
  sections: [
    {
      heading: "Was macht das PDF-Komprimierungstool?",
      paragraphs: [
        "Das Tool hilft dabei, die Dateigröße von PDF-Dokumenten zu verringern. Kleinere Dateien lassen sich möglicherweise einfacher speichern, teilen und an E-Mails anhängen.",
        "Du kannst für jede Datei eine Komprimierungsstufe wählen und Dateien einzeln oder gemeinsam verarbeiten."
      ]
    },
    {
      heading: "Für wen ist dieses Tool geeignet?",
      paragraphs: [
        "Es eignet sich für alle, die PDF-Dokumente vor dem Teilen, Speichern oder Versenden verkleinern möchten.",
        "Du kannst damit auch mehrere PDF-Dokumente in einer Sitzung verarbeiten."
      ],
      bullets: [
        "Personen, die PDF-Anhänge für E-Mails vorbereiten.",
        "Studierende und Berufstätige, die Dokumente teilen.",
        "Alle, die mehrere PDF-Dateien organisieren."
      ]
    },
    {
      heading: "So komprimierst du PDF-Dateien",
      paragraphs: [
        "Füge eine oder mehrere PDF-Dateien hinzu, wähle für jede Datei eine Komprimierungsstufe und starte den Vorgang."
      ],
      bullets: [
        "Wähle die PDF-Dateien aus.",
        "Wähle Leichte, Empfohlene oder Starke Komprimierung.",
        "Komprimiere eine Datei einzeln oder verwende Alle komprimieren.",
        "Lade jedes Ergebnis einzeln oder alle Ergebnisse als ZIP-Datei herunter."
      ]
    },
    {
      heading: "Unterstützte Dateiformate",
      paragraphs: [
        "Das Tool akzeptiert PDF-Dokumente und ermöglicht die Auswahl mehrerer PDF-Dateien in einer Sitzung.",
        "Die Ergebnisse sind PDF-Dateien. Mehrere Ergebnisse können gemeinsam als ZIP-Archiv heruntergeladen werden."
      ]
    },
    {
      heading: "Deine Privatsphäre steht an erster Stelle",
      paragraphs: [
        "Die PDF-Verarbeitung erfolgt lokal in deinem Browser mithilfe von WebAssembly. Die Dokumente werden auf deinem Gerät verarbeitet und nicht auf unseren Server hochgeladen.",
        "Du musst deine PDF-Dokumente dafür nicht an einen entfernten Verarbeitungsdienst senden."
      ]
    }
  ],
  articleLink: {
    label: "Mehr über PDF-Komprimierung ohne Upload erfahren",
    href: "/articles/compress-pdf-without-uploading/"
  }
};

export default content;