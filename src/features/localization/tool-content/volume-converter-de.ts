import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Volumenumrechner",
  intro: "Rechnen Sie Flüssigkeitsvolumen sofort zwischen metrischen, US-amerikanischen und imperialen Einheiten um. Geben Sie einen Wert ein, wählen Sie die Einheiten und sehen Sie das automatisch aktualisierte Ergebnis.",
  sections: [
    {
      heading: "So rechnen Sie Volumen um",
      paragraphs: [
        "Geben Sie einen Wert in eines der Felder ein und wählen Sie die Ausgangs- und Zieleinheiten. Der andere Wert wird automatisch aktualisiert. Mit der Tauschtaste können Sie die Umrechnungsrichtung umkehren."
      ]
    },
    {
      heading: "Unterstützte Volumeneinheiten",
      bullets: [
        "Metrisch: Milliliter, Liter und Kubikmeter.",
        "US-Einheiten: Teelöffel, Esslöffel, Flüssigunzen, Tassen, Pints, Quarts und Gallonen.",
        "Imperiale Einheiten: Flüssigunzen, Pints und Gallonen."
      ]
    },
    {
      heading: "Umrechnungen speichern und wiederverwenden",
      paragraphs: [
        "Speichern Sie häufig verwendete Umrechnungen mit einem eigenen Namen und einer Farbe. Sie können gespeicherte Einträge laden, umbenennen, umfärben oder löschen und Ihre letzten Berechnungen erneut aufrufen."
      ]
    },
    {
      heading: "Ergebnisse kopieren und Verlauf verwalten",
      paragraphs: [
        "Kopieren Sie den umgerechneten Wert oder den vollständigen Umrechnungsausdruck. Gespeicherte Umrechnungen und der Verlauf werden lokal im Browser mit IndexedDB gespeichert, nicht in einem entfernten Konto. Der Verlauf enthält bis zu 50 Umrechnungen."
      ]
    }
  ]
};

export default content;