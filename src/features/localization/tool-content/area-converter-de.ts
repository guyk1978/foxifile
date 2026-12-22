import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Flächenumrechner",
  intro: "Flächenmaße zwischen metrischen, imperialen, US-amerikanischen und landwirtschaftlichen Einheiten umrechnen.",
  sections: [
    {
      heading: "Was der Flächenumrechner macht",
      paragraphs: [
        "Umrechnung zwischen Quadratmillimetern, Quadratzentimetern, Quadratmetern, Quadratkilometern, Quadratzoll, Quadratfuß, Quadratyard, Quadratmeilen, Hektar und Acres.",
        "Das Ergebnis wird aktualisiert, sobald Sie den Wert oder die Einheiten ändern."
      ]
    },
    {
      heading: "So rechnen Sie Flächen um",
      bullets: [
        "Geben Sie den umzurechnenden Flächenwert ein.",
        "Wählen Sie die Ausgangs- und Zieleinheit aus.",
        "Lesen Sie das umgerechnete Ergebnis im Ergebnisfeld ab.",
        "Mit der Tauschfunktion kehren Sie die Umrechnungsrichtung um."
      ]
    },
    {
      heading: "Metrische, imperiale und Flächeneinheiten",
      paragraphs: [
        "Enthalten sind gängige metrische und imperiale Flächeneinheiten sowie Hektar und Acres zur Grundstücksvermessung.",
        "Die Umrechnung basiert auf Faktoren für Quadratmeter. Negative Werte sind nicht zulässig."
      ]
    },
    {
      heading: "Umrechnungen speichern und erneut öffnen",
      paragraphs: [
        "Speichern Sie eine Umrechnung mit einem eigenen Namen und einer Farbe, um sie später wieder aufzurufen.",
        "Auch die letzten Umrechnungen werden im Browser gespeichert und im Verlauf angezeigt."
      ]
    },
    {
      heading: "Datenschutz und lokale Speicherung",
      paragraphs: [
        "Gespeicherte Umrechnungen und der Verlauf bleiben mithilfe von IndexedDB lokal in Ihrem Browser. Sie werden nicht auf FoxiFile-Server hochgeladen."
      ]
    }
  ]
};

export default content;