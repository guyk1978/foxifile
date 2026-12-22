import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Frequenzumrechner",
  intro: "Rechne Frequenzwerte zwischen Hertz, Kilohertz, Megahertz, Gigahertz, Terahertz und Umdrehungen pro Minute um. Das Ergebnis wird sofort aktualisiert, wenn du einen Wert eingibst oder die Einheiten änderst.",
  sections: [
    {
      heading: "Was dieser Frequenzumrechner macht",
      paragraphs: [
        "Die Frequenz gibt an, wie oft ein wiederkehrendes Ereignis pro Sekunde auftritt. Dieses Tool rechnet zwischen gebräuchlichen SI-Einheiten, Hochfrequenzeinheiten aus Funk und Kommunikation sowie der Drehzahl in Umdrehungen pro Minute (RPM) um."
      ],
      bullets: [
        "Hertz (Hz) und Kilohertz (kHz)",
        "Megahertz (MHz), Gigahertz (GHz) und Terahertz (THz)",
        "Umdrehungen pro Minute (RPM)"
      ]
    },
    {
      heading: "So rechnest du Frequenzen um",
      paragraphs: [
        "Gib eine nicht negative Zahl ein, wähle die Ausgangs- und Zieleinheit, und der umgerechnete Wert erscheint automatisch. Du kannst auch das Ergebnis direkt bearbeiten, die Einheiten tauschen oder die Einheitenliste durchsuchen und filtern."
      ],
      bullets: [
        "1 kHz = 1.000 Hz",
        "1 MHz = 1.000.000 Hz",
        "1 GHz = 1.000.000.000 Hz",
        "1 RPM = 1/60 Hz"
      ]
    },
    {
      heading: "RPM und Hertz verstehen",
      paragraphs: [
        "RPM beschreibt vollständige Umdrehungen pro Minute, während Hertz Zyklen pro Sekunde angibt. Eine Umdrehung pro Minute entspricht 1/60 eines Zyklus pro Sekunde. Die Umrechnung setzt einen Zyklus pro Umdrehung voraus."
      ]
    },
    {
      heading: "Umrechnungen speichern und Verlauf nutzen",
      paragraphs: [
        "Speichere häufig verwendete Umrechnungen mit einem eigenen Namen und einer Farbe. Du kannst gespeicherte Umrechnungen laden, umbenennen, umfärben oder löschen. Auch kürzlich ausgeführte Berechnungen lassen sich erneut laden."
      ]
    },
    {
      heading: "Datenschutz",
      paragraphs: [
        "Die Frequenzumrechnungen werden lokal in deinem Browser berechnet. Gespeicherte Umrechnungen und der Verlauf bleiben in deinem Browser und werden nicht auf einen Server hochgeladen."
      ]
    }
  ]
};

export default content;