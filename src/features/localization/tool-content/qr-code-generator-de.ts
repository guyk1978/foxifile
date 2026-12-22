import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "QR-Codes für Links, Texte, WLAN und Kontakte erstellen",
  intro: "Erstellen Sie personalisierte QR-Codes direkt in Ihrem Browser. Wählen Sie die enthaltenen Informationen aus, passen Sie das Erscheinungsbild an, prüfen Sie die Vorschau und laden Sie das Ergebnis als PNG-Bild oder SVG-Datei herunter.",
  sections: [
    {
      heading: "Was ist ein QR-Code-Generator?",
      paragraphs: [
        "Ein QR-Code ist ein scanbares Bild, das Informationen wie eine Website-Adresse, eine Textnachricht, WLAN-Verbindungsdaten oder Kontaktinformationen enthalten kann.",
        "Dieses Tool wandelt Ihre Eingaben in einen QR-Code um, der mit einem kompatiblen Smartphone oder QR-Code-Lesegerät gescannt werden kann."
      ]
    },
    {
      heading: "Wofür können Sie einen QR-Code erstellen?",
      paragraphs: [
        "Wählen Sie je nach gewünschtem Inhalt einen von vier Inhaltstypen:"
      ],
      bullets: [
        "Website-URL: Erstellen Sie einen Code, der eine HTTP- oder HTTPS-Website öffnet.",
        "Text: Teilen Sie eine einfache Textnachricht oder andere schriftliche Informationen.",
        "WLAN: Codieren Sie den Netzwerknamen und bei Bedarf das Passwort sowie den Sicherheitstyp.",
        "Kontakt: Erstellen Sie eine vCard mit einem Namen und optionalen Angaben wie Telefonnummer, E-Mail, Organisation, Website und Adresse."
      ]
    },
    {
      heading: "So erstellen Sie einen QR-Code",
      paragraphs: [
        "Wählen Sie die Art der Informationen aus, die Sie codieren möchten, geben Sie die erforderlichen Daten ein und prüfen Sie die Vorschau."
      ],
      bullets: [
        "Wählen Sie URL, Text, WLAN oder Kontakt.",
        "Geben Sie die entsprechenden Informationen in die Felder ein.",
        "Passen Sie bei Bedarf Farben und QR-Code-Einstellungen an.",
        "Prüfen Sie den generierten Code in der Vorschau.",
        "Laden Sie ihn als PNG oder SVG herunter oder kopieren Sie das PNG-Bild, sofern Ihr Browser das Schreiben von Bildern in die Zwischenablage unterstützt."
      ]
    },
    {
      heading: "QR-Code anpassen und herunterladen",
      paragraphs: [
        "Legen Sie die Vordergrund- und Hintergrundfarbe fest. Das Tool warnt Sie außerdem, wenn der Farbkontrast möglicherweise zu niedrig ist.",
        "Wählen Sie eine Größe von 256, 512, 1024 oder 2048 Pixeln, eine Fehlerkorrekturstufe (L, M, Q oder H) und einen Rand von 0 bis 8.",
        "Laden Sie das Ergebnis als PNG-Bild oder SVG-Datei herunter. Sie können das PNG-Bild auch kopieren, wenn Ihr Browser die erforderlichen Zwischenablagefunktionen unterstützt."
      ]
    },
    {
      heading: "Ihre Privatsphäre ist wichtig",
      paragraphs: [
        "Der Inhalt des QR-Codes wird direkt in Ihrem Browser erzeugt. Das Bild wird lokal erstellt; die eingegebenen Informationen müssen dafür nicht an einen externen QR-Code-Dienst übertragen werden.",
        "Beachten Sie, dass ein WLAN-QR-Code Ihr Netzwerkpasswort enthalten kann. Teilen Sie ihn nur mit Personen, denen Sie vertrauen."
      ]
    }
  ],
  articleLink: {
    label: "Erfahren Sie, wie Sie Probleme mit WLAN-QR-Codes beheben",
    href: "/articles/wifi-qr-code-not-working/"
  }
};

export default content;