import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Gescannte PDFs mit OCR durchsuchbar machen",
  intro: "Erkennt Text auf gescannten PDF-Seiten und erstellt eine Kopie, in der du Text suchen und auswählen kannst. Die ursprünglichen Seitenbilder bleiben erhalten; darüber wird eine unsichtbare Textebene eingefügt.",
  sections: [
    {
      heading: "Was dieses Tool macht",
      paragraphs: [
        "Verwendet optische Zeichenerkennung (OCR), um Text auf gescannten PDF-Seiten zu erkennen.",
        "Behält das Bild jeder Seite als sichtbaren Hintergrund bei und ergänzt eine unsichtbare Textebene, mit der sich der erkannte Text suchen und auswählen lässt.",
        "Erstellt einen separaten Download eines durchsuchbaren PDFs mit FoxiFile-Branding."
      ]
    },
    {
      heading: "So machst du ein PDF durchsuchbar",
      paragraphs: [
        "Füge eine oder mehrere PDF-Dateien hinzu. Jede Datei wird einzeln und nacheinander verarbeitet.",
        "Wähle die Erkennungssprachen: Englisch, Hebräisch oder Englisch und Hebräisch.",
        "Starte OCR für eine Datei. Nach Abschluss der Verarbeitung kannst du die durchsuchbare PDF-Kopie herunterladen."
      ]
    },
    {
      heading: "Für wen ist das Tool geeignet",
      paragraphs: [
        "Geeignet für gescannte Dokumente und bildbasierte PDFs ohne durchsuchbare Textebene.",
        "Die Erkennungsqualität hängt von der Scanqualität, der Seitenausrichtung und den ausgewählten Sprachen ab. OCR-Ergebnisse können Fehler enthalten und sollten bei hohen Genauigkeitsanforderungen überprüft werden."
      ]
    },
    {
      heading: "Unterstütztes Format",
      paragraphs: [
        "Eingabe: PDF-Dateien (.pdf).",
        "Ausgabe: ein durchsuchbares PDF, das die Seitenbilder beibehält und eine unsichtbare Textebene ergänzt. Das heruntergeladene Dokument erhält FoxiFile-Branding."
      ]
    },
    {
      heading: "Datenschutz",
      paragraphs: [
        "Deine Dateien werden lokal im Browser verarbeitet und nicht hochgeladen.",
        "Die Originaldateien werden nicht überschrieben. Das Tool erstellt einen separaten Download."
      ]
    }
  ]
};

export default content;