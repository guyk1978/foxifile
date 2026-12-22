import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Seitenzahlen zu einer PDF hinzufügen",
    "intro":  "Füge allen Seiten einer PDF direkt im Browser einheitliche Seitenzahlen hinzu. Wähle die Position, passe Format und Darstellung an und prüfe die Vorschau vor dem Speichern.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Das Werkzeug fügt jeder Seite eines PDF-Dokuments eine Seitenzahl hinzu. Du kannst Position, Zahlenformat, Startnummer, Schriftgröße und Farbe festlegen."
                                        ],
                         "heading":  "Was macht das Werkzeug zum Hinzufügen von Seitenzahlen?"
                     },
                     {
                         "paragraphs":  [
                                            "Es eignet sich für Berichte, Lernunterlagen, Handbücher, Angebote, Verträge und andere Dokumente, die sich mit nummerierten Seiten leichter lesen und durchsuchen lassen."
                                        ],
                         "heading":  "Für wen ist dieses Werkzeug geeignet?"
                     },
                     {
                         "heading":  "Wie fügt man Seitenzahlen hinzu?",
                         "bullets":  [
                                         "Wähle eine PDF-Datei aus oder ziehe sie in den Upload-Bereich.",
                                         "Wähle eine der sechs Positionen: oben oder unten, links, mittig oder rechts.",
                                         "Wähle ein Nummerierungsformat und lege die Startnummer fest.",
                                         "Passe Schriftgröße und Farbe an.",
                                         "Prüfe die Live-Vorschau und blättere mit den Navigationssteuerungen durch weitere Seiten.",
                                         "Wende die Nummerierung an und speichere die neue PDF."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Es stehen vier Formate zur Verfügung: nur die Zahl (1), Page N, N of total und Page N of total. Als Startnummer ist jede ganze Zahl ab 1 möglich.",
                                            "Die Schriftgröße lässt sich von 8 bis 36 einstellen. Außerdem kannst du die Farbe der Seitenzahlen wählen. Die Positionen sind unten links, unten mittig, unten rechts, oben links, oben mittig und oben rechts.",
                                            "Die Vorschau wird bei Änderungen der Einstellungen aktualisiert. Mit der Seitennavigation kannst du weitere Seiten prüfen. Die Nummerierung wird auf alle Seiten des Dokuments angewendet; ein bestimmter Seitenbereich kann nicht ausgewählt werden."
                                        ],
                         "heading":  "Nummerierungsformate und Darstellung"
                     },
                     {
                         "paragraphs":  [
                                            "Deine PDF wird lokal im Browser verarbeitet und nicht auf einen Server hochgeladen. Das nummerierte Dokument wird als neue PDF gespeichert; die Originaldatei bleibt unverändert."
                                        ],
                         "heading":  "Deine Dateien und Datenschutz"
                     }
                 ]
};

export default content;
