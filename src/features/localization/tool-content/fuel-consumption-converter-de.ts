import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Kraftstoffverbrauch umrechnen",
  intro: "Rechne Kraftstoffverbrauchs- und Kraftstoffeffizienzwerte zwischen metrischen, US-amerikanischen und britischen Einheiten um. Bearbeite eines der Felder für eine sofortige Umrechnung und speichere Umrechnungen sowie den Verlauf im Browser.",
  sections: [
    {
      heading: "Kraftstoffverbrauch und Kraftstoffeffizienz verstehen",
      paragraphs: [
        "Der Kraftstoffverbrauch beschreibt, wie viel Kraftstoff ein Fahrzeug für eine bestimmte Strecke benötigt. Liter pro 100 Kilometer (L/100 km) geben an, wie viel Kraftstoff für 100 Kilometer erforderlich ist. Ein niedrigerer Wert bedeutet eine bessere Effizienz.",
        "Die Kraftstoffeffizienz beschreibt, welche Strecke ein Fahrzeug mit einer bestimmten Kraftstoffmenge zurücklegt. Kilometer pro Liter (km/L) und Meilen pro Gallone (MPG) verwenden dieses Prinzip. Höhere Werte bedeuten daher eine bessere Effizienz."
      ]
    },
    {
      heading: "Kraftstoffeinheiten umrechnen",
      paragraphs: [
        "Gib einen Wert in eines der Felder ein und wähle die Ausgangs- und Zieleinheit. Das andere Feld wird automatisch aktualisiert. Du kannst die Einheiten auch tauschen, um die Umrechnungsrichtung umzukehren.",
        "Der Umrechner unterstützt Liter pro 100 Kilometer, Kilometer pro Liter, Meilen pro US-Gallone und Meilen pro britischer Imperial-Gallone. US- und Imperial-Gallonen haben unterschiedliche Volumina. Wähle deshalb die passende MPG-Einheit."
      ],
      bullets: [
        "Liter pro 100 Kilometer (L/100 km)",
        "Kilometer pro Liter (km/L)",
        "Meilen pro US-Gallone (MPG US)",
        "Meilen pro Imperial-Gallone (MPG UK)"
      ]
    },
    {
      heading: "Nützliche Funktionen",
      bullets: [
        "Bearbeite einen der beiden Werte für eine sofortige Umrechnung in beide Richtungen.",
        "Suche nach Einheiten und filtere nach metrischer, US-amerikanischer oder britischer Kategorie.",
        "Tausche die ausgewählten Einheiten.",
        "Kopiere den umgerechneten Wert oder den Umrechnungsausdruck.",
        "Speichere Umrechnungen mit eigenem Namen und eigener Farbe.",
        "Benenne gespeicherte Umrechnungen um, ändere ihre Farbe oder lösche sie.",
        "Sieh dir den Verlauf der letzten Umrechnungen an."
      ]
    },
    {
      heading: "Für wen ist dieser Umrechner geeignet?",
      paragraphs: [
        "Nützlich für Fahrer, Fahrzeughalter, Mechaniker, Reisende und alle, die Kraftstoffeffizienz, Fahrzeugdaten oder Verbrauchswerte verschiedener Länder vergleichen."
      ]
    },
    {
      heading: "Datenschutz",
      paragraphs: [
        "Umrechnungen, gespeicherte Einträge und der Verlauf werden lokal in deinem Browser verarbeitet und gespeichert. Deine Werte werden nicht auf einen Server hochgeladen."
      ]
    }
  ]
};

export default content;