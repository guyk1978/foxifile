import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Text-Groß-/Kleinschreibungs-Konverter",
    "intro":  "Wandle Text zwischen gängigen Schreibweisen und Namensformaten für die Programmierung um. Wähle einen Stil aus; das Ergebnis wird automatisch aktualisiert.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Das Tool unterstützt GROSSBUCHSTABEN, Kleinbuchstaben, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case und CONSTANT_CASE."
                                        ],
                         "heading":  "Unterstützte Formate"
                     },
                     {
                         "heading":  "So verwendest du den Konverter",
                         "bullets":  [
                                         "Gib Text ein oder füge ihn in das Eingabefeld ein.",
                                         "Wähle das gewünschte Format aus der Liste.",
                                         "Prüfe das umgewandelte Ergebnis im Ausgabefeld.",
                                         "Kopiere das Ergebnis oder lösche den Text, um neu zu beginnen."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Bei Groß- und Kleinschreibung werden Buchstaben entsprechend geändert, während die Textstruktur soweit passend erhalten bleibt. Namensformate teilen den Text in Wörter und verbinden sie mit der jeweils vorgesehenen Großschreibung oder Trennung."
                                        ],
                         "heading":  "So funktionieren die Umwandlungen"
                     },
                     {
                         "paragraphs":  [
                                            "Dein Text wird lokal im Browser verarbeitet und nicht hochgeladen."
                                        ],
                         "heading":  "Datenschutz"
                     }
                 ]
};

export default content;
