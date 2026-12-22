import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Bilder online skalieren",
    "intro":  "Skaliere ein Bild oder mehrere Bilder direkt im Browser. Lege genaue Pixelmaße oder einen Prozentsatz fest, wähle ein Ausgabeformat und lade die bearbeiteten Bilder herunter.",
    "sections":  [
                     {
                         "heading":  "Bilder skalieren",
                         "bullets":  [
                                         "Füge ein oder mehrere Bilder zum Arbeitsbereich hinzu.",
                                         "Lege Breite und Höhe in Pixeln fest oder wähle einen Prozentsatz.",
                                         "Behalte das Seitenverhältnis bei, um Verzerrungen zu vermeiden.",
                                         "Wähle WebP, JPEG oder PNG und passe die Qualität für WebP oder JPEG an.",
                                         "Lade die Ergebnisse einzeln oder gemeinsam als ZIP-Datei herunter."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Für WebP und JPEG lässt sich die Ausgabequalität einstellen. PNG wird ohne Qualitätseinstellung exportiert. Bei der Umwandlung in JPEG werden transparente Bereiche weiß ausgefüllt."
                                        ],
                         "heading":  "Formate und Qualität"
                     },
                     {
                         "paragraphs":  [
                                            "Jede Ausgabedimension muss zwischen 1 und 32.767 Pixeln liegen. Das Bild darf insgesamt 100 Millionen Pixel nicht überschreiten. HEIC- und HEIF-Dateien hängen von der Browserunterstützung ab. Die Bilder werden lokal im Browser verarbeitet und nicht hochgeladen."
                                        ],
                         "heading":  "Grenzen und Datenschutz"
                     }
                 ]
};

export default content;
