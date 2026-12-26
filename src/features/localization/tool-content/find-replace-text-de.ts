import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Text suchen und ersetzen",
  intro: "Finden Sie bestimmten Text in Ihrem Inhalt und ersetzen Sie alle passenden Vorkommen in einem Schritt. Der Originaltext bleibt unverändert und die aktualisierte Version wird separat angezeigt.",
  sections: [
    {
      heading: "So suchen und ersetzen Sie Text",
      bullets: [
        "Fügen Sie Ihren Inhalt in das Feld Originaltext ein oder geben Sie ihn ein.",
        "Geben Sie den Suchtext und den Ersatztext ein.",
        "Legen Sie fest, ob die Groß-/Kleinschreibung beachtet oder nur nach ganzen Wörtern gesucht werden soll.",
        "Prüfen Sie die aktuelle Trefferzahl und wählen Sie Alle ersetzen.",
        "Kopieren Sie das Ergebnis, wenn es fertig ist."
      ]
    },
    {
      heading: "Suchoptionen",
      bullets: [
        "Groß-/Kleinschreibung beachten unterscheidet zwischen Groß- und Kleinbuchstaben.",
        "Nur ganze Wörter verhindert Treffer innerhalb längerer Wörter.",
        "Lassen Sie das Ersatzfeld leer, um gefundene Textstellen zu löschen.",
        "Das Tool führt eine normale Textsuche durch und unterstützt keine regulären Ausdrücke."
      ]
    },
    {
      heading: "Private Textverarbeitung",
      paragraphs: [
        "Ihr Text wird lokal in Ihrem Browser verarbeitet und nicht auf einen Server hochgeladen.",
        "Das Ergebnis wird immer anhand des Originaltexts berechnet. Sie können die Suchoptionen ändern, ohne die Quelle zu verändern."
      ]
    }
  ]
};

export default content;
