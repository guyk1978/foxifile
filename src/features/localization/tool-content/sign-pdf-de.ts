import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "PDF online unterschreiben",
  intro: "Füge deine handschriftliche Unterschrift zu PDF-Seiten hinzu. Zeichne eine Unterschrift, wähle ihre Farbe, platziere sie im Dokument, passe Größe und Drehung an und lade eine neue PDF-Datei herunter.",
  sections: [
    {
      heading: "Was macht das PDF-Signatur-Tool?",
      paragraphs: [
        "Mit diesem Tool kannst du direkt im Browser eine handschriftliche Unterschrift zeichnen und auf PDF-Seiten platzieren. Du kannst jede eingefügte Unterschrift verschieben, skalieren und drehen, bevor du ein neues Dokument erstellst.",
        "Die Unterschrift wird als Bild in das Dokument eingebettet. Das Tool erstellt keine zertifikatsbasierte digitale Signatur, überprüft nicht deine Identität und bietet keine kryptografische Dokumentauthentifizierung."
      ]
    },
    {
      heading: "Für wen ist dieses Tool geeignet?",
      paragraphs: [
        "Das Tool ist hilfreich, wenn du einem PDF eine sichtbare handschriftliche Unterschrift hinzufügen möchtest, ohne das Dokument auszudrucken und von Hand zu unterschreiben."
      ],
      bullets: [
        "Personen, die Formulare und Dokumente unterschreiben, in denen eine eingefügte handschriftliche Unterschrift akzeptiert wird.",
        "Fachkräfte, die Berichten, Briefen oder Geschäftsdokumenten eine sichtbare Unterschrift hinzufügen möchten.",
        "Alle, die Unterschriften auf bestimmten PDF-Seiten platzieren möchten."
      ]
    },
    {
      heading: "So unterschreibst du ein PDF",
      paragraphs: [
        "Lade ein PDF hoch, zeichne deine Unterschrift und platziere sie auf der Seite. Überprüfe Position und Aussehen und lade anschließend eine neue unterschriebene Kopie herunter."
      ],
      bullets: [
        "Lade eine PDF-Datei hoch, um das Dokument zu öffnen und eine Seitenvorschau anzuzeigen.",
        "Zeichne deine Unterschrift auf der Zeichenfläche. Du kannst den Zeichenbereich vergrößern, eine Farbe auswählen oder die Zeichnung löschen und neu beginnen.",
        "Wähle Unterschrift zur Seite hinzufügen, um sie auf der aktuell angezeigten Seite zu platzieren.",
        "Ziehe eine platzierte Unterschrift an eine andere Position. Mit der Größensteuerung passt du ihre Breite an, mit der Drehsteuerung kannst du sie drehen.",
        "Wechsle zwischen den Seiten, um auch dort Unterschriften hinzuzufügen. Auf einer Seite können mehrere Unterschriften platziert werden.",
        "Wähle Unterschriebenes PDF herunterladen, um eine neue Datei mit der Endung -signed.pdf zu erstellen und herunterzuladen."
      ]
    },
    {
      heading: "Signaturoptionen und unterstützte Dateien",
      paragraphs: [
        "Das Tool verarbeitet jeweils eine PDF-Datei. Unterschriften werden von Hand auf einer Zeichenfläche gezeichnet. Du kannst ihre Farbe wählen, den Zeichenbereich vergrößern und die Zeichnung löschen.",
        "Jede platzierte Unterschrift lässt sich verschieben, auf 15 % bis 65 % der Breite der Seitenvorschau skalieren und um -180 bis 180 Grad drehen. Du kannst die ausgewählte Unterschrift entfernen und mehrere Unterschriften auf verschiedenen Seiten hinzufügen.",
        "Die Unterschrift wird als PNG-Bild in das PDF eingebettet. Zertifikatsbasierte digitale Signaturen, Identitätsprüfung und kryptografische Signaturen werden nicht unterstützt."
      ]
    },
    {
      heading: "Deine Privatsphäre steht an erster Stelle",
      paragraphs: [
        "Dein PDF wird lokal in deinem Browser gelesen und verarbeitet. Das Dokument wird zum Unterschreiben nicht auf den FoxiFile-Server hochgeladen.",
        "Die Originaldatei bleibt unverändert. Es wird eine separate unterschriebene PDF-Datei erstellt, die du herunterladen und auf deinem Gerät speichern kannst."
      ]
    }
  ]
};

export default content;