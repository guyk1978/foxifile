import type { ArticleContent } from "./types";

const imageColorPickerArticleDe: ArticleContent = {
  title: "Farben online aus einem Bild auswählen",
  description: "Erfahren Sie, wie Sie eine beliebige Farbe aus einem Bild auswählen, HEX-, RGB- und RGBA-Werte erhalten und Farbwerte mit einem kostenlosen Online-Farbpicker sofort kopieren.",
  intro: "Möchten Sie eine Farbe aus einem Foto übernehmen, ein Design nachbilden oder einen bestimmten Farbton exakt bestimmen? Mit einem Online-Farbpicker für Bilder können Sie einen Punkt im Bild auswählen und die genauen Farbwerte auslesen." + " " + "Wählen Sie ein Bild aus, klicken Sie auf die gewünschte Stelle und erhalten Sie die Werte in HEX, RGB und RGBA. Anschließend können Sie den benötigten Farbcode kopieren." + " " + "In dieser Anleitung erfahren Sie, wie Sie Farben aus Bildern auswählen, die verschiedenen Farbformate verstehen, Farbcodes kopieren, den Verlauf der zuletzt ausgewählten Farben verwenden und welche Bildformate und Grenzen unterstützt werden.",
  readingTime: "8 min read",
  blocks: [
    {
      type: "section",
      heading: "Was ist ein Image Color Picker?",
      blocks: [
        { type: "paragraph", content: ["Ein Image Color Picker ist ein Werkzeug, das die Farbe eines Pixels an der von Ihnen ausgewählten Stelle eines Bildes ausliest. Statt einen Farbton mit dem Auge schätzen zu müssen, erhalten Sie die entsprechenden Farbwerte direkt aus dem Bild."] },
        { type: "paragraph", content: ["Das Werkzeug kann unter anderem in folgenden Situationen hilfreich sein:"] },
        { type: "list", items: [["Farben aus Fotos, Illustrationen oder Referenzbildern übernehmen."], ["Eine Farbpalette für ein neues Projekt nachbilden."], ["Farben in einer Benutzeroberfläche oder auf einer Website bestimmen."], ["Farben für Präsentationen, Grafiken und digitale Kunstwerke auswählen."], ["Farben aus einem Logo oder einem visuellen Element übernehmen, das Sie verwenden dürfen."]] },
      ],
    },
    {
      type: "section",
      heading: "So wählen Sie eine Farbe aus einem Bild aus",
      blocks: [
        { type: "paragraph", content: [{ type: "link", label: "Öffnen Sie den Image Color Picker", href: "/tools/image-color-picker/" }, " direkt in Ihrem Browser. Eine Installation oder Registrierung ist nicht erforderlich."] },
        { type: "list", items: [["Wählen Sie ein Bild von Ihrem Gerät aus oder ziehen Sie es per Drag-and-drop in den dafür vorgesehenen Bereich."], ["Unterstützt werden die Formate PNG, JPG, JPEG und WebP."], ["Klicken oder tippen Sie auf die Stelle im Bild, deren Farbe Sie bestimmen möchten."], ["Mit der Tastatur können Sie die Eingabetaste oder die Leertaste drücken, um die Farbe in der Bildmitte auszuwählen."], ["Sehen Sie sich die HEX-, RGB- und RGBA-Werte, die Farbvorschau und die Koordinaten des ausgewählten Pixels an."], ["Kopieren Sie den Farbwert im gewünschten Format."]] },
        { type: "paragraph", content: ["Das Ergebnis entspricht dem ausgewählten Pixel und nicht einer Schätzung der allgemeinen Bildfarbe."] },
      ],
    },
    {
      type: "section",
      heading: "HEX, RGB und RGBA verstehen",
      blocks: [
        { type: "paragraph", content: ["Dieselbe Farbe kann auf verschiedene Arten dargestellt werden. Die Formate HEX, RGB und RGBA werden häufig im digitalen Design und in der Webentwicklung verwendet."] },
        { type: "list", items: [["**HEX:** Ein hexadezimaler Farbwert, der normalerweise aus sechs Zeichen nach dem Zeichen # besteht. Beispiel: #3498DB. Bei einem transparenten Pixel können zusätzlich Informationen zum Alphakanal enthalten sein."], ["**RGB:** Stellt eine Farbe mit drei Komponenten dar: Rot, Grün und Blau. Jeder Wert liegt zwischen 0 und 255. Beispiel: rgb(52, 152, 219)."], ["**RGBA:** Ergänzt das RGB-Format um einen Alphakanal, der die Transparenz angibt. Beispiel: rgba(52, 152, 219, 0.5). Ein Alpha-Wert von 1 bedeutet vollständig deckend, ein Wert von 0 vollständig transparent."]] },
        { type: "paragraph", content: ["Welches Format am besten geeignet ist, hängt von Ihrem Projekt ab. HEX wird häufig in CSS-Stylesheets verwendet, während RGB und RGBA praktisch sein können, wenn Sie mit einzelnen Farbkanälen oder Transparenz arbeiten."] },
      ],
    },
    {
      type: "section",
      heading: "Farbcodes kopieren und wiederverwenden",
      blocks: [
        { type: "paragraph", content: ["Nachdem Sie eine Farbe ausgewählt haben, verwenden Sie die entsprechende Kopierfunktion für das gewünschte Format. Anschließend können Sie den Wert in Ihren Code-Editor, Ihre Grafiksoftware oder Ihr Designprogramm einfügen."] },
        { type: "paragraph", content: ["Mit den Farbcodes können Sie die Farben einer Website aufeinander abstimmen, ein Element einer Benutzeroberfläche nachbilden oder einen bestimmten Farbton in einem Grafikprojekt wiederverwenden. Exakte Farbwerte helfen dabei, ein einheitliches Erscheinungsbild zu erhalten."] },
      ],
    },
    {
      type: "section",
      heading: "Den Verlauf der zuletzt ausgewählten Farben verwenden",
      blocks: [
        { type: "paragraph", content: ["Das Werkzeug speichert bis zu 20 zuletzt ausgewählte Farben im Verlauf der aktuellen Sitzung. Die neueste Farbe wird zuerst angezeigt."] },
        { type: "paragraph", content: ["Wählen Sie eine Farbe aus dem Verlauf aus, um sie erneut aufzurufen und ihre Werte anzusehen. Sie können den Verlauf auch löschen, wenn Sie ihn nicht mehr benötigen."] },
      ],
    },
    {
      type: "section",
      heading: "Unterstützte Bildformate und Größenbeschränkungen",
      blocks: [
        { type: "paragraph", content: ["Der Image Color Picker unterstützt die Bildformate PNG, JPG, JPEG und WebP. Damit die Verarbeitung im Browser zuverlässig funktioniert, gelten folgende Grenzen:"] },
        { type: "list", items: [["Maximale Dateigröße: 50 MB."], ["Maximale Länge einer Bildseite: 32.767 Pixel."], ["Maximale Gesamtpixelzahl: 40 Millionen Pixel."]] },
        { type: "paragraph", content: ["Wenn ein Bild eine dieser Grenzen überschreitet, verkleinern Sie es oder exportieren Sie eine kleinere Version und versuchen Sie es erneut."] },
      ],
    },
    {
      type: "section",
      heading: "Ist es sicher, Farben online aus einem Bild auszuwählen?",
      blocks: [
        { type: "paragraph", content: ["Die Bildverarbeitung findet lokal in Ihrem Browser statt. Das ausgewählte Bild wird nicht zur Farbauswahl auf einen Server hochgeladen."] },
        { type: "paragraph", content: ["Auch die Bildvorschau wird im Browser erstellt. Wenn Sie mit vertraulichen Bildern arbeiten, beachten Sie die Datenschutz- und Datenverarbeitungsrichtlinien Ihrer Organisation und stellen Sie sicher, dass Sie ein vertrauenswürdiges Gerät und einen vertrauenswürdigen Browser verwenden."] },
      ],
    },
    {
      type: "section",
      heading: "Farben direkt aus Ihrem Bild auswählen",
      blocks: [
        { type: "paragraph", content: ["Sie müssen einen Farbton nicht mehr schätzen: Wählen Sie ein Pixel aus, sehen Sie sich seine HEX-, RGB- und RGBA-Werte an und kopieren Sie den benötigten Farbcode."] },
        { type: "paragraph", content: [{ type: "link", label: "Testen Sie den kostenlosen Image Color Picker", href: "/tools/image-color-picker/" }, " direkt in Ihrem Browser."] },
      ],
    },
  ],
  faqTitle: "Häufig gestellte Fragen",
  faq: [
    { question: "Kann ich die Farbe an jeder beliebigen Stelle des Bildes auswählen?", answer: ["Ja. Klicken oder tippen Sie in der Vorschau auf die gewünschte Stelle, um die Farbe des entsprechenden Pixels auszulesen."] },
    { question: "Welche Bildformate werden unterstützt?", answer: ["Unterstützt werden PNG, JPG, JPEG und WebP."] },
    { question: "Kann ich HEX- und RGB-Werte kopieren?", answer: ["Ja. Das Werkzeug zeigt HEX-, RGB- und RGBA-Werte an und bietet für jedes Format eine Kopierfunktion."] },
    { question: "Kann ich Farben aus einem Bild mit Transparenz auswählen?", answer: ["Ja. Wenn das ausgewählte Pixel transparent ist, werden die Transparenzinformationen in den Farbwert aufgenommen."] },
    { question: "Kann ich mehrere Farben aus demselben Bild auswählen?", answer: ["Ja. Sie können nacheinander verschiedene Farben auswählen. Der Verlauf speichert bis zu 20 zuletzt ausgewählte Farben."] },
    { question: "Muss ich eine Software installieren?", answer: ["Nein. Das Werkzeug funktioniert direkt in Ihrem Browser."] },
    { question: "Wird mein Bild auf einen Server hochgeladen?", answer: ["Nein. Die Verarbeitung erfolgt lokal in Ihrem Browser und das Bild wird nicht auf einen Server hochgeladen."] },
    { question: "Was kann ich tun, wenn mein Bild zu groß ist?", answer: ["Prüfen Sie, ob die Datei höchstens 50 MB groß ist, keine Bildseite mehr als 32.767 Pixel hat und das Bild insgesamt nicht mehr als 40 Millionen Pixel enthält. Verkleinern Sie das Bild bei Bedarf und versuchen Sie es erneut."] },
  ],
  relatedTool: { label: "Image Color Picker", href: "/tools/image-color-picker/" },
};

export default imageColorPickerArticleDe;