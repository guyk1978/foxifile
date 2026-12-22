import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "PDF reduzieren",
  intro: "Wandeln Sie interaktive PDF-Formularfelder in statische Inhalte um oder konvertieren Sie jede Seite in ein Bild innerhalb einer neuen PDF-Datei. Wählen Sie die passende Methode für Ihr Dokument.",
  sections: [
    {
      heading: "Methode zum Reduzieren auswählen",
      paragraphs: [
        "Formularfelder reduzieren wandelt unterstützte interaktive PDF-Formularfelder in statische Seiteninhalte um. Der übrige Seiteninhalt wird nicht in ein Bild konvertiert.",
        "Alles reduzieren rendert jede Seite als PNG-Bild und fügt die Bilder in eine neue PDF-Datei ein. Die Seiteninhalte sind danach statisch; Text im Ergebnisdokument kann nicht mehr ausgewählt oder durchsucht werden."
      ]
    },
    {
      heading: "So verwenden Sie das Tool",
      bullets: [
        "Laden Sie eine PDF-Datei hoch.",
        "Wählen Sie Formularfelder reduzieren oder Alles reduzieren.",
        "Wählen Sie bei Alles reduzieren eine Qualität von 1,5×, 2× oder 3×.",
        "Starten Sie die Verarbeitung und laden Sie die reduzierte PDF-Datei herunter."
      ]
    },
    {
      heading: "Qualität und Kompatibilität",
      paragraphs: [
        "Eine höhere Renderqualität kann schärfere Seitenbilder erzeugen, aber auch die Dateigröße und den Ressourcenbedarf erhöhen. Sehr große Seiten können die Pixel- oder Abmessungsgrenzen der Zeichenfläche überschreiten.",
        "Der Formularfeldmodus unterstützt keine XFA-Formulare und setzt voraus, dass die PDF-Datei Formularfelder enthält. Wenn keine Felder vorhanden sind, können Sie bei Bedarf den anderen Modus verwenden."
      ]
    },
    {
      heading: "Ihre Dateien bleiben privat",
      paragraphs: [
        "Die PDF-Verarbeitung erfolgt lokal in Ihrem Browser. Ihre Datei wird nicht auf einen Server hochgeladen."
      ]
    }
  ]
};

export default content;