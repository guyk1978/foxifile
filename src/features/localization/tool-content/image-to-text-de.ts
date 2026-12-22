import type { ToolContent } from "./types";
const content: ToolContent = {
    title: "Bilder online in Text umwandeln",
    intro: "Extrahiere mit OCR bearbeitbaren Text aus Bildern. Erkenne Text in 11 Sprachen, überprüfe das Ergebnis und kopiere es oder lade TXT-Dateien herunter.",
    sections: [
        { heading: "So funktioniert die OCR-Texterkennung", paragraphs: ["Die optische Zeichenerkennung (OCR) analysiert das Bild und identifiziert Zeichen und Wörter. Das Tool verwendet Tesseract OCR in deinem Browser und lädt Engine und Sprachdaten aus den FoxiFile-App-Dateien."] },
        { heading: "Bilder hinzufügen und Sprachen auswählen", bullets: ["Lade JPG-, JPEG-, PNG-, WebP-, BMP-, HEIC- oder HEIF-Bilder hoch.", "Wähle aus 11 Sprachen: Englisch, Hebräisch, Arabisch, Spanisch, Französisch, Deutsch, Italienisch, Portugiesisch, Russisch, vereinfachtes Chinesisch und Japanisch.", "Verarbeite mehrere Bilder in einer Sitzung und erhalte für jedes Bild einen eigenen Text."] },
        { heading: "Text überprüfen, kopieren und herunterladen", bullets: ["Überprüfe und bearbeite den erkannten Text.", "Kopiere das Ergebnis in die Zwischenablage.", "Lade ein Ergebnis als TXT oder mehrere Ergebnisse als ZIP-Datei herunter."] },
        { heading: "Grenzen und Erkennungsgenauigkeit", paragraphs: ["Jedes Bild darf bis zu 40 MB groß sein und 100 Megapixel umfassen. Für OCR wird das Bild bei Bedarf verkleinert, um die Verarbeitungsgrenzen einzuhalten.", "Die Genauigkeit hängt von Auflösung, Schärfe, Kontrast, Ausrichtung und Sprache ab. Handschrift, ungewöhnliche Schriftarten, komplexe Layouts und Bilder mit geringer Qualität können Fehler verursachen. Überprüfe das Ergebnis immer; OCR garantiert keine fehlerfreie Transkription."] },
        { heading: "Private Verarbeitung im Browser", paragraphs: ["Die Bilderkennung läuft in deinem Browser. Bilder werden nicht auf einen FoxiFile-Verarbeitungsserver hochgeladen. OCR-Engine und Sprachdaten werden aus App-Dateien geladen und können im Browser-Cache gespeichert werden."] }
    ]
};
export default content;