import type { ToolContent } from "./types";

export default {
    "title":  "Über den Bildvergrößerer",
    "intro":  "Vergrößern Sie Bilder mit einem KI-Modell direkt in Ihrem Browser um den Faktor 4. Die Verarbeitung erfolgt lokal und Sie können das Ausgabeformat auswählen.",
    "articleLink":  {
                        "href":  "/articles/how-to-upscale-an-image/",
                        "label":  "Den vollständigen Leitfaden zur Bildvergrößerung lesen"
                    },
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Das Tool vervierfacht mithilfe eines KI-Modells die Breite und Höhe eines Bildes. Für größere Abmessungen wird das Bild in kleinere Bereiche aufgeteilt verarbeitet."
                                        ],
                         "heading":  "Was macht der Bildvergrößerer?"
                     },
                     {
                         "paragraphs":  [
                                            "Es eignet sich, wenn Sie eine größere Version eines Fotos, einer Grafik oder eines anderen Bildes für ein Projekt, eine Präsentation, eine Website oder den persönlichen Gebrauch benötigen. Das Ergebnis hängt vom Originalbild und vom Modell ab; fehlende Details können nicht garantiert wiederhergestellt werden."
                                        ],
                         "heading":  "Für wen ist dieses Tool geeignet?"
                     },
                     {
                         "heading":  "So vergrößern Sie ein Bild",
                         "bullets":  [
                                         "Wählen Sie eine oder mehrere Bilddateien aus oder ziehen Sie sie in den Upload-Bereich.",
                                         "Wählen Sie für jede Ausgabe PNG, WebP oder JPEG.",
                                         "Starten Sie die Vergrößerung und verfolgen Sie den Fortschritt.",
                                         "Sehen Sie sich das Ergebnis an und laden Sie einzelne Bilder oder den gesamten Stapel als ZIP-Datei herunter."
                                     ]
                     },
                     {
                         "heading":  "Unterstützte Formate und Optionen",
                         "bullets":  [
                                         "Eingabe: vom Browser unterstützte Bildformate sowie HEIC und HEIF, die vor der Verarbeitung in PNG umgewandelt werden.",
                                         "Ausgabe: PNG, WebP oder JPEG. PNG und WebP behalten Transparenz bei; transparente Bereiche werden bei JPEG weiß dargestellt.",
                                         "Der Vergrößerungsfaktor ist fest auf 4× eingestellt.",
                                         "Das Ausgabebild ist auf 24 Millionen Pixel und 32.767 Pixel pro Dimension begrenzt."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Bilder werden lokal in Ihrem Browser verarbeitet und nicht auf unsere Server hochgeladen. Das KI-Modell und die Laufzeitressourcen werden im Browser von FoxiFile geladen. Ihre Originaldateien bleiben auf Ihrem Gerät."
                                        ],
                         "heading":  "Ihre Privatsphäre steht an erster Stelle"
                     }
                 ]
} satisfies ToolContent;