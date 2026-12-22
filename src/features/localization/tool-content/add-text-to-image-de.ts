import type { ToolContent } from "./types";

const content: ToolContent = {
    title: "Text zu Bildern hinzufügen",
    intro: "Füge deinen Bildern eigenen Text hinzu. Erstelle und bearbeite mehrere Textebenen, passe ihr Aussehen und ihre Position an und exportiere deine fertigen Bilder.",
    sections: [
        {
            heading: "Textebenen hinzufügen und anordnen",
            bullets: [
                "Füge mehrere Textebenen hinzu, wähle sie aus, dupliziere oder lösche sie.",
                "Verschiebe, skaliere und drehe Text direkt in der Vorschau.",
                "Ändere die Reihenfolge der Ebenen und verwende Rückgängig und Wiederholen."
            ]
        },
        {
            heading: "Darstellung anpassen",
            paragraphs: [
                "Bearbeite den Text und wähle Schriftart, Größe, Farbe, Ausrichtung und Deckkraft. Verwende Fettdruck, Kursivschrift und Unterstreichung.",
                "Sieh dir Änderungen während der Bearbeitung an. Bearbeite mehrere Bilder in einer Sitzung und passe den Text für jedes Bild einzeln an."
            ]
        },
        {
            heading: "Bilder exportieren",
            paragraphs: [
                "Lade bearbeitete Bilder als PNG, JPG oder WebP herunter. Für JPG und WebP kannst du die Ausgabequalität anpassen.",
                "Wenn du mehrere Bilder bearbeitest, kannst du alle Ergebnisse gemeinsam als ZIP-Datei herunterladen."
            ]
        },
        {
            heading: "Private Verarbeitung im Browser",
            paragraphs: [
                "Deine Bilder werden lokal in deinem Browser verarbeitet und nicht hochgeladen. Unterstützt werden JPEG, PNG, WebP, BMP, HEIC und HEIF."
            ]
        }
    ]
};

export default content;