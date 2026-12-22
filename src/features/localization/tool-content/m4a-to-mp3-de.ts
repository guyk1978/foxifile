import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "M4A in MP3 umwandeln",
    "intro":  "Wandle M4A-Audiodateien direkt im Browser in MP3 um. Höre dir die Originaldatei und das konvertierte Ergebnis vor dem Download an.",
    "sections":  [
                     {
                         "heading":  "So funktioniert die M4A-zu-MP3-Konvertierung",
                         "paragraphs":  [
                                            "Der Konverter verwendet FFmpeg WebAssembly und den MP3-Encoder, um Audiodateien im Browser zu verarbeiten. Füge eine M4A-Datei hinzu, starte die Konvertierung und lade die fertige MP3-Datei herunter."
                                        ]
                     },
                     {
                         "heading":  "Eine oder mehrere Dateien konvertieren",
                         "bullets":  [
                                         "Konvertiere M4A-Dateien einzeln und lade jede MP3 separat herunter.",
                                         "Mehrere Dateien werden nacheinander verarbeitet. Erfolgreiche Ergebnisse werden in einem ZIP-Archiv gesammelt.",
                                         "Höre dir die Originaldatei und die konvertierte MP3 an."
                                     ]
                     },
                     {
                         "heading":  "Dateigröße und Browseranforderungen",
                         "bullets":  [
                                         "Jede Eingabedatei darf bis zu 250 MB groß sein.",
                                         "Dein Browser muss Web Workers und WebAssembly unterstützen.",
                                         "Die Konvertierungsdauer hängt von Dateigröße, Audiolänge und Geräteleistung ab."
                                     ]
                     },
                     {
                         "heading":  "Datenschutz und lokale Verarbeitung",
                         "paragraphs":  [
                                            "Deine Audiodateien werden lokal im Browser verarbeitet und nicht auf einen Server hochgeladen. Die Konvertierung findet auf deinem Gerät statt."
                                        ]
                     }
                 ]
};

export default content;
