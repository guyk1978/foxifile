import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Leistungsumrechner",
    "intro":  "Rechne zwischen Watt, Kilowatt, Megawatt, Pferdestärken, BTU pro Stunde und Kilovoltampere um.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Rechne zwischen W, kW, MW, hp, BTU/h und kVA um. Die Einheiten sind in Metrisch und SI, Imperial und USA sowie Elektrisch gruppiert."
                                        ],
                         "heading":  "Unterstützte Einheiten"
                     },
                     {
                         "paragraphs":  [
                                            "Gib einen nicht negativen Wert ein und wähle Quell- und Zieleinheit. Suche nach einer Einheit oder filtere nach Kategorie. Das Ergebnis wird während der Eingabe aktualisiert. Tausche die Einheiten oder kopiere das Ergebnis beziehungsweise den vollständigen Ausdruck."
                                        ],
                         "heading":  "Leistung umrechnen"
                     },
                     {
                         "paragraphs":  [
                                            "kVA bezeichnet die Scheinleistung, kW die Wirkleistung. Für die Umrechnung zwischen kVA und Einheiten der Wirkleistung ist ein Leistungsfaktor zwischen 0,01 und 1,00 erforderlich. Umrechnungen ohne kVA verwenden Standardfaktoren."
                                        ],
                         "heading":  "kVA und Leistungsfaktor"
                     },
                     {
                         "paragraphs":  [
                                            "Speichere Umrechnungen mit eigenem Namen und eigener Farbe. Du kannst sie umbenennen, ihre Farbe ändern, sie löschen und zuletzt verwendete Umrechnungen erneut laden."
                                        ],
                         "heading":  "Gespeicherte Umrechnungen und Verlauf"
                     },
                     {
                         "paragraphs":  [
                                            "Die Berechnungen erfolgen im Browser. Gespeicherte Umrechnungen und der Verlauf bleiben lokal in IndexedDB und werden nicht zu FoxiFile hochgeladen."
                                        ],
                         "heading":  "Datenschutz und lokale Speicherung"
                     }
                 ]
};

export default content;
