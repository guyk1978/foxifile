import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "PDF mit Passwort schützen",
  intro: "Schütze deine PDF-Dateien mit einem Passwort und AES-256-Verschlüsselung. Lege ein Passwort fest, bestätige es, prüfe seine Stärke und lade eine neue verschlüsselte PDF-Datei herunter.",
  sections: [
    {
      heading: "Was macht das PDF-Schutz-Tool?",
      paragraphs: [
        "PDF schützen fügt PDF-Dokumenten einen passwortbasierten Verschlüsselungsschutz hinzu. Zum Öffnen der geschützten Datei wird das festgelegte Passwort benötigt.",
        "Das Tool verwendet AES-256-Verschlüsselung und überprüft die verschlüsselte Datei, bevor sie zum Download bereitgestellt wird."
      ]
    },
    {
      heading: "Für wen ist dieses Tool geeignet?",
      paragraphs: [
        "Das Tool ist hilfreich, wenn du PDF-Dokumente mit einem zusätzlichen Passwortschutz teilen oder speichern möchtest."
      ],
      bullets: [
        "Für Personen, die Dokumente teilen und den Zugriff auf Personen mit dem Passwort beschränken möchten.",
        "Für Fachleute, die Berichte, Geschäftsdokumente und andere PDF-Dateien schützen.",
        "Für alle, die eine PDF-Datei vor dem Versenden oder Speichern schützen möchten."
      ]
    },
    {
      heading: "So schützt du eine PDF-Datei",
      paragraphs: [
        "Lade eine oder mehrere PDF-Dateien hoch, lege für jede Datei ein Passwort fest und lade die geschützten Kopien herunter."
      ],
      bullets: [
        "Lade deine PDF-Dateien hoch oder ziehe sie in den Upload-Bereich. Mehrere Dateien sind möglich.",
        "Wähle eine Datei aus der Liste aus, um ihre Schutzeinstellungen zu öffnen.",
        "Gib ein Passwort mit mindestens 6 Zeichen ein und wiederhole es zur Bestätigung.",
        "Prüfe die Anzeige der Passwortstärke und wähle ein starkes, einzigartiges Passwort.",
        "Wähle Protect PDF und warte, bis die Verschlüsselung und Überprüfung abgeschlossen sind.",
        "Wähle Download protected PDF, um die neue Datei zu speichern. Wiederhole den Vorgang für jede Datei."
      ]
    },
    {
      heading: "Passwort- und Verschlüsselungsoptionen",
      paragraphs: [
        "Jede PDF-Datei hat eigene Passworteinstellungen. Du kannst die Passwortfelder ein- oder ausblenden und während der Eingabe die Passwortstärke sehen.",
        "Das Passwort muss mindestens 6 Zeichen lang sein und beide Eingaben müssen übereinstimmen. Das Tool verwendet AES-256-Verschlüsselung (AESv3) und überprüft das Ergebnis vor der Erfolgsmeldung.",
        "Bereits verschlüsselte oder passwortgeschützte PDF-Dateien werden nicht unterstützt. Lade stattdessen eine ungeschützte PDF-Datei hoch."
      ]
    },
    {
      heading: "Deine Privatsphäre ist wichtig",
      paragraphs: [
        "Deine PDF-Dateien werden lokal in deinem Browser verarbeitet und zum Schutz nicht auf den FoxiFile-Server hochgeladen.",
        "Die Originaldateien bleiben unverändert. Für den Download wird eine separate verschlüsselte PDF-Datei erstellt. Bewahre dein Passwort sicher auf: Du benötigst es, um die geschützte Datei zu öffnen."
      ]
    }
  ]
};

export default content;