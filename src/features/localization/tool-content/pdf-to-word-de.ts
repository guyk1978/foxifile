import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "PDF in Word umwandeln",
  intro: "Wandle PDF-Dokumente in bearbeitbare Word-Dateien um. Verarbeite mehrere PDFs, lade jede DOCX-Datei einzeln herunter oder fasse die konvertierten Dokumente in einer ZIP-Datei zusammen.",
  sections: [
    {
      heading: "Was macht das PDF-zu-Word-Tool?",
      paragraphs: [
        "Das Tool wandelt PDF-Dokumente in bearbeitbare DOCX-Dateien um. Du kannst mehrere PDFs hinzufügen und sie einzeln oder nacheinander als gesamte Liste konvertieren.",
        "Der Konvertierungsbericht kann Inhalte kennzeichnen, die während der Umwandlung entfernt, beeinträchtigt oder ersetzt wurden, damit du mögliche Unterschiede im Ergebnis überprüfen kannst."
      ]
    },
    {
      heading: "Für wen ist das Tool gedacht?",
      paragraphs: [
        "Das Tool ist hilfreich, wenn du Text aus einer PDF-Datei in Microsoft Word oder einer anderen DOCX-kompatiblen Anwendung weiterbearbeiten möchtest. Es eignet sich für Berichte, Dokumente, Formulare und andere PDFs mit auswählbarem Text."
      ]
    },
    {
      heading: "Wie verwendest du das Tool?",
      bullets: [
        "Lade eine oder mehrere PDF-Dateien hoch.",
        "Wenn eine PDF passwortgeschützt ist, gib das Passwort ein, sobald du dazu aufgefordert wirst.",
        "Konvertiere eine einzelne Datei oder starte die Konvertierung aller Dateien in der Liste.",
        "Überprüfe den Status jeder Datei und die gemeldeten Inhaltsänderungen.",
        "Lade jede DOCX-Datei einzeln herunter oder lade alle fertigen Dokumente gemeinsam als ZIP-Datei herunter."
      ]
    },
    {
      heading: "Welche Formate und Optionen werden unterstützt?",
      paragraphs: [
        "Das Eingabeformat ist PDF und das Ausgabeformat ist DOCX. Mehrere PDF-Dateien können nacheinander verarbeitet werden. Die konvertierten Dokumente lassen sich einzeln oder gemeinsam als ZIP-Datei herunterladen.",
        "Das Tool extrahiert auswählbaren Text. Gescannte PDFs, die nur Seitenbilder enthalten, benötigen vor der Konvertierung OCR. Dieses Tool bietet keine OCR-Funktion. Der Bericht kann Inhalte kennzeichnen, die nicht vollständig übernommen werden konnten."
      ]
    },
    {
      heading: "Was passiert mit deinen Dateien?",
      paragraphs: [
        "Deine PDFs werden lokal in deinem Browser verarbeitet und nicht auf unseren Server hochgeladen. Die Word-Dokumente und die ZIP-Datei werden im Browser erstellt und zum Herunterladen auf dein Gerät bereitgestellt."
      ]
    }
  ]
};

export default content;