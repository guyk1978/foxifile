import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Bilder online konvertieren",
    "intro":  "Konvertiere Bilder direkt im Browser zwischen WebP, JPEG und PNG. Füge mehrere Bilder hinzu und lade die Ergebnisse einzeln oder gemeinsam als ZIP-Datei herunter.",
    "sections":  [
                     {
                         "heading":  "So konvertierst du Bilder",
                         "bullets":  [
                                         "Lade JPG-, JPEG-, JFIF-, PNG-, WebP-, HEIC- oder HEIF-Bilder hoch.",
                                         "Wähle WebP, JPEG oder PNG als Ausgabeformat.",
                                         "Passe die Qualität für WebP und JPEG an und konvertiere ein Bild oder den gesamten Stapel.",
                                         "Lade einzelne Ergebnisse herunter oder speichere alle Bilder in einer ZIP-Datei."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Für WebP und JPEG lässt sich die Ausgabequalität einstellen. PNG wird ohne Qualitätsregler exportiert. Bei JPEG erhalten transparente Bereiche einen weißen Hintergrund."
                                        ],
                         "heading":  "Formate und Qualität"
                     },
                     {
                         "paragraphs":  [
                                            "Die Bilder behalten ihre ursprünglichen Abmessungen. Pro Seite sind bis zu 32.767 Pixel und insgesamt 100 Millionen Pixel möglich. Die Dateien werden lokal im Browser verarbeitet und nicht hochgeladen."
                                        ],
                         "heading":  "Bildmaße und Datenschutz"
                     }
                 ]
};

export default content;
