import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Drehmoment-Umrechner",
  intro: "Rechne Drehmomentwerte zwischen metrischen, imperialen und gravitationsbezogenen Einheiten um. Die Umrechnung funktioniert in beide Richtungen. Gespeicherte Umrechnungen und der aktuelle Verlauf bleiben im Browser.",
  sections: [
    {
      heading: "Was ist Drehmoment?",
      paragraphs: [
        "Drehmoment beschreibt die Drehwirkung einer Kraft um eine Achse oder einen Drehpunkt. Es hängt von der aufgebrachten Kraft und dem senkrechten Abstand zwischen Drehpunkt und Wirkungslinie der Kraft ab."
      ]
    },
    {
      heading: "Drehmomenteinheiten umrechnen",
      paragraphs: [
        "Gib einen Wert in eines der Felder ein und wähle Ausgangs- und Zieleinheit. Das andere Feld wird automatisch aktualisiert. Mit der Tauschfunktion kannst du die Umrechnungsrichtung umkehren.",
        "Die Berechnung verwendet den Umrechnungsfaktor jeder Einheit relativ zum Newtonmeter und liefert dadurch konsistente Ergebnisse für alle unterstützten Einheiten."
      ],
      bullets: [
        "Newtonmeter (Nm)",
        "Kilonewtonmeter (kNm)",
        "Pfund-Fuß (lb-ft)",
        "Pfund-Zoll (lb-in)",
        "Kilogramm-Kraftmeter (kgf·m)"
      ]
    },
    {
      heading: "Nützliche Funktionen",
      bullets: [
        "Bearbeite einen der beiden Werte für eine sofortige Umrechnung in beide Richtungen.",
        "Suche nach Einheiten und filtere sie nach Kategorie.",
        "Kopiere den umgerechneten Wert oder den Umrechnungsausdruck.",
        "Speichere Umrechnungen mit eigenem Namen und eigener Farbe.",
        "Benenne gespeicherte Umrechnungen um, ändere ihre Farbe oder lösche sie.",
        "Sieh dir die letzten Umrechnungen an."
      ]
    },
    {
      heading: "Für wen eignet sich dieser Umrechner?",
      paragraphs: [
        "Er eignet sich für Ingenieure, Mechaniker, Studierende und Techniker, die mit rotierenden Systemen, Verbindungselementen, Motoren, Werkzeugen oder mechanischen Spezifikationen arbeiten."
      ]
    },
    {
      heading: "Datenschutz",
      paragraphs: [
        "Umrechnungen und gespeicherte Einträge werden im Browser verarbeitet. Deine Werte werden nicht auf einen Server hochgeladen."
      ]
    }
  ]
};

export default content;