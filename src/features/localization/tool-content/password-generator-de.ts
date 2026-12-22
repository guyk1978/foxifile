import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Ein sicheres Passwort direkt im Browser erstellen",
  intro: "Erzeuge ein zufälliges Passwort und lege Länge sowie Zeichentypen fest. Die Erstellung erfolgt lokal in deinem Browser, ohne das Passwort an einen Server zu senden.",
  sections: [
    { heading: "Was macht der Passwortgenerator?", paragraphs: ["Das Tool erstellt ein zufälliges Passwort aus den ausgewählten Zeichengruppen. Du kannst Großbuchstaben, Kleinbuchstaben, Zahlen und Symbole kombinieren und das Ergebnis kopieren."] },
    { heading: "Für wen ist das Tool gedacht?", paragraphs: ["Es eignet sich zum Erstellen eines neuen Kontos, zum Ersetzen eines schwachen oder wiederverwendeten Passworts und zum Erzeugen eines eigenen Passworts für eine Website oder App."] },
    { heading: "Wie wird es verwendet?", bullets: ["Wähle eine Länge zwischen 8 und 64 Zeichen.", "Wähle mindestens eine Gruppe: Großbuchstaben, Kleinbuchstaben, Zahlen oder Symbole.", "Optional kannst du leicht verwechselbare Zeichen wie O, 0, l und 1 ausschließen.", "Erzeuge das Passwort und kopiere es über die Kopierfunktion."] },
    { heading: "Zufälligkeit und Passwortstärke", paragraphs: ["Der Generator verwendet die kryptografische Zufallszahlen-API des Browsers sowie eine unverzerrte Auswahl und ein sicheres Mischen. Die Stärkeanzeige schätzt die Entropie anhand der Länge und des Zeichensatzes. Das ist ein theoretischer Schätzwert, keine Sicherheitsprüfung oder Garantie."] },
    { heading: "Dateien und Datenschutz", paragraphs: ["Eine Datei ist nicht erforderlich. Das Passwort wird lokal im Browser erzeugt und nicht auf FoxiFile-Server hochgeladen. Das Kopieren erfordert den Zugriff auf die Zwischenablage. Bewahre das Passwort sicher auf und teile es nicht."] }
  ],
  articleLink: { label: "So erstellst du ein sicheres Passwort", href: "/articles/password-generator-without-uploading/" }
};

export default content;