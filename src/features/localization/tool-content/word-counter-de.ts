import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Wortzähler",
    "intro":  "Analysiere Texte mit Wort- und Zeichenzählung, Satz- und Absatzstatistiken sowie geschätzter Lese- und Sprechzeit.",
    "sections":  [
                     {
                         "heading":  "Was du messen kannst",
                         "bullets":  [
                                         "Wörter und Zeichen, mit und ohne Leerzeichen.",
                                         "Sätze, Absätze und Zeilen.",
                                         "Geschätzte Lese- und Sprechzeit.",
                                         "Durchschnittliche Wörter pro Satz und durchschnittliche Wortlänge."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Gib Text in den Editor ein oder füge ihn ein. Die Statistiken werden automatisch aktualisiert.",
                                            "Mit Einfügen übernimmst du Text aus der Zwischenablage, mit Kopieren kopierst du den Text und mit Löschen leerst du den Editor."
                                        ],
                         "heading":  "So verwendest du das Tool"
                     },
                     {
                         "paragraphs":  [
                                            "Die Zeiten basieren auf der Textlänge und den festgelegten Durchschnittswerten. Die tatsächliche Dauer hängt vom individuellen Tempo ab."
                                        ],
                         "heading":  "Die Schätzungen verstehen"
                     },
                     {
                         "paragraphs":  [
                                            "Die Textanalyse erfolgt in deinem Browser. Der Text wird nicht auf einen Server hochgeladen."
                                        ],
                         "heading":  "Datenschutz"
                     }
                 ]
};

export default content;
