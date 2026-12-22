import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Temperaturumrechner",
  intro: "Rechne Temperaturen sofort zwischen Celsius, Fahrenheit und Kelvin um. Gib einen Wert ein, wähle die Einheiten und erhalte automatisch das aktualisierte Ergebnis.",
  sections: [
    {
      heading: "Funktionen dieses Werkzeugs",
      paragraphs: [
        "Der Temperaturumrechner unterstützt Umrechnungen zwischen Celsius (°C), Fahrenheit (°F) und Kelvin (K). Das Ergebnis wird bei Änderungen des Werts oder der Einheiten automatisch neu berechnet."
      ],
      bullets: [
        "Umrechnung in beide Richtungen zwischen allen drei Skalen.",
        "Tauschen der Ausgangs- und Zieleinheit.",
        "Kopieren des Ergebnisses oder des vollständigen Umrechnungsausdrucks."
      ]
    },
    {
      heading: "So verwendest du den Umrechner",
      paragraphs: [
        "Gib eine Temperatur ein, wähle die aktuelle Einheit und anschließend die Zieleinheit. Das Ergebnis wird automatisch berechnet. Mit der Tauschfunktion kannst du die Umrechnungsrichtung umkehren."
      ]
    },
    {
      heading: "Gespeicherte Umrechnungen und Verlauf",
      paragraphs: [
        "Speichere häufig verwendete Umrechnungen mit einem eigenen Namen und einer Farbe. Du kannst Einträge laden, umbenennen, umfärben oder löschen. Auch die letzten Umrechnungen sind schnell verfügbar."
      ]
    },
    {
      heading: "Genauigkeit und gültige Werte",
      paragraphs: [
        "Temperaturen unterhalb des absoluten Nullpunkts sind ungültig. Der Umrechner prüft den Mindestwert jeder Skala und vermeidet unnötige Nachkommastellen."
      ]
    },
    {
      heading: "Datenschutz und Speicherung",
      paragraphs: [
        "Gespeicherte Umrechnungen und der Verlauf bleiben lokal im Browser und werden mit IndexedDB gespeichert. Sie werden nicht auf einen FoxiFile-Server hochgeladen."
      ]
    }
  ]
};

export default content;