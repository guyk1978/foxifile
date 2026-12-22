import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "KI-Hintergrundentferner",
    "intro":  "Entferne Bildhintergründe mit einem KI-gestützten Tool, das direkt in deinem Browser läuft. Vergleiche das Original mit dem transparenten Ergebnis und lade die fertige PNG-Datei herunter.",
    "sections":  [
                     {
                         "heading":  "Was macht dieses Tool?",
                         "paragraphs":  [
                                            "Das Tool verwendet ein KI-Modell, um das Hauptmotiv eines Bildes zu erkennen und den Hintergrund darum transparent zu machen. Das Ergebnis ist eine PNG-Datei mit Transparenz, die die ursprünglichen Bildabmessungen beibehält."
                                        ]
                     },
                     {
                         "heading":  "Für wen ist es geeignet?",
                         "paragraphs":  [
                                            "Es eignet sich zur Vorbereitung von Produktfotos, Porträts, Grafiken und anderen Bildern für Präsentationen, Websites, Online-Shops, Dokumente und kreative Projekte, bei denen ein transparenter Hintergrund benötigt wird."
                                        ]
                     },
                     {
                         "heading":  "Wie wird es verwendet?",
                         "bullets":  [
                                         "Wähle ein oder mehrere Bilder aus oder ziehe sie in den Upload-Bereich.",
                                         "Wähle ein Bild aus der Galerie aus.",
                                         "Klicke auf Hintergrund entfernen, um die KI-Verarbeitung für dieses Bild zu starten.",
                                         "Vergleiche das Originalbild mit dem Ergebnis mit transparentem Hintergrund.",
                                         "Lade die fertige PNG-Datei oder alle abgeschlossenen Bilder zusammen als ZIP-Archiv herunter."
                                     ]
                     },
                     {
                         "heading":  "Welche Formate und Optionen werden unterstützt?",
                         "bullets":  [
                                         "Eingabe: Bildformate, die dein Browser dekodieren kann. Der Upload-Bereich akzeptiert Bilddateien sowie HEIC/HEIF-Dateiendungen; die tatsächliche Dekodierung hängt jedoch vom Browser ab.",
                                         "Ausgabe: PNG mit transparentem Hintergrund.",
                                         "Das Ergebnis behält die ursprünglichen Bildabmessungen bei.",
                                         "Mehrere Bilder können zur Galerie hinzugefügt werden, die Hintergrundentfernung wird jedoch für jedes Bild einzeln gestartet.",
                                         "Fertige Bilder können einzeln oder gemeinsam als ZIP-Archiv heruntergeladen werden.",
                                         "Das KI-Modell benötigt WebGPU-Unterstützung im Browser. Es gibt keinen automatischen WASM-Fallback."
                                     ]
                     },
                     {
                         "heading":  "Was geschieht mit deinen Dateien?",
                         "paragraphs":  [
                                            "Die Bildverarbeitung erfolgt lokal in deinem Browser mithilfe eines KI-Modells und WebGPU. Deine Bilder werden nicht auf unseren Server hochgeladen. Das Modell analysiert eine Darstellung mit 512 × 512 Pixeln und wendet die geschätzte Transparenzmaske auf die ursprünglichen Bildabmessungen an. Die Ergebnisse können je nach Bild variieren."
                                        ]
                     }
                 ],
    "articleLink":  {
                        "label":  "Anleitung lesen: Bildhintergrund online entfernen",
                        "href":  "/articles/remove-image-background-online/"
                    }
};

export default content;
