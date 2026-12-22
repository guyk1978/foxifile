import type { ToolContent } from "./types";

const content: ToolContent = {
title: "Energieumrechner",
intro: "Rechne Energiewerte zwischen Joule, Kalorien, Wattstunden, Kilowattstunden und BTU um. Die Ergebnisse werden sofort im Browser aktualisiert.",
sections: [{
bullets: ["Joule (J) und Kilojoule (kJ)", "Kalorie (cal) und Kilokalorie (kcal)", "Wattstunde (Wh) und Kilowattstunde (kWh)", "British thermal unit (BTU)"],
paragraphs: ["Wandle sieben Energieeinheiten aus den Kategorien Metrik und SI, Wärme und Elektrizität um."],
heading: "Verfügbare Einheiten"
}, {
paragraphs: ["Gib einen Wert ein, wähle Ausgangs- und Zieleinheit und lies das Ergebnis ab. Tausche die Einheiten, um die Umrechnungsrichtung umzukehren. Du kannst das Ergebnis oder den Umrechnungsausdruck kopieren."],
heading: "So verwendest du den Umrechner"
}, {
paragraphs: ["Speichere häufig benötigte Umrechnungen mit eigenem Namen und eigener Farbe. Benenne Einträge um, ändere ihre Farbe, lösche sie oder rufe kürzlich verwendete Umrechnungen auf."],
heading: "Umrechnungen speichern"
}, {
paragraphs: ["Die Berechnungen erfolgen in deinem Browser. Gespeicherte Umrechnungen und der Verlauf bleiben im lokalen Browserspeicher und werden nicht hochgeladen."],
heading: "Datenschutz"
}]
};

export default content;