import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Winkelumrechner",
  intro: "Wandle Winkel zwischen Grad, Radiant, Gon, Winkelminuten, Winkelsekunden und Umdrehungen um. Bearbeite einen der Werte für eine sofortige Umrechnung und speichere Umrechnungen im Browser.",
  sections: [
    {
      heading: "Winkeleinheiten verstehen",
      paragraphs: [
        "Ein Winkel beschreibt die Drehung zwischen zwei Richtungen. Grad und Radiant werden häufig in Mathematik, Naturwissenschaften und Technik verwendet. Gon teilen eine vollständige Umdrehung in 400 Teile.",
        "Winkelminuten und Winkelsekunden sind kleinere Unterteilungen eines Grades. Ein Grad umfasst 60 Winkelminuten oder 3.600 Winkelsekunden. Eine Umdrehung entspricht einer vollständigen Drehung."
      ]
    },
    {
      heading: "Winkel umrechnen",
      paragraphs: [
        "Gib einen Wert in eines der Felder ein und wähle die Ausgangs- und Zieleinheit. Der andere Wert wird automatisch aktualisiert. Mit dem Tausch der Einheiten kannst du die Umrechnungsrichtung umkehren.",
        "Der Umrechner unterstützt sechs Einheiten: Grad, Radiant, Gon, Winkelminute, Winkelsekunde und Umdrehung. Positive und negative Winkel werden unterstützt."
      ],
      bullets: [
        "360 Grad = 2π Radiant",
        "360 Grad = 400 Gon",
        "360 Grad = 1 Umdrehung",
        "1 Grad = 60 Winkelminuten",
        "1 Grad = 3.600 Winkelsekunden"
      ]
    },
    {
      heading: "Nützliche Funktionen",
      bullets: [
        "Beide Werte können für eine sofortige Umrechnung in beide Richtungen bearbeitet werden.",
        "Einheiten suchen und nach Kategorie filtern.",
        "Ausgewählte Einheiten tauschen.",
        "Den umgerechneten Wert oder den Umrechnungsausdruck kopieren.",
        "Umrechnungen mit eigenem Namen und eigener Farbe speichern.",
        "Gespeicherte Umrechnungen umbenennen, umfärben oder löschen.",
        "Den Verlauf der letzten Umrechnungen anzeigen."
      ]
    },
    {
      heading: "Für wen ist dieser Umrechner geeignet?",
      paragraphs: [
        "Nützlich für Lernende, Lehrkräfte, Ingenieure, Designer, Wissenschaftler und alle, die mit Geometrie, Navigation, Drehungen oder Winkelmessungen arbeiten."
      ]
    },
    {
      heading: "Datenschutz",
      paragraphs: [
        "Umrechnungen, gespeicherte Einträge und der Verlauf werden lokal im Browser verarbeitet. Deine Werte werden nicht an einen Server übertragen."
      ]
    }
  ]
};

export default content;