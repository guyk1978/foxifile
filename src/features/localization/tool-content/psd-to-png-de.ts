import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "PSD-zu-PNG-Konverter",
    "intro":  "Wandle unterstützte PSD- und PSB-Dateien direkt im Browser in PNG-Bilder um. Die Verarbeitung erfolgt lokal auf deinem Gerät. Das Werkzeug exportiert das zusammengeführte Bild, nicht die bearbeitbaren Photoshop-Ebenen.",
    "sections":  [
                     {
                         "bullets":  [
                                         "Lade eine PSD- oder PSB-Datei hoch.",
                                         "Wandle die unterstützten zusammengeführten Bilddaten um.",
                                         "Lade die PNG-Datei herunter."
                                     ],
                         "paragraphs":  [
                                            "Wähle eine PSD- oder PSB-Datei aus, starte die Umwandlung und lade das erstellte PNG-Bild herunter."
                                        ],
                         "heading":  "PSD in PNG umwandeln"
                     },
                     {
                         "bullets":  [
                                         "Formate: PSD und PSB.",
                                         "Farbmodus: nur RGB.",
                                         "Farbtiefe: 8 Bit pro Kanal.",
                                         "Maximale Dateigröße: 50 MB.",
                                         "Maximale Bildgröße: 12 Millionen Pixel."
                                     ],
                         "paragraphs":  [
                                            "Unterstützt werden RGB-Dateien mit 8 Bit pro Kanal, Dateien bis 50 MB und Bilder bis 12 Millionen Pixel. Einige Dateien können Daten oder Funktionen enthalten, die nicht umgewandelt werden können."
                                        ],
                         "heading":  "Unterstützte Dateien und Grenzen"
                     },
                     {
                         "paragraphs":  [
                                            "Das PNG wird aus den verfügbaren zusammengeführten Bilddaten erstellt. Ebenen bleiben nicht als bearbeitbare Ebenen erhalten; eine vollständige Photoshop-Kompatibilität wird nicht angeboten. Transparenz bleibt erhalten, wenn sie im unterstützten Bild vorhanden ist."
                                        ],
                         "heading":  "Umfang der Umwandlung"
                     }
                 ]
};

export default content;
