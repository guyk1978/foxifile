import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "PNG-zu-ICO-Konverter",
    "intro":  "Konvertieren Sie ein oder mehrere PNG-Bilder direkt in Ihrem Browser in ICO-Symboldateien. Jede ICO-Datei enthält vier Größen: 16 × 16, 32 × 32, 48 × 48 und 256 × 256 Pixel. Sehen Sie sich Ihre Bilder in der Vorschau an und laden Sie die Symbole einzeln oder gemeinsam als ZIP-Archiv herunter.",
    "sections":  [
                     {
                         "bullets":  [
                                         "Das einzige unterstützte Eingabeformat ist PNG.",
                                         "Jede Datei darf bis zu 50 MB groß sein.",
                                         "Bilder dürfen pro Seite 32.767 Pixel und insgesamt 100 Millionen Pixel nicht überschreiten."
                                     ],
                         "paragraphs":  [
                                            "Laden Sie ein oder mehrere PNG-Bilder hoch oder ziehen Sie sie in den Bereich. Jedes Bild wird in eine eigene ICO-Datei umgewandelt."
                                        ],
                         "heading":  "PNG-Bilder hinzufügen"
                     },
                     {
                         "bullets":  [
                                         "Alle vier Größen werden automatisch erstellt.",
                                         "Die ursprünglichen Bildproportionen bleiben erhalten; das Bild wird auf einer transparenten quadratischen Fläche zentriert.",
                                         "Beim Skalieren wird eine hochwertige Bildglättung verwendet."
                                     ],
                         "paragraphs":  [
                                            "Jede ICO-Datei enthält vier eingebettete PNG-Bilder mit 16 × 16, 32 × 32, 48 × 48 und 256 × 256 Pixeln. Diese Größen eignen sich für gängige Anwendungen, darunter Windows-Anwendungs- und Verknüpfungssymbole."
                                        ],
                         "heading":  "ICO-Symbole in mehreren Größen erstellen"
                     },
                     {
                         "bullets":  [
                                         "Laden Sie jede ICO-Datei einzeln herunter.",
                                         "Laden Sie alle konvertierten Symbole gemeinsam in einem png-to-ico.zip-Archiv herunter.",
                                         "Die erzeugten ICO-Dateien behalten die ursprünglichen PNG-Dateinamen."
                                     ],
                         "paragraphs":  [
                                            "Prüfen Sie jedes hochgeladene Bild und seine ursprünglichen Abmessungen, bevor Sie das erstellte Symbol herunterladen."
                                        ],
                         "heading":  "Vorschau und Download"
                     },
                     {
                         "bullets":  [
                                         "Es werden nur PNG-Bilder akzeptiert.",
                                         "Das Tool erstellt ICO-Dateien und wandelt ICO-Dateien nicht zurück in PNG um."
                                     ],
                         "paragraphs":  [
                                            "Bilder werden mithilfe der Bild- und Canvas-Funktionen des Browsers dekodiert und konvertiert. Ihre Dateien werden lokal in Ihrem Browser verarbeitet und nicht hochgeladen."
                                        ],
                         "heading":  "Datenschutz und lokale Verarbeitung"
                     }
                 ]
};

export default content;
