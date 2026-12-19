import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const removeBackgroundArticleDe: ArticleContent = {
  title: "Bildhintergrund online entfernen – Kostenloser KI-Hintergrundentferner",
  description: "Entferne Bildhintergründe online mit KI. Erstelle transparente PNG-Bilder, bearbeite mehrere Fotos und lade deine Ergebnisse direkt im Browser herunter.",
  intro: "Du benötigst ein transparentes Bild für eine Produktseite, eine Präsentation oder ein Designprojekt? Mit FoxiFile kannst du Bildhintergründe online mithilfe eines KI-Verfahrens entfernen, das in deinem Browser ausgeführt wird. Füge ein oder mehrere Bilder hinzu, bearbeite jedes Bild einzeln, sieh dir das Ergebnis an und lade eine transparente PNG-Datei herunter.",
  readingTime: "8 Min. Lesezeit",
  blocks: [
    s("1. Bildhintergrund online mit KI entfernen",
      p("Das Entfernen eines Bildhintergrunds kann es erleichtern, ein Motiv in Produktangeboten, Präsentationen, Grafiken und Marketingmaterialien zu verwenden. FoxiFile nutzt ein KI-basiertes Bildsegmentierungsmodell, um den Vordergrund zu erkennen und einen transparenten Hintergrund zu erstellen."),
      p("Du kannst das Originalbild und das Ergebnis vor dem Herunterladen in der Vorschau vergleichen. Das exportierte Bild ist eine PNG-Datei mit Transparenz und behält die ursprüngliche Breite und Höhe bei.")
    ),
    s("2. So entfernst du den Hintergrund eines Bildes",
      p("Verwende das ", a("FoxiFile-Tool zum Entfernen von Hintergründen", "/tools/remove-background/"), ", um ein Bild in wenigen Schritten zu bearbeiten."),
      l(
        ["**Tool öffnen:** Rufe die FoxiFile-Seite zum Entfernen von Hintergründen auf."],
        ["**Bilder hinzufügen:** Wähle eine oder mehrere unterstützte Bilddateien aus."],
        ["**Bild auswählen:** Wähle ein Bild aus der Galerie des Arbeitsbereichs."],
        ["**Hintergrund entfernen:** Starte die KI-Verarbeitung für dieses Bild."],
        ["**Ergebnis ansehen:** Vergleiche das Original mit der Version ohne Hintergrund."],
        ["**PNG herunterladen:** Speichere das transparente Bild auf deinem Gerät."]
      ),
      p("Jedes Bild wird einzeln verarbeitet. Du kannst das Ergebnis überprüfen, bevor du entscheidest, welche Dateien du herunterladen möchtest.")
    ),
    s("3. So funktioniert die KI-Hintergrundentfernung in deinem Browser",
      p("FoxiFile verwendet das Bildsegmentierungsmodell BiRefNet-lite über ONNX Runtime Web. Das Bild wird als Modelleingabe mit 512 × 512 Pixeln vorbereitet. Das Modell erzeugt eine Vordergrundmaske. FoxiFile skaliert diese Maske auf die ursprünglichen Bildabmessungen und wendet sie als Transparenz an."),
      p("Die resultierende PNG-Datei behält die ursprüngliche Breite und Höhe. Das Modell erkennt das Motiv automatisch. Die Qualität des Ergebnisses hängt jedoch vom Bild und davon ab, wie deutlich sich das Motiv vom Hintergrund unterscheiden lässt.")
    ),
    s("4. Den Hintergrund eines Bildes transparent machen",
      p("Das Ergebnis ist eine PNG-Datei mit einem Alphakanal. Dadurch bleiben transparente Bereiche durchsichtig, wenn du das Bild über einem anderen Hintergrund platzierst."),
      l(
        ["**Produktfotos:** Platziere ein Produkt für einen Online-Katalog vor einem schlichten Hintergrund."],
        ["**Präsentationen:** Füge eine Person oder einen Gegenstand ohne die ursprüngliche Umgebung in eine Folie ein."],
        ["**Designprojekte:** Kombiniere ein freigestelltes Motiv mit einem neuen Hintergrund."],
        ["**Soziale Medien und Marketing:** Bereite Bilder für Layouts, Banner und Werbegrafiken vor."]
      ),
      p("Die Transparenz bleibt in der heruntergeladenen PNG-Datei erhalten. Wenn du das Ergebnis in ein Format konvertierst, das keine Transparenz unterstützt, können transparente Bereiche mit einer deckenden Farbe gefüllt werden.")
    ),
    s("5. Hintergründe aus mehreren Bildern entfernen",
      p("Wenn du mehrere Fotos vorbereiten möchtest, kannst du mehrere Bilder in denselben FoxiFile-Arbeitsbereich laden. Wähle jedes Bild aus und starte die Hintergrundentfernung einzeln."),
      p("Fertige Ergebnisse können einzeln heruntergeladen werden. Du kannst die erfolgreich bearbeiteten Ergebnisse auch in einem ZIP-Archiv sammeln, anstatt jede PNG-Datei separat herunterzuladen."),
      p("Dieser Arbeitsablauf kann hilfreich sein, wenn du mehrere Produktfotos oder andere Bilder vorbereitest. Die Verarbeitungszeit hängt von deinem Gerät, deinem Browser und den Bildabmessungen ab.")
    ),
    s("6. Deine Bilder werden lokal verarbeitet",
      p("Die Hintergrundentfernung wird in deinem Browser ausgeführt. Die ausgewählten Bilddateien werden lokal auf deinem Gerät verarbeitet und nicht an einen externen Hintergrundentfernungsdienst hochgeladen."),
      p("Der Browser lädt allerdings das Modell und die Laufzeitressourcen herunter, die für diese Funktion benötigt werden. Diese Ressourcen sind von deinen persönlichen Bilddateien getrennt. Sobald die benötigten Ressourcen verfügbar sind, findet die Bildverarbeitung im Browser statt.")
    ),
    s("7. Browser-Kompatibilität und WebGPU-Anforderungen",
      p("Das Tool zum Entfernen von Hintergründen verwendet ONNX Runtime Web mit dem WebGPU-Ausführungsanbieter. Dein Browser und dein Gerät müssen WebGPU unterstützen, damit diese Funktion ausgeführt werden kann."),
      p("Wenn WebGPU nicht verfügbar ist, kann das Tool die Hintergrundentfernung nicht starten. Diese Implementierung bietet für diese Funktion keinen WASM- oder CPU-Ersatz. Verwende einen aktuellen Browser auf einem Gerät mit WebGPU-Unterstützung. Die Verarbeitungsgeschwindigkeit kann je nach Hardware und Bildgröße variieren.")
    ),
    s("8. Welche Bilder eignen sich am besten?",
      p("Die Hintergrundentfernung ist in der Regel einfacher, wenn das Motiv klare Kanten und einen deutlichen Kontrast zur Umgebung hat. Gut beleuchtete Bilder mit einem klar erkennbaren Motiv liefern dem Modell häufig mehr hilfreiche Bildinformationen."),
      l(
        ["**Klare Motivgrenzen:** Objekte, die sich deutlich vom Hintergrund unterscheiden, lassen sich oft leichter segmentieren."],
        ["**Gute Beleuchtung:** Gleichmäßiges Licht kann dabei helfen, sichtbare Details zu erhalten."],
        ["**Ausreichende Bildqualität:** Scharfe Bilder können klarere Kanten liefern als stark komprimierte oder unscharfe Fotos."]
      ),
      p("Feine Haare, transparente Objekte, Bewegungsunschärfe, weiche Schatten, komplizierte Kanten und Szenen mit geringem Kontrast können schwierig sein. KI-Ergebnisse sind nicht garantiert perfekt. Sieh dir das Ergebnis deshalb an, bevor du es in einem fertigen Design oder einer Veröffentlichung verwendest.")
    ),
    s("9. Warum FoxiFile als Online-Hintergrundentferner wählen?",
      p("FoxiFile bietet einen browserbasierten Arbeitsablauf, um Bildhintergründe zu entfernen und transparente Ergebnisse herunterzuladen."),
      l(
        ["**KI-basierte Segmentierung:** Erkenne ein Motiv und erstelle eine Hintergrundmaske."],
        ["**Lokale Bildverarbeitung:** Deine Bilddateien werden im Browser verarbeitet und nicht an einen Hintergrundentfernungsdienst hochgeladen."],
        ["**Transparente PNG-Ausgabe:** Lade Bilder mit Alphakanal herunter."],
        ["**Ursprüngliche Abmessungen:** Das exportierte Bild behält seine ursprüngliche Breite und Höhe."],
        ["**Arbeitsbereich für mehrere Bilder:** Füge mehrere Fotos hinzu und bearbeite sie einzeln."],
        ["**ZIP-Download:** Sammle fertige Ergebnisse in einem Archiv."],
        ["**Keine Desktop-Installation:** Verwende das Tool in einem kompatiblen Browser mit WebGPU-Unterstützung."]
      )
    ),
    s("10. Bildhintergründe mit FoxiFile entfernen",
      p("Ob du Produktfotos vorbereitest, Grafiken für Präsentationen erstellst oder ein Motiv für ein neues Design freistellen möchtest: Mit FoxiFile kannst du unkompliziert transparente PNG-Bilder direkt im Browser erstellen."),
      p("Füge deine Bilder hinzu, bearbeite sie einzeln, überprüfe die Ergebnisse und lade die benötigten PNG-Dateien herunter."),
      p("Starte mit dem ", a("FoxiFile-Tool zum Entfernen von Hintergründen", "/tools/remove-background/"), ".")
    )
  ],
  faqTitle: "Häufig gestellte Fragen",
  faq: [
    {
      question: "Kann ich einen Bildhintergrund entfernen, ohne das Bild hochzuladen?",
      answer: ["Ja. Die Bildverarbeitung findet lokal in deinem Browser statt. Die ausgewählte Bilddatei wird nicht an einen externen Hintergrundentfernungsdienst hochgeladen. Der Browser lädt jedoch das Modell und die benötigten Laufzeitressourcen herunter."]
    },
    {
      question: "Erstellt das Tool einen transparenten Hintergrund?",
      answer: ["Ja. Das Ergebnis wird als PNG-Datei mit Alphakanal exportiert. Transparente Bereiche bleiben in Anwendungen und Formaten transparent, die PNG-Transparenz unterstützen."]
    },
    {
      question: "Kann ich Hintergründe aus mehreren Bildern entfernen?",
      answer: ["Ja. Du kannst mehrere Bilder zum Arbeitsbereich hinzufügen und jedes einzeln bearbeiten. Fertige Ergebnisse lassen sich separat herunterladen oder in einem ZIP-Archiv sammeln."]
    },
    {
      question: "Bleiben die ursprünglichen Bildabmessungen erhalten?",
      answer: ["Ja. Die Vordergrundmaske wird auf die ursprünglichen Bildabmessungen skaliert und auf das Originalbild angewendet. Die exportierte PNG-Datei behält die ursprüngliche Breite und Höhe."]
    },
    {
      question: "Warum startet der Hintergrundentferner in meinem Browser nicht?",
      answer: ["Das Tool benötigt WebGPU über ONNX Runtime Web. Wenn dein Browser oder Gerät WebGPU nicht unterstützt, kann die Hintergrundentfernung nicht gestartet werden. Diese Funktion bietet derzeit keinen WASM- oder CPU-Ersatz."]
    },
    {
      question: "Entfernt die KI jeden Hintergrund perfekt?",
      answer: ["Nein. Die Ergebnisse hängen vom Bild ab. Klare Motivgrenzen und gute Beleuchtung können helfen. Feine Haare, transparente Objekte, Unschärfe, Schatten und Szenen mit geringem Kontrast können schwieriger sein. Überprüfe das Ergebnis, bevor du es verwendest."]
    }
  ],
  relatedTool: {
    label: "Hintergrund entfernen",
    href: "/tools/remove-background/"
  }
};

export default removeBackgroundArticleDe;