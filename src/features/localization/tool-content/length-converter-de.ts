import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Längenumrechner",
  intro: "Rechnen Sie Längen und Entfernungen sofort zwischen metrischen, imperialen, US-amerikanischen und nautischen Einheiten um. Geben Sie einen Wert ein, wählen Sie die Einheiten aus und das Ergebnis wird automatisch aktualisiert.",
  sections: [
    {
      heading: "So rechnen Sie Längen um",
      paragraphs: [
        "Geben Sie einen Wert in eines der Felder ein und wählen Sie die Ausgangs- und Zieleinheiten. Der andere Wert wird automatisch aktualisiert. Mit der Tausch-Schaltfläche können Sie die Umrechnungsrichtung umkehren."
      ]
    },
    {
      heading: "Unterstützte Längeneinheiten",
      bullets: [
        "Metrisch: Millimeter, Zentimeter, Meter und Kilometer.",
        "Imperial und US: Zoll, Fuß, Yards und Meilen.",
        "Weitere Einheiten: Seemeilen."
      ]
    },
    {
      heading: "Umrechnungen speichern und wiederverwenden",
      paragraphs: [
        "Speichern Sie häufig verwendete Umrechnungen mit einem eigenen Namen und einer Farbe. Sie können gespeicherte Einträge laden, umbenennen, umfärben oder löschen und auf kürzlich durchgeführte Berechnungen zurückgreifen."
      ]
    },
    {
      heading: "Ergebnisse kopieren und Verlauf verwalten",
      paragraphs: [
        "Kopieren Sie den umgerechneten Wert oder den vollständigen Umrechnungsausdruck. Gespeicherte Umrechnungen und der aktuelle Verlauf werden lokal im Browser mit IndexedDB gespeichert, nicht in einem entfernten Konto."
      ]
    }
  ]
};

export default content;