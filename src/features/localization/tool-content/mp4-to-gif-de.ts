import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "MP4 in GIF umwandeln",
    "intro":  "Erstellen Sie animierte GIFs aus MP4-Videos direkt in Ihrem Browser. Wählen Sie den Ausschnitt, die Bildrate und die Ausgabebreite.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Der Konverter verwendet FFmpeg WebAssembly in Ihrem Browser. Zuerst wird eine optimierte Farbpalette erstellt, die anschließend zum Kodieren des GIFs dient."
                                        ],
                         "heading":  "So funktioniert es"
                     },
                     {
                         "heading":  "GIF anpassen",
                         "bullets":  [
                                         "Wählen Sie Startzeit und Dauer des Ausschnitts.",
                                         "Wählen Sie 10, 15 oder 20 Bilder pro Sekunde.",
                                         "Wählen Sie eine Ausgabebreite von 320, 480 oder 640 Pixeln."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Sie können mehrere Videos hinzufügen. Sie werden nacheinander verarbeitet, und erfolgreich erstellte GIFs werden in einer ZIP-Datei gesammelt."
                                        ],
                         "heading":  "Mehrere Dateien"
                     },
                     {
                         "paragraphs":  [
                                            "Dateien werden lokal in Ihrem Browser verarbeitet und nicht hochgeladen. Jede Eingabedatei darf bis zu 250 MB groß sein. Ihr Browser muss Web Workers und WebAssembly unterstützen."
                                        ],
                         "heading":  "Datenschutz und Voraussetzungen"
                     }
                 ]
};

export default content;
