import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Leere Seiten aus PDF entfernen",
  intro: "Durchsuchen Sie ein PDF nach vermutlich leeren Seiten, überprüfen Sie die Ergebnisse und entfernen Sie nicht benötigte Seiten. Laden Sie ein neues PDF mit den verbleibenden Seiten herunter.",
  sections: [
    {
      heading: "Was macht das Tool zum Entfernen leerer Seiten?",
      paragraphs: [
        "Dieses Tool scannt die Seiten eines PDFs und schätzt, wie viele sichtbare Inhalte jede Seite enthält. Es erkennt Seiten, die leer erscheinen, kennzeichnet Seiten mit möglicherweise nur wenigen Inhalten und ermöglicht es, ausgewählte Seiten aus einem neuen PDF zu entfernen.",
        "Die Originaldatei wird nicht verändert. Das Tool erstellt ein separates PDF mit den Seiten, die Sie behalten möchten."
      ]
    },
    {
      heading: "Für wen ist dieses Tool geeignet?",
      paragraphs: [
        "Es ist hilfreich, wenn ein PDF unnötige leere Seiten enthält, zum Beispiel nach dem Scannen, Zusammenführen von Dokumenten oder Exportieren von Dateien."
      ],
      bullets: [
        "Studierende, die gescannte Notizen und Lernmaterialien bereinigen möchten.",
        "Berufstätige, die Berichte und Dokumente zum Teilen vorbereiten.",
        "Alle, die vor dem Drucken oder Archivieren eines PDFs leere Seiten entfernen möchten."
      ]
    },
    {
      heading: "So entfernen Sie leere Seiten",
      paragraphs: [
        "Laden Sie ein PDF hoch und warten Sie, bis der Seitenscan abgeschlossen ist. Wählen Sie die automatische Auswahl oder überprüfen Sie die Seiten selbst, bevor Sie das bereinigte Dokument erstellen."
      ],
      bullets: [
        "Im automatischen Modus werden als leer erkannte Seiten zum Entfernen ausgewählt.",
        "Im Prüfmodus können Sie die Seitenminiaturen ansehen und einzelne Seiten auswählen oder abwählen.",
        "Verwenden Sie Alle auswählen oder Alle abwählen, um die Auswahl im Prüfmodus schnell zu ändern.",
        "Öffnen Sie die Vorschau einer Seite, um sie vergrößert anzusehen, den Zoom anzupassen und zwischen Seiten zu wechseln.",
        "Prüfen Sie die ausgewählten Seiten und stellen Sie sicher, dass mindestens eine Seite erhalten bleibt.",
        "Wählen Sie Entfernen und herunterladen, um das bereinigte PDF zu erstellen. Bei Bedarf können Sie das Ergebnis erneut herunterladen."
      ]
    },
    {
      heading: "Erkennung und unterstützte Dateien",
      paragraphs: [
        "Das Tool akzeptiert jeweils eine PDF-Datei. Es analysiert gerenderte Seitenbilder, um den Anteil nicht weißer Inhalte auf jeder Seite zu schätzen. Die Seiten werden als leer, verdächtig oder mit Inhalt eingestuft.",
        "Die automatische Auswahl richtet sich an Seiten, die als leer eingestuft wurden. Als verdächtig eingestufte Seiten werden nicht automatisch ausgewählt und sollten sorgfältig geprüft werden. Die Erkennung basiert auf visuellen Inhalten und kann nicht garantieren, jede leere Seite zu finden oder jede blasse Markierung, helle Gestaltung oder ungewöhnliche Seitenanordnung richtig zu erkennen.",
        "Die Ausgabe ist ein neues PDF aus den beibehaltenen Seiten in ihrer ursprünglichen Reihenfolge. Das Tool entfernt Seiten, ohne den sichtbaren Inhalt der verbleibenden Seiten neu zu schreiben."
      ]
    },
    {
      heading: "Ihre Privatsphäre steht an erster Stelle",
      paragraphs: [
        "Ihr PDF wird lokal in Ihrem Browser gelesen, gescannt und verarbeitet. Das Dokument wird zur Erkennung oder Entfernung leerer Seiten nicht auf den FoxiFile-Server hochgeladen.",
        "Das Original-PDF bleibt unverändert. Laden Sie das neu erstellte PDF herunter, um es auf Ihrem Gerät zu speichern."
      ]
    }
  ]
};

export default content;