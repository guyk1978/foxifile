import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Gewichtsumrechner",
  intro: "Wandle Gewichte und Massen zwischen metrischen, imperialen, US-amerikanischen und speziellen Einheiten um. Erhalte sofortige Ergebnisse, speichere häufige Umrechnungen und rufe letzte Berechnungen wieder auf.",
  sections: [
    {
      heading: "Was dieses Tool kann",
      paragraphs: [
        "Wandle zwischen 16 Gewichts- und Masseneinheiten um: von Mikrogramm und Milligramm bis zu Kilogramm, Tonnen, Pfund, Unzen und speziellen Einheiten wie Karat, Grain und Troy-Unzen.",
        "Der Umrechner verwendet die im Tool hinterlegten Einheitsdefinitionen und Umrechnungsfaktoren."
      ]
    },
    {
      heading: "So rechnest du Gewicht um",
      bullets: [
        "Gib einen nicht negativen Zahlenwert ein.",
        "Wähle Ausgangs- und Zieleinheit über die durchsuchbaren Auswahlfelder.",
        "Das Ergebnis wird während der Eingabe aktualisiert.",
        "Tausche die Einheiten oder kopiere das Ergebnis und den Umrechnungsausdruck."
      ]
    },
    {
      heading: "Einheitenkategorien",
      paragraphs: [
        "Durchsuche die Kategorien Metrisch, Imperial und US sowie Spezial. Suche nach dem Namen oder Symbol einer Einheit."
      ]
    },
    {
      heading: "Umrechnungen speichern und erneut verwenden",
      paragraphs: [
        "Speichere häufig benötigte Umrechnungen mit einem eigenen Namen und einer Farbe. Du kannst Einträge laden, umbenennen, umfärben oder löschen.",
        "Letzte Berechnungen werden ebenfalls im Browser gespeichert, bis zu 50 Umrechnungen."
      ]
    },
    {
      heading: "Für wen ist dieses Tool geeignet?",
      paragraphs: [
        "Nützlich für alltägliche Messungen, Kochen, Bildung, Einkäufe, Wissenschaft, Schmuck und andere Aufgaben mit Gewichts- und Masseneinheiten."
      ]
    },
    {
      heading: "Datenschutz und Browserspeicher",
      paragraphs: [
        "Gespeicherte Umrechnungen und letzte Berechnungen werden in IndexedDB im Browser gespeichert. Sie bleiben in diesem Browser und werden im Rahmen der Umrechnung nicht hochgeladen."
      ]
    }
  ]
};

export default content;