import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Ausgewählte PDF-Seiten schützen",
  intro: "Wählen Sie die Seiten aus, die Sie schützen möchten, legen Sie ein gemeinsames Passwort für diese Seiten fest und erstellen Sie ein FoxiFile-Archiv im Format .foxipdf. Später können Sie die Seiten anzeigen oder das Dokument nach dem Entsperren der geschützten Seiten als normales PDF wiederherstellen.",
  sections: [
    {
      heading: "Was macht dieses Tool?",
      paragraphs: [
        "Mit PDF Protection Lab können Sie bestimmte Seiten eines PDFs auswählen und mit einem Passwort schützen. Jede ausgewählte Seite wird separat verschlüsselt und in einem FoxiFile-Archiv gespeichert.",
        "Nicht ausgewählte Seiten bleiben ungeschützt und können ohne Passwort angezeigt werden."
      ]
    },
    {
      heading: "Für wen ist dieses Tool geeignet?",
      bullets: [
        "Für alle, die den Zugriff nur auf bestimmte Seiten eines Dokuments beschränken möchten.",
        "Für alle, die einige Seiten zugänglich lassen und andere schützen möchten.",
        "Für Nutzer, die ein geschütztes Archiv später öffnen oder als normales PDF wiederherstellen möchten."
      ]
    },
    {
      heading: "Ausgewählte Seiten schützen",
      bullets: [
        "Laden Sie eine PDF-Datei hoch und warten Sie, bis die Seiten angezeigt werden.",
        "Wählen Sie die zu schützenden Seiten aus. Sie können dafür Alle auswählen oder Auswahl löschen verwenden.",
        "Geben Sie ein Passwort mit mindestens 8 Zeichen ein und bestätigen Sie es. Für alle in diesem Vorgang ausgewählten Seiten wird dasselbe Passwort verwendet.",
        "Starten Sie den Schutzvorgang und warten Sie, bis die Seiten verschlüsselt und überprüft wurden.",
        "Laden Sie das .foxipdf-Archiv herunter und bewahren Sie das Passwort sicher auf."
      ]
    },
    {
      heading: "Ein FoxiFile-Archiv öffnen oder wiederherstellen",
      paragraphs: [
        "Sie können ein .foxipdf-Archiv im Reader öffnen und durch die Seiten blättern. Ungeschützte Seiten lassen sich direkt anzeigen. Eine geschützte Seite muss vor der Anzeige mit ihrem Passwort entsperrt werden.",
        "Alternativ können Sie das gesamte Dokument als normales PDF wiederherstellen. Geben Sie die erforderlichen Passwörter für alle geschützten Seiten ein und laden Sie anschließend das wiederhergestellte PDF herunter.",
        "Bei der Wiederherstellung ist ein gemeinsames Passwort oder sind separate Passwörter für einzelne geschützte Seiten möglich, wenn das Archiv mit unterschiedlichen Passwörtern erstellt wurde."
      ]
    },
    {
      heading: "Dateiformat und Hinweise zu Passwörtern",
      paragraphs: [
        "Beim Schutz wird ein .foxipdf-Archiv erstellt. Dieses Format gehört zu FoxiFile und ist kein gewöhnliches PDF. Es lässt sich nicht direkt mit einem normalen PDF-Reader öffnen.",
        "Der aktuelle Schutzvorgang verwendet ein gemeinsames Passwort für alle Seiten, die in einem Durchgang ausgewählt wurden. Bei der Wiederherstellung können unterschiedliche Passwörter eingegeben werden, wenn die Seiten im Archiv mit verschiedenen Passwörtern geschützt wurden.",
        "Um ein normales PDF zu erhalten, öffnen Sie das Archiv in FoxiFile und schließen Sie die Wiederherstellung ab."
      ]
    },
    {
      heading: "Ihre Privatsphäre",
      paragraphs: [
        "Ihre Dateien werden lokal in Ihrem Browser verarbeitet und nicht hochgeladen. Das ursprüngliche PDF bleibt auf Ihrem Gerät, und Sie können das erstellte Archiv direkt herunterladen."
      ]
    }
  ]
};

export default content;