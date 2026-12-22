import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Geschwindigkeitsumrechner",
  intro: "Rechnen Sie Geschwindigkeiten zwischen metrischen, imperialen, nautischen und speziellen Einheiten um. Geben Sie einen Wert ein, um sofort die entsprechende Geschwindigkeit zu sehen.",
  sections: [
    {
      heading: "Was ist ein Geschwindigkeitsumrechner?",
      paragraphs: [
        "Ein Geschwindigkeitsumrechner wandelt einen Messwert von einer Einheit in eine andere um, ohne die dargestellte physikalische Geschwindigkeit zu verändern.",
        "Dieses Tool unterstützt Kilometer pro Stunde, Meter pro Sekunde, Meilen pro Stunde, Fuß pro Sekunde, Knoten und Mach."
      ]
    },
    {
      heading: "So rechnen Sie Geschwindigkeiten um",
      bullets: [
        "Geben Sie in einem der Eingabefelder einen nicht negativen Geschwindigkeitswert ein.",
        "Wählen Sie die Ausgangs- und Zieleinheit.",
        "Der entsprechende Wert wird automatisch berechnet.",
        "Mit der Tauschen-Funktion kehren Sie die Umrechnungsrichtung um.",
        "Kopieren Sie das Ergebnis oder den vollständigen Umrechnungsausdruck."
      ]
    },
    {
      heading: "Umrechnungen speichern und wiederfinden",
      paragraphs: [
        "Speichern Sie häufig verwendete Umrechnungen mit einem eigenen Namen und einer Farbe. Sie können Einträge laden, umbenennen, umfärben oder löschen.",
        "Auch der Verlauf der letzten Umrechnungen steht zum schnellen Nachschlagen bereit."
      ]
    },
    {
      heading: "Für wen ist dieses Tool geeignet?",
      paragraphs: [
        "Es eignet sich für Lernende, Fahrer, Reisende, Sportbegeisterte, Seeleute und alle, die Geschwindigkeitsangaben vergleichen möchten."
      ]
    },
    {
      heading: "Datenschutz und Speicherung",
      paragraphs: [
        "Die Umrechnungen werden im Browser berechnet. Gespeicherte Umrechnungen und der Verlauf bleiben lokal im Browser in IndexedDB und werden nicht auf einen Server hochgeladen."
      ]
    }
  ]
};

export default content;