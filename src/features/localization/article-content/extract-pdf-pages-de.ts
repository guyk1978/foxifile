import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const extractPdfPagesArticleDe: ArticleContent = {
  title: "PDF-Seiten online extrahieren – Auswählen und speichern",
  description: "Extrahiere PDF-Seiten kostenlos online. Wähle einzelne Seiten oder Seitenbereiche aus und speichere sie als eine PDF-Datei oder einzelne Dateien in einem ZIP-Archiv – direkt in deinem Browser.",
  intro: "Du benötigst nur einige Seiten aus einem umfangreichen PDF-Dokument? Mit FoxiFile kannst du einzelne Seiten oder ganze Seitenbereiche auswählen und nur die gewünschten Seiten speichern. Führe deine Auswahl zu einer neuen PDF-Datei zusammen oder exportiere jede ausgewählte Seite als separate PDF-Datei in einem ZIP-Archiv. Die Verarbeitung erfolgt direkt in deinem Browser.",
  readingTime: "8 Min. Lesezeit",
  blocks: [
    s("1. PDF-Seiten online extrahieren",
      p("Wenn du nur einige Seiten aus einem langen PDF-Dokument benötigst, ist es oft unnötig, die gesamte Datei zu teilen oder aufzubewahren. Durch das Extrahieren ausgewählter Seiten erhältst du eine separate Datei mit genau den Informationen, die du behalten oder weitergeben möchtest."),
      p("Mit dem ", a("FoxiFile-Tool zum Extrahieren von PDF-Seiten", "/tools/extract-pdf-pages/"), " kannst du einzelne Seiten auswählen oder Seitenbereiche eingeben. Speichere deine Auswahl als eine gemeinsame PDF-Datei oder erstelle für jede ausgewählte Seite eine eigene PDF-Datei und lade alle Dateien zusammen in einem ZIP-Archiv herunter.")
    ),
    s("2. Was bedeutet es, Seiten aus einer PDF-Datei zu extrahieren?",
      p("Beim Extrahieren von Seiten wird aus ausgewählten Seiten eines vorhandenen PDFs ein neues PDF-Dokument erstellt. Das ursprüngliche Dokument wird dabei weder ersetzt noch bearbeitet."),
      p("Enthält ein Dokument beispielsweise 30 Seiten und du benötigst die Seiten 2, 5 und 10 bis 12, kannst du genau diese Seiten auswählen und daraus eine neue PDF-Datei erstellen. Alternativ kannst du jede ausgewählte Seite als eigene PDF-Datei exportieren.")
    ),
    s("3. Warum bestimmte PDF-Seiten extrahieren?",
      p("Es gibt viele Gründe, eine kleinere PDF-Datei zu erstellen, anstatt ein vollständiges Dokument zu versenden oder aufzubewahren."),
      l(
        ["**Wichtige Informationen teilen:** Sende nur die Seiten mit den Informationen, die andere Personen benötigen."],
        ["**Dokumentabschnitte trennen:** Erstelle eine übersichtliche Datei aus ausgewählten Kapiteln, Formularen oder Berichtsseiten."],
        ["**Unterlagen für die Einreichung vorbereiten:** Speichere nur die Seiten, die für einen Antrag oder eine Prüfung erforderlich sind."],
        ["**Dateien organisieren:** Bewahre zusammengehörige Seiten in einem separaten Dokument auf."],
        ["**Unnötige Seiten vermeiden:** Erstelle ein kürzeres PDF, das einfacher zu lesen und weiterzugeben ist."]
      )
    ),
    s("4. So extrahierst du PDF-Seiten mit FoxiFile",
      p("Mit dem ", a("FoxiFile-Tool zum Extrahieren von PDF-Seiten", "/tools/extract-pdf-pages/"), " erstellst du aus den von dir ausgewählten Seiten eine neue PDF-Datei."),
      l(
        ["**Tool öffnen:** Rufe die Seite zum Extrahieren von PDF-Seiten auf."],
        ["**PDF auswählen:** Wähle eine PDF-Datei von deinem Gerät aus."],
        ["**Seiten prüfen:** Der Arbeitsbereich zeigt für jede Seite eine nummerierte Auswahlschaltfläche."],
        ["**Seiten auswählen:** Wähle einzelne Seiten aus oder gib Seitenzahlen und Seitenbereiche ein."],
        ["**Exportformat festlegen:** Führe die ausgewählten Seiten in einer PDF-Datei zusammen oder erstelle separate PDF-Dateien."],
        ["**Extrahieren und herunterladen:** Starte die Verarbeitung und speichere die erstellte PDF-Datei oder das ZIP-Archiv."]
      ),
      p("Nach dem Laden einer PDF-Datei sind zunächst alle Seiten ausgewählt. Du kannst die Auswahl vor dem Start der Extraktion jederzeit ändern.")
    ),
    s("5. Einzelne Seiten oder Seitenbereiche auswählen",
      p("Du kannst Seiten direkt im Seitenauswahlraster auswählen. Klicke auf eine Seite, um sie in die Auswahl aufzunehmen, oder erneut darauf, um sie wieder abzuwählen."),
      p("Alternativ kannst du Seitenzahlen und aufsteigende Seitenbereiche in das Eingabefeld eintragen. Trenne mehrere Einträge durch Kommas. Zum Beispiel:"),
      p("1, 3, 5-8, 12"),
      p("Dieses Beispiel wählt die Seiten 1, 3, 5, 6, 7, 8 und 12 aus. Die Seitennummerierung beginnt bei 1, und jede angegebene Zahl muss innerhalb der Gesamtseitenzahl des Dokuments liegen. Doppelte Einträge werden automatisch entfernt."),
      p("Über die Schaltflächen Alle auswählen und Alle abwählen kannst du die gesamte Auswahl ändern. Die ausgewählten Seiten werden aufsteigend und damit in ihrer ursprünglichen Dokumentreihenfolge angeordnet.")
    ),
    s("6. Festlegen, wie die extrahierten Seiten gespeichert werden",
      p("FoxiFile bietet zwei Möglichkeiten, die ausgewählten Seiten zu exportieren."),
      p("**Option 1: Ausgewählte Seiten in einer PDF-Datei speichern**"),
      p("Bei dieser Option werden alle ausgewählten Seiten zu einer einzigen neuen PDF-Datei zusammengefügt. Das ist sinnvoll, wenn du ein kürzeres Dokument mit mehreren Seiten aus dem Original erstellen möchtest."),
      p("**Option 2: Jede ausgewählte Seite separat speichern**"),
      p("Bei dieser Option wird für jede ausgewählte Seite eine eigene PDF-Datei erstellt. Die Dateien werden anschließend in einem ZIP-Archiv zusammengefasst. Wenn du beispielsweise die Seiten 2, 5 und 8 auswählst, enthält das ZIP-Archiv drei separate PDF-Dateien."),
      p("Wähle das Exportformat passend dazu, wie du die extrahierten Inhalte organisieren, teilen oder verwenden möchtest.")
    ),
    s("7. PDF-Seiten extrahieren, ohne Dateien hochzuladen",
      p("FoxiFile verarbeitet die ausgewählte PDF-Datei direkt in deinem Browser. Das Tool liest die Datei von deinem Gerät ein und verwendet eine browserbasierte PDF-Verarbeitung, um die ausgewählten Dokumente zu erstellen. Für die Extraktion wird deine PDF-Datei nicht auf einen FoxiFile-Server hochgeladen."),
      p("Die neue PDF-Datei oder das ZIP-Archiv wird im Browser vorbereitet und anschließend auf dein Gerät heruntergeladen. So kannst du PDF-Seiten extrahieren, ohne dein Dokument an einen externen PDF-Verarbeitungsdienst zu senden.")
    ),
    s("8. Wann ist das Extrahieren von PDF-Seiten sinnvoll?",
      p("Das Extrahieren ausgewählter Seiten kann bei vielen alltäglichen und beruflichen Aufgaben mit Dokumenten hilfreich sein."),
      l(
        ["**Arbeitsberichte:** Teile nur die Seiten, die für ein Projekt oder eine Besprechung relevant sind."],
        ["**Ausbildung und Studium:** Speichere ausgewählte Übungen, Lernmaterialien oder Kapitel."],
        ["**Rechnungen und Unterlagen:** Erstelle eine separate Datei mit den Seiten, die du für eine bestimmte Aufgabe benötigst."],
        ["**Anträge und Formulare:** Extrahiere die für eine Einreichung erforderlichen Seiten."],
        ["**Verträge und Vereinbarungen:** Stelle ausgewählte Seiten zur Prüfung oder als Referenz zusammen."],
        ["**Persönliche Dokumente:** Bewahre wichtige Seiten gemeinsam auf, ohne das gesamte Dokument zu duplizieren."]
      )
    ),
    s("9. Tipps für eine präzise PDF-Seitenextraktion",
      p("Wenn du deine Auswahl kurz überprüfst, kannst du sicherstellen, dass die neue Datei alle benötigten Seiten enthält."),
      l(
        ["**Seitennummern prüfen:** Die Nummerierung beginnt bei 1 und folgt der Seitenreihenfolge im PDF."],
        ["**Bereiche für aufeinanderfolgende Seiten verwenden:** Gib beispielsweise 4-9 ein, statt jede Seite einzeln auszuwählen."],
        ["**Mehrere Auswahlen kombinieren:** Trenne Einträge durch Kommas, zum Beispiel 1, 4-6, 10."],
        ["**Exportformat überprüfen:** Entscheide dich für eine gemeinsame PDF-Datei oder separate Seitendateien in einem ZIP-Archiv."],
        ["**Originaldatei behalten:** Beim Extrahieren werden neue Dateien erstellt. Deine Quelldatei wird nicht ersetzt."],
        ["**Ausgewählte Seiten kontrollieren:** Das Tool exportiert die ausgewählten Seiten in ihrer ursprünglichen aufsteigenden Reihenfolge."]
      ),
      p("Das Seitenauswahlraster zeigt Seitennummern und keine gerenderten Seitenvorschauen. Orientiere dich bei der Auswahl daher an der Seitennummerierung in deinem Quelldokument.")
    ),
    s("10. Nur die benötigten PDF-Seiten extrahieren",
      p("Du benötigst keinen umfangreichen PDF-Editor für den Desktop, wenn du lediglich einige Seiten aus einem Dokument speichern möchtest. Mit FoxiFile kannst du einzelne Seiten auswählen, Seitenbereiche eingeben und das Ergebnis exportieren."),
      p("Erstelle eine gemeinsame PDF-Datei, wenn du ein kürzeres Dokument benötigst. Wähle den Export einzelner Seiten, wenn du separate Dateien in einem ZIP-Archiv brauchst. Das ursprüngliche PDF bleibt unverändert."),
      p("Starte jetzt mit dem ", a("FoxiFile-Tool zum Extrahieren von PDF-Seiten", "/tools/extract-pdf-pages/"), " und speichere genau die Seiten, die du benötigst.")
    )
  ],
  faqTitle: "Häufig gestellte Fragen",
  faq: [
    {
      question: "Kann ich bestimmte Seiten aus einer PDF-Datei extrahieren?",
      answer: ["Ja. Wähle einzelne Seiten im Seitenauswahlraster aus oder gib Seitenzahlen und Bereiche ein, zum Beispiel 2, 4-7, 10. Das Tool erstellt eine neue Datei mit deiner Auswahl."]
    },
    {
      question: "Kann ich mehrere nicht aufeinanderfolgende Seiten extrahieren?",
      answer: ["Ja. Gib mehrere Seitenzahlen durch Kommas getrennt ein. Mit 1, 5, 9-11 wählst du beispielsweise die Seiten 1, 5, 9, 10 und 11 aus."]
    },
    {
      question: "Kann ich extrahierte Seiten als separate PDF-Dateien speichern?",
      answer: ["Ja. Wähle den Exportmodus für separate Seiten. FoxiFile erstellt für jede ausgewählte Seite eine eigene PDF-Datei und fasst die Dateien in einem ZIP-Archiv zusammen."]
    },
    {
      question: "Kann ich ausgewählte Seiten in einer PDF-Datei zusammenführen?",
      answer: ["Ja. Wähle den Exportmodus für eine einzelne PDF-Datei, um alle ausgewählten Seiten in einem neuen PDF-Dokument zusammenzuführen."]
    },
    {
      question: "Wird die ursprüngliche PDF-Datei durch das Extrahieren verändert?",
      answer: ["Nein. Das Tool erstellt neue PDF-Dateien aus deiner Auswahl. Die Originaldatei auf deinem Gerät wird weder ersetzt noch verändert."]
    },
    {
      question: "Werden meine PDF-Dateien auf einen Server hochgeladen?",
      answer: ["Nein. Die Extraktion erfolgt direkt in deinem Browser. Deine PDF-Datei wird von deinem Gerät eingelesen und für die Extraktion der Seiten nicht auf einen FoxiFile-Server hochgeladen."]
    }
  ],
  relatedTool: {
    label: "PDF-Seiten extrahieren",
    href: "/tools/extract-pdf-pages/"
  }
};

export default extractPdfPagesArticleDe;