import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Bilder online komprimieren",
  intro: "Reduzieren Sie die Dateigröße Ihrer Bilder direkt im Browser. Verarbeiten Sie mehrere Bilder, wählen Sie Format und Qualität, ändern Sie die Abmessungen und versuchen Sie, eine gewünschte Dateigröße zu erreichen.",
  sections: [
    {
      heading: "Funktionen des Bildkomprimierers",
      paragraphs: [
        "Komprimieren Sie Bilder einzeln oder stapelweise. Wählen Sie die automatische WebP-Ausgabe, behalten Sie ein unterstütztes Originalformat bei oder konvertieren Sie in WebP, JPEG oder PNG.",
        "Der Automatikmodus versucht zuerst den WebP-Export und verwendet PNG als Alternative, falls der Browser den Export nicht unterstützt."
      ],
      bullets: [
        "Wählen Sie eine kleinere, ausgewogene oder hohe Qualität oder legen Sie einen Wert zwischen 10 % und 100 % fest.",
        "Legen Sie maximale Breite und Höhe fest, wobei das Seitenverhältnis erhalten bleibt.",
        "Legen Sie eine Zieldateigröße fest und erlauben Sie zusätzliche Verkleinerung, um diese möglichst zu erreichen.",
        "Passen Sie Qualität, Format, Abmessungen und Zielgröße für jedes Bild einzeln an.",
        "Laden Sie Ergebnisse einzeln oder gesammelt als ZIP-Datei herunter."
      ]
    },
    {
      heading: "Bilder komprimieren",
      paragraphs: [
        "Fügen Sie ein oder mehrere Bilder hinzu, wählen Sie Qualität und Ausgabeformat und aktivieren Sie bei Bedarf die Größenänderung oder eine Zieldateigröße. Starten Sie die Komprimierung und laden Sie die fertigen Dateien herunter."
      ],
      bullets: [
        "Verwenden Sie WebP oder JPEG für verlustbehaftete Komprimierung mit einstellbarer Qualität.",
        "Beim PNG-Export wird die Qualitätseinstellung nicht wie bei JPEG oder WebP verwendet.",
        "Bei aktivierter Zielgröße versucht der Komprimierer niedrigere Qualitätsstufen. Eine zusätzliche Verkleinerung kann helfen, garantiert die gewünschte Größe aber nicht."
      ]
    },
    {
      heading: "Datenschutz und Dateiverarbeitung",
      paragraphs: [
        "Das Dekodieren, Ändern der Abmessungen und Kodieren der Bilder erfolgt im Browser. Die Ausgabedateien werden lokal zum Herunterladen erstellt und nicht an einen Konvertierungsserver gesendet."
      ]
    }
  ]
};

export default content;