import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Eine beschädigte PDF-Datei reparieren",
  intro: "Repair PDF von FoxiFile versucht, die interne Struktur einer beschädigten PDF-Datei direkt im Browser wiederherzustellen. Anschließend wird geprüft, ob sich die neu geschriebene Datei öffnen lässt und die ursprüngliche Seitenzahl beibehält.",
  sections: [
    {
      heading: "Was macht das PDF-Reparaturtool?",
      paragraphs: [
        "Das Tool versucht, strukturelle Probleme einer PDF-Datei zu beheben, indem es das Dokument lädt und seine interne Struktur neu schreibt.",
        "Danach versucht es, die neue Datei erneut zu öffnen und prüft, ob die Seitenzahl mit dem Original übereinstimmt. Wenn diese Prüfungen erfolgreich sind, kannst du eine separate reparierte Kopie herunterladen.",
        "Das Verfahren garantiert weder die Reparatur jeder beschädigten Datei noch die Wiederherstellung verlorener Inhalte."
      ]
    },
    {
      heading: "Für wen ist dieses Tool geeignet?",
      paragraphs: [
        "Das Tool ist hilfreich, wenn sich eine PDF-Datei nicht richtig öffnen lässt oder strukturelle Probleme zu haben scheint, die ihre Verarbeitung durch einen PDF-Reader verhindern.",
        "Du kannst es ausprobieren, wenn du eine beschädigte PDF-Datei hast und prüfen möchtest, ob sich ihre Struktur erfolgreich neu schreiben lässt.",
        "Es ist keine garantierte Wiederherstellungslösung für stark beschädigte Dateien, fehlende Seiten oder verlorene Texte und Bilder."
      ]
    },
    {
      heading: "So reparierst du eine PDF-Datei",
      bullets: [
        "Wähle eine PDF-Datei von deinem Gerät aus oder ziehe sie in den Upload-Bereich.",
        "Prüfe die ausgewählte Datei und starte die Reparatur.",
        "Warte, während das Tool versucht, das Dokument zu laden und neu zu schreiben.",
        "Das Tool versucht, die reparierte PDF-Datei erneut zu öffnen und ihre Seitenzahl mit dem Original zu vergleichen.",
        "Wenn die Prüfung erfolgreich ist, lade die neue Datei mit der Endung _repaired.pdf herunter."
      ]
    },
    {
      heading: "Unterstützte Formate und Einschränkungen",
      paragraphs: [
        "Das Tool akzeptiert jeweils eine PDF-Datei und erstellt eine reparierte PDF-Datei. Eine Seitenauswahl oder weitere Reparatureinstellungen gibt es nicht.",
        "Verschlüsselte oder passwortgeschützte PDFs werden nicht unterstützt. Das Tool umgeht keine Passwörter und entfernt keine Verschlüsselung.",
        "Eine erfolgreiche Prüfung bestätigt, dass sich die neu geschriebene Datei erneut öffnen lässt und dieselbe Seitenzahl hat. Sie bestätigt nicht, dass alle Texte, Bilder, Schriftarten und Layoutdetails unverändert sind.",
        "Stark beschädigte Dateien und fehlende Inhalte lassen sich möglicherweise nicht wiederherstellen. Das erneute Schreiben einer PDF-Datei kann außerdem vorhandene digitale Signaturen ungültig machen."
      ]
    },
    {
      heading: "Deine Dateien und Datenschutz",
      paragraphs: [
        "Die PDF-Datei wird lokal in deinem Browser verarbeitet. Sie wird zur Reparatur nicht auf den FoxiFile-Server hochgeladen.",
        "Das reparierte Dokument wird im Browser erstellt und als separate Datei heruntergeladen. Die ursprüngliche PDF-Datei bleibt unverändert.",
        "Erstelle eine Sicherung wichtiger Dokumente und überprüfe die reparierte Datei, bevor du dich darauf verlässt, insbesondere bei wichtigen oder signierten Dokumenten."
      ]
    }
  ],
  articleLink: {
    label: "Die vollständige Anleitung zur PDF-Reparatur lesen",
    href: "/articles/repair-pdf-without-uploading/"
  }
};

export default content;