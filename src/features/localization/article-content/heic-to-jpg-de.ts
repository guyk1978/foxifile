import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const heicToJpgArticleDe: ArticleContent = {
  title: "HEIC online in JPG umwandeln",
  description: "Erfahren Sie, wie Sie HEIC- und HEIF-Bilder online in JPG umwandeln. Wählen Sie die JPEG-Qualität, konvertieren Sie mehrere Bilder und laden Sie die fertigen Dateien herunter.",
  intro: "HEIC-Bilder werden häufig auf Apple-Geräten verwendet, um Fotos platzsparend zu speichern. Allerdings werden sie nicht von jeder App und Website unterstützt. Durch die Umwandlung von HEIC in JPG lassen sich Bilder einfacher auf verschiedenen Plattformen verwenden. Mit FoxiFile können Sie HEIC- und HEIF-Bilder in JPEG umwandeln, die Ausgabequalität anpassen und einzelne Dateien oder eine ZIP-Datei mit mehreren konvertierten Bildern herunterladen.",
  readingTime: "8 Min. Lesezeit",
  blocks: [
    s("1. Was sind HEIC- und HEIF-Dateien?",
      p("HEIF steht für High Efficiency Image File Format. Es handelt sich um ein modernes Bildformat, das Fotos effizient speichern und dabei ihre Bildqualität erhalten soll. HEIC ist eine häufig verwendete Dateiendung für Bilder, die in diesem Format gespeichert sind."),
      p("HEIC-Bilder werden häufig mit Fotos von iPhones und anderen Apple-Geräten in Verbindung gebracht. Je nach Gerät und Einstellungen können Bilddateien die Endung .heic oder .heif haben."),
      p("Obwohl HEIC Speicherplatz sparen kann, lassen sich manche Websites, ältere Anwendungen und Bildbearbeitungsabläufe einfacher mit JPG-Dateien nutzen.")
    ),
    s("2. Warum HEIC in JPG umwandeln?",
      p("JPG, auch als JPEG bekannt, wird von Browsern, Betriebssystemen, Bildbearbeitungsprogrammen, Onlineformularen und Content-Management-Systemen weitgehend unterstützt. Wenn Sie ein HEIC-Bild in JPG umwandeln, können Sie es leichter teilen oder hochladen."),
      l(
        ["**Breitere Kompatibilität:** JPG funktioniert mit einer Vielzahl von Websites und Anwendungen."],
        ["**Einfacheres Teilen:** Viele Plattformen akzeptieren JPG-Bilder, ohne dass eine zusätzliche Umwandlung erforderlich ist."],
        ["**Bequeme Bearbeitung:** Die meisten gängigen Bildbearbeitungsprogramme unterstützen JPG."],
        ["**Flexible Ausgabequalität:** Sie können eine Qualitätseinstellung wählen, die Bilddetails und Dateigröße ausbalanciert."]
      )
    ),
    s("3. HEIC und JPG im Vergleich: Was ist der Unterschied?",
      p("HEIC und JPG sind Bildformate, verwenden jedoch unterschiedliche Kompressionsverfahren. HEIC wurde für eine effiziente Bildspeicherung entwickelt, während JPG ein etabliertes Format mit sehr breiter Kompatibilität ist."),
      l(
        ["**HEIC:** Ermöglicht häufig eine effiziente Speicherung und wird oft auf Apple-Geräten verwendet."],
        ["**JPG:** Bietet breite Kompatibilität mit Websites, Anwendungen und Geräten."],
        ["**Kompression:** Beide Formate können verlustbehaftete Kompression verwenden. Eine Umwandlung zwischen ihnen kann daher Bilddaten beeinflussen."],
        ["**Dateiendung:** HEIC-Dateien enden üblicherweise auf .heic, JPG-Dateien auf .jpg oder .jpeg."]
      ),
      p("Welches Format am besten geeignet ist, hängt davon ab, wie Sie das Bild verwenden möchten. HEIC kann für die Speicherung praktisch sein, während JPG oft die bessere Wahl ist, wenn Kompatibilität wichtig ist.")
    ),
    s("4. HEIC online in JPG umwandeln",
      p("Mit dem ", a("HEIC-zu-JPG-Konverter von FoxiFile", "/tools/heic-to-jpg/"), " können Sie Ihre Bilder in wenigen einfachen Schritten umwandeln."),
      l(
        ["**Konverter öffnen:** Rufen Sie das HEIC-zu-JPG-Tool auf."],
        ["**Bilder hinzufügen:** Wählen Sie eine oder mehrere HEIC- oder HEIF-Dateien aus."],
        ["**Dateien überprüfen:** Sehen Sie sich die Bildvorschauen und angezeigten Abmessungen an."],
        ["**Qualität auswählen:** Passen Sie die JPEG-Qualität für die Bilder an, die Sie umwandeln möchten."],
        ["**Umwandlung starten:** Konvertieren Sie ein einzelnes Bild oder verwenden Sie die Stapelverarbeitung."],
        ["**Ergebnisse herunterladen:** Laden Sie die JPG-Dateien einzeln herunter oder bündeln Sie alle konvertierten Dateien in einer ZIP-Datei."]
      ),
      { type: "callout", title: "Bereit zum Umwandeln?", content: ["Öffnen Sie den ", a("HEIC-zu-JPG-Konverter", "/tools/heic-to-jpg/"), " und legen Sie los."] }
    ),
    s("5. Die richtige JPEG-Qualität auswählen",
      p("Die JPEG-Qualität beeinflusst das Verhältnis zwischen Bilddetails und Dateigröße. Höhere Qualitätseinstellungen erhalten im Allgemeinen mehr sichtbare Details, während niedrigere Einstellungen eine stärkere Kompression anwenden."),
      p("Der FoxiFile-Konverter bietet einen Qualitätsregler von 40 % bis 100 % in Schritten von 5 %. Die Standardeinstellung beträgt 90 %."),
      l(
        ["**Hohe Qualität:** Ein sinnvoller Ausgangspunkt, wenn der Erhalt visueller Details wichtig ist."],
        ["**Mittlere Qualität:** Kann einen praktischen Kompromiss zwischen Darstellung und Dateigröße bieten."],
        ["**Niedrige Qualität:** Kann die Ausgabedatei verkleinern, aber mehr sichtbare Kompressionsartefakte verursachen."]
      ),
      p("Es gibt keine ideale Einstellung für jedes Bild. Beginnen Sie mit der Standardeinstellung, prüfen Sie das konvertierte Ergebnis und passen Sie die Qualität bei Bedarf an.")
    ),
    s("6. Mehrere HEIC-Bilder gleichzeitig umwandeln",
      p("Wenn Sie mehrere HEIC-Fotos haben, kann die Umwandlung jedes einzelnen Bildes mehr Zeit in Anspruch nehmen als nötig. Mit dem FoxiFile-Konverter können Sie mehrere Bilder hinzufügen und die Stapelverarbeitung verwenden."),
      p("Nachdem Sie die Dateien hinzugefügt haben, können Sie die Bilder und ihre Qualitätseinstellungen überprüfen und anschließend die Stapelverarbeitung starten. Der Konverter verarbeitet die ausstehenden Bilder und stellt die Ergebnisse zum Download bereit."),
      p("Sie können konvertierte Bilder einzeln herunterladen oder die ZIP-Downloadoption verwenden, um alle Dateien in einem Archiv zu sammeln. Das ist praktisch, wenn Sie mehrere Fotos zum Teilen oder Hochladen vorbereiten.")
    ),
    s("7. Was passiert bei der Umwandlung von HEIC in JPG?",
      p("Ein Konverter muss zunächst das HEIC- oder HEIF-Ausgangsbild dekodieren und das resultierende Bild anschließend im JPEG-Format kodieren. Da es sich um unterschiedliche Bildformate handelt, ist die Umwandlung mehr als eine einfache Änderung der Dateiendung."),
      p("FoxiFile verwendet die JavaScript-Bibliothek ", a("heic-to", "https://www.npmjs.com/package/heic-to"), " für die Umwandlung von HEIC in JPEG. Der Konverter erstellt eine JPEG-Ausgabedatei und wendet die ausgewählte Qualitätseinstellung an."),
      p("Das konvertierte Bild wird als neue JPG-Datei bereitgestellt. Durch die Änderung des Ausgabeformats wird die ursprüngliche HEIC-Datei selbst nicht zu einer JPG-Datei.")
    ),
    s("8. Tipps für bessere Umwandlungsergebnisse",
      l(
        ["**Mit dem Originalbild beginnen:** Verwenden Sie nach Möglichkeit die ursprüngliche HEIC- oder HEIF-Datei statt einer bereits komprimierten Kopie."],
        ["**Eine passende Qualität wählen:** Beginnen Sie mit der Standardeinstellung von 90 % und passen Sie sie an Ihre Anforderungen an."],
        ["**Das konvertierte Bild prüfen:** Kontrollieren Sie, ob das Ergebnis Ihren Erwartungen entspricht, bevor Sie es teilen oder hochladen."],
        ["**Die Originaldatei behalten:** Bewahren Sie das Ausgangsbild auf, falls Sie es später wieder im ursprünglichen Format benötigen."],
        ["**Zuerst eine kleine Testgruppe umwandeln:** Wenn Sie mit vielen Bildern arbeiten, hilft die Prüfung einiger Ergebnisse bei der Wahl einer geeigneten Qualitätseinstellung."]
      )
    ),
    s("9. Häufige Probleme bei der HEIC-Umwandlung und hilfreiche Tipps",
      p("Manchmal funktioniert eine Umwandlung nicht wie erwartet. Die folgenden Prüfungen können bei der Behebung häufiger Probleme helfen."),
      l(
        ["**Die Datei wird nicht akzeptiert:** Prüfen Sie, ob es sich um ein HEIC- oder HEIF-Bild handelt und die Datei nicht beschädigt ist."],
        ["**Das Bild kann nicht umgewandelt werden:** Wählen Sie die Originaldatei erneut aus. Eine unvollständig heruntergeladene oder beschädigte Datei ist möglicherweise nicht lesbar."],
        ["**Das Ergebnis sieht anders aus:** JPEG verwendet verlustbehaftete Kompression. Probieren Sie eine höhere Qualitätseinstellung aus und vergleichen Sie das Ergebnis."],
        ["**Die Ausgabedatei befindet sich nicht am erwarteten Ort:** Prüfen Sie den Downloadbereich Ihres Browsers oder den dort eingestellten Downloadordner."],
        ["**Bei der Stapelverarbeitung tritt ein Problem auf:** Prüfen Sie den Status jedes Bildes und versuchen Sie, eine problematische Datei einzeln umzuwandeln."]
      ),
      p("Wenn eine bestimmte Datei weiterhin nicht verarbeitet werden kann, verwendet sie möglicherweise eine Bildvariante, die der Konverter nicht unterstützt. Mit einem anderen Originalbild lässt sich feststellen, ob das Problem nur diese Datei betrifft.")
    ),
    s("10. Das passende Format für Ihre Bilder auswählen",
      p("HEIC ist nützlich, wenn eine effiziente Bildspeicherung wichtig ist. JPG ist dagegen oft praktischer, wenn eine breite Kompatibilität benötigt wird. Wenn beide Formate verfügbar sind, können Sie je nach Situation das passende auswählen."),
      p("Wenn Sie eine JPG-Version eines HEIC- oder HEIF-Fotos benötigen, verwenden Sie den ", a("HEIC-zu-JPG-Konverter von FoxiFile", "/tools/heic-to-jpg/"), ", um die Ausgabequalität anzupassen, einzelne Bilder oder Bildgruppen umzuwandeln und die Ergebnisse herunterzuladen.")
    )
  ],
  faqTitle: "Häufig gestellte Fragen",
  faq: [
    {
      question: "Wie kann ich HEIC online in JPG umwandeln?",
      answer: ["Öffnen Sie den ", a("HEIC-zu-JPG-Konverter von FoxiFile", "/tools/heic-to-jpg/"), ", fügen Sie Ihr HEIC- oder HEIF-Bild hinzu, wählen Sie eine JPEG-Qualität und starten Sie die Umwandlung. Anschließend können Sie die erstellte JPG-Datei herunterladen."]
    },
    {
      question: "Sind HEIC und HEIF dasselbe?",
      answer: ["HEIF ist die Bezeichnung des Bilddateiformats, während HEIC eine häufig verwendete Dateiendung für Bilder in diesem Format ist. Der FoxiFile-Konverter unterstützt sowohl .heic- als auch .heif-Dateien."]
    },
    {
      question: "Warum sollte ich HEIC in JPG umwandeln?",
      answer: ["JPG wird von vielen Websites, Anwendungen und Geräten unterstützt. Durch die Umwandlung von HEIC in JPG lassen sich Bilder einfacher hochladen, teilen, bearbeiten oder in Anwendungen verwenden, die keine HEIC-Dateien akzeptieren."]
    },
    {
      question: "Kann ich die JPG-Qualität auswählen?",
      answer: ["Ja. Der FoxiFile-Konverter bietet einen JPEG-Qualitätsregler von 40 % bis 100 % in Schritten von 5 %. Die Standardeinstellung beträgt 90 %. Höhere Werte erhalten im Allgemeinen mehr sichtbare Details, während niedrigere Werte eine stärkere Kompression anwenden."]
    },
    {
      question: "Kann ich mehrere HEIC-Bilder gleichzeitig umwandeln?",
      answer: ["Ja. Sie können mehrere HEIC- oder HEIF-Bilder hinzufügen und die Stapelverarbeitung verwenden. Nach der Umwandlung können Sie einzelne JPG-Dateien herunterladen oder alle konvertierten Dateien gemeinsam als ZIP herunterladen."]
    },
    {
      question: "Wird das Originalbild bei der Umwandlung von HEIC in JPG ersetzt?",
      answer: ["Nein. Der Konverter erstellt eine neue JPG-Datei zum Herunterladen. Ihre ursprüngliche HEIC- oder HEIF-Datei wird nicht durch die konvertierte Datei ersetzt."]
    }
  ],
  relatedTool: {
    label: "HEIC in JPG umwandeln",
    href: "/tools/heic-to-jpg/"
  }
};

export default heicToJpgArticleDe;