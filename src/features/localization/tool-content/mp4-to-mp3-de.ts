import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "MP4 online in MP3 umwandeln",
    "intro":  "Extrahiere Audio aus MP4-Videos und speichere es als MP3-Datei. Wandle Videos einzeln oder mehrere Dateien direkt im Browser um.",
    "sections":  [
                     {
                         "heading":  "Audio aus MP4-Videos extrahieren",
                         "paragraphs":  [
                                            "Der Konverter verwendet FFmpeg WebAssembly, um die erste Audiospur eines MP4-Videos zu extrahieren und als MP3 zu codieren. Videos ohne unterstützte Audiospur können nicht umgewandelt werden."
                                        ]
                     },
                     {
                         "heading":  "So wandelst du MP4 in MP3 um",
                         "bullets":  [
                                         "Lade eine oder mehrere MP4-Videodateien hoch.",
                                         "Sieh dir bei Bedarf eine Vorschau des ausgewählten Videos an.",
                                         "Wandle ein Video einzeln um oder starte die Umwandlung aller Videos.",
                                         "Lade jede MP3-Datei einzeln oder bei mehreren Videos ein ZIP-Archiv herunter."
                                     ]
                     },
                     {
                         "heading":  "Audioqualität und Dateigrenzen",
                         "paragraphs":  [
                                            "Die MP3-Codierung verwendet die Qualitätseinstellung des Konverters. Jede MP4-Eingabedatei darf maximal 250 MB groß sein. Die Umwandlung erfordert einen Browser mit Unterstützung für Web Workers und WebAssembly."
                                        ]
                     },
                     {
                         "heading":  "Mehrere Videos umwandeln",
                         "paragraphs":  [
                                            "Mehrere Videos werden nacheinander umgewandelt. Bei der gemeinsamen Verarbeitung mehrerer Videos werden erfolgreich erstellte MP3-Dateien in einem ZIP-Archiv gesammelt. Fehler werden für jede Datei einzeln angezeigt."
                                        ]
                     },
                     {
                         "heading":  "Datenschutz",
                         "paragraphs":  [
                                            "Deine Dateien werden lokal in deinem Browser verarbeitet und nicht hochgeladen. Die Umwandlung läuft mithilfe von WebAssembly direkt im Browser."
                                        ]
                     }
                 ]
};

export default content;
