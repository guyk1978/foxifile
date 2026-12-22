import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "PDF-Tabellen in Excel umwandeln",
  intro: "Extrahiere auswählbaren Text aus einer PDF-Datei und ordne erkannte Zeilen in einer Excel-Arbeitsmappe an. Jede Seite mit erkannten Zeilen wird zu einem eigenen Tabellenblatt.",
  sections: [
    { heading: "Was macht dieses Tool?", paragraphs: ["Das Tool liest die Textpositionen auf jeder PDF-Seite, gruppiert nahe beieinanderliegende Texte zu Zeilen und exportiert sie in eine XLSX-Datei."] },
    { heading: "Für wen ist es geeignet?", paragraphs: ["Es eignet sich für PDFs mit auswählbarem Text in einfachen Zeilen oder Tabellen, die du in Excel weiterbearbeiten möchtest."] },
    { heading: "Wie funktioniert es?", bullets: ["Lade eine PDF-Datei hoch.", "Prüfe die Seiten, auf denen Zeilen erkannt wurden, und öffne bei Bedarf eine Vorschau.", "Exportiere die extrahierten Daten als Excel-Arbeitsmappe."] },
    { heading: "Formate und Einschränkungen", paragraphs: ["Eingabe: PDF. Ausgabe: XLSX. Jede Seite mit erkannten Zeilen wird zu einem eigenen Tabellenblatt. Die Erkennung basiert auf Textpositionen; komplexe Layouts werden daher möglicherweise nicht genau rekonstruiert. Gescannte PDFs ohne auswählbaren Text und passwortgeschützte PDFs werden nicht unterstützt."] },
    { heading: "Dateien und Datenschutz", paragraphs: ["Deine PDF-Datei wird lokal im Browser verarbeitet und nicht auf FoxiFile-Server hochgeladen."] }
  ]
};

export default content;