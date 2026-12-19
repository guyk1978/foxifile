import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const compressPdfArticleDe: ArticleContent = {
  title: "PDF komprimieren ohne Dateien hochzuladen",
  description: "Erfahren Sie, wie Sie PDF-Dateien online komprimieren, ohne sie auf einen Server hochzuladen. Wählen Sie eine Komprimierungsstufe, verarbeiten Sie mehrere PDFs und laden Sie die Ergebnisse herunter.",
  intro: "Große PDF-Dateien können den Versand per E-Mail, das Teilen und die Speicherung erschweren. Mit FoxiFile können Sie PDF-Dokumente direkt im Browser komprimieren, ohne sie auf einen FoxiFile-Server hochzuladen. Fügen Sie eine oder mehrere Dateien hinzu, wählen Sie eine Komprimierungsstufe und laden Sie die Ergebnisse einzeln oder gemeinsam als ZIP-Datei herunter.",
  readingTime: "8 Min. Lesezeit",
  blocks: [
    s("1. Was bedeutet es, ein PDF ohne Upload zu komprimieren?",
      p("Viele Online-PDF-Dienste verlangen, dass Sie Ihr Dokument zur Verarbeitung an einen entfernten Server senden. FoxiFile geht einen anderen Weg: Die Komprimierung erfolgt lokal in Ihrem Browser, und Ihre Dateien werden nicht auf einen FoxiFile-Server hochgeladen."),
      p("Das kann hilfreich sein, wenn Sie persönliche Dokumente, geschäftliche Dateien, Berichte, Rechnungen oder andere PDFs bearbeiten, die Sie lieber auf Ihrem eigenen Gerät behalten möchten.")
    ),
    s("2. So komprimieren Sie ein PDF online mit FoxiFile",
      p("Mit dem ", a("Compress-PDF-Tool von FoxiFile", "/tools/compress-pdf/"), " können Sie Ihre Dokumente in wenigen Schritten komprimieren."),
      l(
        ["**Tool öffnen:** Rufen Sie die FoxiFile-Seite Compress PDF auf."],
        ["**Dateien hinzufügen:** Wählen Sie ein oder mehrere PDF-Dokumente aus oder ziehen Sie sie in den Upload-Bereich."],
        ["**Komprimierungsstufe wählen:** Entscheiden Sie sich für Light, Recommended oder Strong."],
        ["**Komprimierung starten:** Verarbeiten Sie Ihre Dokumente im Arbeitsbereich."],
        ["**Ergebnisse herunterladen:** Speichern Sie PDFs einzeln oder bündeln Sie erfolgreich verarbeitete Ergebnisse in einer ZIP-Datei."]
      ),
      p("Das Tool zeigt die Größe der fertigen Datei an, damit Sie sie mit dem Original vergleichen können.")
    ),
    s("3. Die passende PDF-Komprimierungsstufe auswählen",
      p("Nicht jedes Dokument reagiert gleich auf die Komprimierung. FoxiFile bietet drei Stufen, damit Sie die für Ihren Zweck passende Einstellung wählen können."),
      l(
        ["**Light:** ein moderateres und zurückhaltenderes Komprimierungsprofil."],
        ["**Recommended:** die Standardeinstellung und ein ausgewogener Ausgangspunkt für alltägliche Dokumente."],
        ["**Strong:** ein stärkeres Profil, wenn die Verringerung der Dateigröße im Vordergrund steht."]
      ),
      p("Wenn Sie unsicher sind, beginnen Sie mit Recommended. Bei Bedarf können Sie die Stufe ändern und die Datei erneut verarbeiten.")
    ),
    s("4. Mehrere PDF-Dateien in einem Durchgang komprimieren",
      p("Sie müssen nicht jedes PDF einzeln bearbeiten. Mit FoxiFile können Sie mehrere Dokumente zum selben Arbeitsbereich hinzufügen und stapelweise verarbeiten."),
      p("Für jede Datei können Sie eine Komprimierungsstufe auswählen. Nach der Verarbeitung laden Sie die Ergebnisse einzeln herunter oder bündeln die erfolgreich verarbeiteten Dateien in einer ZIP-Datei."),
      p("Die Stapelverarbeitung ist praktisch, wenn Sie mehrere Dokumente für den E-Mail-Versand, zum Teilen oder zur Archivierung vorbereiten.")
    ),
    s("5. PDF-Dateien für E-Mail und zum Teilen verkleinern",
      p("E-Mail-Dienste und Online-Plattformen können die Größe von Anhängen begrenzen. Wenn Sie ein PDF vor dem Versand komprimieren, lässt es sich möglicherweise einfacher weitergeben."),
      l(
        ["**E-Mail-Anhänge:** Versuchen Sie, ein großes PDF vor dem Anhängen an eine Nachricht zu verkleinern."],
        ["**Online-Übermittlungen:** Bereiten Sie Dokumente für Websites und Formulare vor."],
        ["**Messenger:** Machen Sie PDF-Dateien leichter teilbar."],
        ["**Speicherplatz:** Verringern Sie den belegten Speicher, sofern die Komprimierung dies ermöglicht."]
      ),
      p("Das Ergebnis hängt vom ursprünglichen PDF ab. Manche Dokumente lassen sich deutlich verkleinern, bei anderen fällt die Reduzierung nur gering aus.")
    ),
    s("6. Ihre PDF-Dateien bleiben auf Ihrem Gerät",
      p("Datenschutz gehört zum FoxiFile-Erlebnis. Ihre PDF-Dateien werden lokal im Browser verarbeitet und nicht auf einen Server hochgeladen. Die Komprimierung findet auf Ihrem Gerät statt und ist nicht von einem entfernten Dateiverarbeitungsdienst abhängig."),
      p("So behalten Sie mehr Kontrolle über Ihre Dokumente, insbesondere wenn Sie mit privaten oder vertraulichen Informationen arbeiten.")
    ),
    s("7. Was geschieht nach der PDF-Komprimierung?",
      p("Nach der Komprimierung bereitet FoxiFile das fertige PDF zum Herunterladen vor. Als Teil des FoxiFile-Erlebnisses enthält jede Seite des erzeugten PDFs den Text **Created with FoxiFile · foxifile.com** sowie einen anklickbaren Link zu ", a("foxifile.com", "https://foxifile.com/"), "."),
      p("Über diesen Link können Personen, die das Dokument ansehen, bequem zu FoxiFile zurückkehren und die Online-Tools weiter nutzen. Dieser Hinweis ist bewusst Bestandteil der Datei und sollte vor einer professionellen Weitergabe berücksichtigt werden.")
    ),
    s("8. Wird ein PDF durch die Komprimierung immer kleiner?",
      p("Nein. Eine Komprimierung garantiert nicht, dass jedes PDF kleiner wird. Das Ergebnis hängt davon ab, wie das Original erstellt wurde, welche Inhalte es enthält und welche Optimierungsmöglichkeiten bestehen."),
      l(
        ["Ein PDF mit großen Bildern bietet möglicherweise mehr Möglichkeiten zur Verkleinerung."],
        ["Bei einem bereits optimierten Dokument kann der Unterschied gering sein."],
        ["Manche PDFs können nach der Verarbeitung geringfügig größer sein."]
      ),
      p("FoxiFile vergleicht die Größe des Ergebnisses mit dem Original und zeigt an, ob die Datei kleiner, größer oder ungefähr gleich groß geworden ist.")
    ),
    s("9. Warum FoxiFile zum Komprimieren von PDFs verwenden?",
      p("FoxiFile verbindet praktische PDF-Komprimierung mit einem Arbeitsablauf direkt im Browser."),
      l(
        ["**Kein Upload auf einen Server:** Ihre PDFs werden lokal im Browser verarbeitet."],
        ["**Drei Komprimierungsstufen:** Wählen Sie Light, Recommended oder Strong."],
        ["**Mehrere Dateien:** Fügen Sie mehrere PDF-Dokumente hinzu und verarbeiten Sie sie in einem Durchgang."],
        ["**ZIP-Downloads:** Bündeln Sie mehrere erfolgreiche Ergebnisse in einer Datei."],
        ["**Größenvergleich:** Sehen Sie, wie sich das Ergebnis im Vergleich zum Original verändert hat."],
        ["**Keine Installation erforderlich:** Arbeiten Sie direkt im Browser."]
      )
    ),
    s("10. Beginnen Sie jetzt mit der PDF-Komprimierung",
      p("Ganz gleich, ob Sie ein Dokument für eine E-Mail vorbereiten, Speicherplatz sparen oder mehrere PDFs auf einmal verarbeiten möchten: FoxiFile macht den Ablauf unkompliziert."),
      p("Wählen Sie Ihre Dateien aus, legen Sie eine Komprimierungsstufe fest und laden Sie die Ergebnisse direkt auf Ihr Gerät herunter."),
      p("Starten Sie mit dem ", a("Compress-PDF-Tool von FoxiFile", "/tools/compress-pdf/"), ".")
    )
  ],
  faqTitle: "Häufig gestellte Fragen",
  faq: [
    {
      question: "Kann ich ein PDF komprimieren, ohne es hochzuladen?",
      answer: ["Ja. FoxiFile verarbeitet PDF-Dateien lokal in Ihrem Browser. Ihre Dokumente werden nicht auf einen FoxiFile-Server hochgeladen."]
    },
    {
      question: "Ist das Compress-PDF-Tool von FoxiFile kostenlos?",
      answer: ["Ja. Sie können das Compress-PDF-Tool von FoxiFile online verwenden, ohne eine Desktop-Software installieren zu müssen."]
    },
    {
      question: "Kann ich mehrere PDF-Dateien gleichzeitig komprimieren?",
      answer: ["Ja. Fügen Sie mehrere PDFs hinzu, wählen Sie für jede Datei eine Komprimierungsstufe und verarbeiten Sie sie stapelweise. Sie können die Ergebnisse einzeln oder gemeinsam als ZIP-Datei herunterladen."]
    },
    {
      question: "Welche Komprimierungsstufe sollte ich wählen?",
      answer: ["Recommended ist ein guter Ausgangspunkt für alltägliche Dokumente. Wählen Sie Light für eine zurückhaltendere Verarbeitung oder Strong, wenn Sie ein stärkeres Komprimierungsprofil ausprobieren möchten."]
    },
    {
      question: "Wird mein PDF durch die Komprimierung immer kleiner?",
      answer: ["Nein. Manche PDFs werden kleiner, andere behalten eine ähnliche Größe oder werden geringfügig größer. FoxiFile zeigt nach der Verarbeitung den tatsächlichen Größenvergleich an."]
    },
    {
      question: "Fügt FoxiFile den komprimierten PDFs ein Wasserzeichen hinzu?",
      answer: ["Jede Seite des fertigen PDFs enthält den Text Created with FoxiFile · foxifile.com und einen anklickbaren Link zu foxifile.com. Dieser Hinweis ist bewusst Bestandteil des Ergebnisses."]
    }
  ],
  relatedTool: {
    label: "PDF komprimieren",
    href: "/tools/compress-pdf/"
  }
};

export default compressPdfArticleDe;