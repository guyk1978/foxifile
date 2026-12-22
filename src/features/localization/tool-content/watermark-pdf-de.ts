import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Wasserzeichen zu PDF-Dateien hinzufügen",
    "intro":  "Füge einem oder mehreren PDF-Dateien ein Textwasserzeichen hinzu. Passe Text, Aussehen und Position an, wähle die Seiten aus und lade die bearbeiteten Dokumente herunter.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Fügt ausgewählten Seiten deiner PDF-Dateien ein Textwasserzeichen hinzu.",
                                            "Wähle eine Vorlage wie CONFIDENTIAL, DRAFT oder APPROVED oder gib einen eigenen Text ein. Das Wasserzeichen wird als Bild gerendert und in die PDF-Seiten eingebettet."
                                        ],
                         "heading":  "Was dieses Tool macht"
                     },
                     {
                         "paragraphs":  [
                                            "Füge eine oder mehrere PDF-Dateien hinzu. Passwortgeschützte Dateien können durch Eingabe des richtigen Passworts entsperrt werden.",
                                            "Verwende gemeinsame Einstellungen für alle Dateien oder konfiguriere jede Datei einzeln. Passe Text, Position, horizontale und vertikale Platzierung, Schriftgröße, Deckkraft, Farbe und Drehung an.",
                                            "Wähle die zu markierenden Seiten: alle Seiten, einen Seitenbereich, bestimmte Seitenzahlen, gerade oder ungerade Seiten. Prüfe die Vorschau und wende das Wasserzeichen auf alle Dateien oder nur auf die aktive Datei an.",
                                            "Lade jede bearbeitete PDF einzeln herunter oder fasse alle Ergebnisse in einer ZIP-Datei zusammen."
                                        ],
                         "heading":  "So fügst du ein Wasserzeichen hinzu"
                     },
                     {
                         "paragraphs":  [
                                            "Nützlich, um Dokumente als vertraulich, Entwurf oder genehmigt zu kennzeichnen oder einen eigenen Hinweis hinzuzufügen.",
                                            "Mit der Vorschau kannst du die Position vor der Verarbeitung prüfen. Kontrolliere die fertige PDF, damit das Wasserzeichen keine wichtigen Inhalte verdeckt."
                                        ],
                         "heading":  "Für wen ist das geeignet"
                     },
                     {
                         "paragraphs":  [
                                            "Eingabe: PDF-Dateien, einschließlich passwortgeschützter PDFs, wenn das richtige Passwort eingegeben wird.",
                                            "Ausgabe: PDFs mit Wasserzeichen. Mehrere bearbeitete Dateien können gemeinsam als ZIP-Archiv heruntergeladen werden."
                                        ],
                         "heading":  "Unterstütztes Format"
                     },
                     {
                         "paragraphs":  [
                                            "Deine Dateien werden lokal im Browser verarbeitet und nicht hochgeladen.",
                                            "Die Originaldateien werden nicht ersetzt. Das Tool erstellt separate PDF-Dateien zum Herunterladen."
                                        ],
                         "heading":  "Datenschutz"
                     }
                 ]
};

export default content;
