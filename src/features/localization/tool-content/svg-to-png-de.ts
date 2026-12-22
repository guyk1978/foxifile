import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "SVG-zu-PNG-Konverter",
    "intro":  "Konvertieren Sie eine oder mehrere SVG-Vektordateien direkt in Ihrem Browser in PNG-Bilder. Behalten Sie die Originalabmessungen bei oder legen Sie eigene Maße fest, wählen Sie einen transparenten oder einfarbigen Hintergrund, prüfen Sie die Vorschau und laden Sie einzelne Bilder oder ein ZIP-Archiv herunter.",
    "sections":  [
                     {
                         "bullets":  [
                                         "Das unterstützte Eingabeformat ist SVG.",
                                         "Die Abmessungen werden anhand von width, height oder viewBox erkannt. Falls keine Angaben vorhanden sind, werden standardmäßig 512 × 512 Pixel verwendet."
                                     ],
                         "paragraphs":  [
                                            "Laden Sie eine oder mehrere SVG-Dateien hoch oder ziehen Sie sie in den Bereich. Unterstützt werden Dateien bis zu 10 MB pro Datei. Für jede Datei wird ein eigenes PNG-Bild erstellt."
                                        ],
                         "heading":  "SVG-Dateien hinzufügen"
                     },
                     {
                         "bullets":  [
                                         "Breite und Höhe können unabhängig voneinander festgelegt werden.",
                                         "Jede Seite darf bis zu 32.767 Pixel groß sein.",
                                         "Die maximale Ausgabefläche beträgt 100 Millionen Pixel."
                                     ],
                         "paragraphs":  [
                                            "Standardmäßig verwendet jedes PNG die im ursprünglichen SVG erkannten Abmessungen. Aktivieren Sie die benutzerdefinierte Größe, um Breite und Höhe festzulegen."
                                        ],
                         "heading":  "Ausgabeabmessungen festlegen"
                     },
                     {
                         "paragraphs":  [
                                            "Wählen Sie einen transparenten Hintergrund, um die Transparenz beizubehalten, oder deaktivieren Sie diese Option und legen Sie eine einfarbige Hintergrundfarbe fest."
                                        ],
                         "heading":  "Hintergrund festlegen"
                     },
                     {
                         "bullets":  [
                                         "Einzeldownloads behalten den ursprünglichen Dateinamen mit der Endung .png.",
                                         "Laden Sie alle Ergebnisse in einem svg-to-png.zip-Archiv herunter."
                                     ],
                         "paragraphs":  [
                                            "Der Konverter erstellt PNG-Vorschauen und zeigt die Ausgabeabmessungen an. Laden Sie jedes Bild einzeln oder alle konvertierten Bilder gemeinsam herunter."
                                        ],
                         "heading":  "Vorschau und Download"
                     },
                     {
                         "bullets":  [
                                         "Ihre Dateien werden lokal in Ihrem Browser verarbeitet und nicht hochgeladen.",
                                         "Sehr große Ausgabemaße können die unterstützten Seiten- oder Pixelgrenzen überschreiten."
                                     ],
                         "paragraphs":  [
                                            "SVG-Inhalte werden vor dem Rendern bereinigt. Nicht unterstützte Elemente, Ereignishandler, Stile und unsichere externe Verweise werden entfernt. Einige erweiterte SVG-Funktionen können im PNG daher anders aussehen."
                                        ],
                         "heading":  "SVG-Verarbeitung und Datenschutz"
                     }
                 ]
};

export default content;
