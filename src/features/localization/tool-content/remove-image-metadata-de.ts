import type { ToolContent } from "./types";

const content: ToolContent = {
    "title": "Bildmetadaten online entfernen",
    "intro": "Entferne eingebettete Metadaten, indem du neue Bildkopien direkt im Browser erstellst. Verarbeite mehrere Bilder und lade sie einzeln oder als ZIP-Datei herunter.",
    "sections": [
        {
            "heading": "So funktioniert das Entfernen von Metadaten",
            "paragraphs": [
                "Das Tool zeichnet jedes Bild auf einer neuen Canvas-Fläche neu und exportiert eine frische Bilddatei. Dadurch werden eingebettete Metadaten entfernt, die beim Export nicht übernommen werden, beispielsweise übliche EXIF-Informationen."
            ]
        },
        {
            "heading": "Mehrere Bilder hinzufügen und verarbeiten",
            "bullets": [
                "Füge JPEG-, PNG-, WebP-, HEIC- oder HEIF-Bilder hinzu.",
                "Verarbeite Bilder einzeln oder mehrere Dateien in einer Sitzung.",
                "Lade jedes bearbeitete Bild einzeln herunter oder fasse die Ergebnisse in einer ZIP-Datei zusammen."
            ]
        },
        {
            "heading": "Ausgabeformate und Bildqualität",
            "paragraphs": [
                "JPEG-, PNG- und WebP-Bilder werden jeweils im entsprechenden Format exportiert. HEIC- und HEIF-Dateien werden in PNG umgewandelt. Die erneute Codierung kann die Dateigröße oder Bildeigenschaften verändern. Bewahre deshalb die Originaldateien auf, wenn du unveränderte Kopien benötigst."
            ]
        },
        {
            "heading": "Private Verarbeitung im Browser",
            "paragraphs": [
                "Deine Bilder werden lokal im Browser verarbeitet und nicht hochgeladen. Das Tool erstellt neue Bilddateien, ohne deine Fotos an einen Server zu senden."
            ]
        }
    ]
};

export default content;