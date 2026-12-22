import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Zeitumrechner",
  intro: "Rechne Zeitspannen zwischen alltäglichen Einheiten, Kalendereinheiten sowie besonders kleinen oder großen Zeiteinheiten um. Gib einen Wert ein, wähle die Einheiten und erhalte das entsprechende Ergebnis.",
  sections: [
    {
      heading: "Verfügbare Einheiten",
      paragraphs: ["Rechne zwischen Sekunden, Minuten, Stunden, Tagen, Wochen, durchschnittlichen Monaten, durchschnittlichen Jahren, Millisekunden, Mikrosekunden und durchschnittlichen Jahrzehnten um."]
    },
    {
      heading: "So verwendest du den Umrechner",
      bullets: ["Gib einen nicht negativen Wert ein.", "Wähle die Ausgangs- und Zieleinheit.", "Tausche die Einheiten, um die Umrechnungsrichtung umzukehren.", "Speichere nützliche Umrechnungen und lade sie später erneut."]
    },
    {
      heading: "Durchschnittliche Kalendereinheiten verstehen",
      paragraphs: ["Monate, Jahre und Jahrzehnte basieren auf durchschnittlichen gregorianischen Zeitspannen. Sie eignen sich für allgemeine Zeitumrechnungen, entsprechen aber weder der exakten Länge eines bestimmten Kalendermonats noch der Zeit zwischen zwei konkreten Daten."]
    },
    {
      heading: "Gespeicherte Umrechnungen und Verlauf",
      paragraphs: ["Speichere Umrechnungen mit Namen, benenne sie um, ändere ihre Farbe oder lösche sie. Der Umrechner speichert außerdem bis zu 50 zuletzt verwendete Umrechnungen, die erneut geladen werden können."]
    },
    {
      heading: "Deine Daten bleiben im Browser",
      paragraphs: ["Gespeicherte Umrechnungen und der Verlauf werden lokal im Browser mit IndexedDB gespeichert. Sie werden nicht zu FoxiFile hochgeladen."]
    }
  ]
};

export default content;