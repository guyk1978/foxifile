import type { ArticleContentDictionary } from "./types";

export const articleContentDe: ArticleContentDictionary = {
  "wifi-qr-code-not-working": {
    title: "WLAN-QR-Code funktioniert nicht? So beheben Sie das Problem",
    description:
      "Ihr WLAN-QR-Code funktioniert nicht? Erfahren Sie, wie Sie Probleme beim Scannen, Verbinden, mit Passwörtern, Sicherheit und versteckten Netzwerken beheben.",
    intro:
      "Ein WLAN-QR-Code soll die Verbindung mit einem drahtlosen Netzwerk vereinfachen: Einfach scannen und verbinden, ohne das Passwort manuell einzugeben. Manchmal erkennt die Handykamera den Code jedoch nicht, der Scan funktioniert, aber die Verbindung schlägt fehl, oder es erscheint eine Meldung über ein falsches Passwort. Die meisten dieser Probleme haben eine einfache Ursache. In diesem Leitfaden erfahren Sie, woran es liegen kann und wie Sie die häufigsten WLAN-QR-Code-Probleme lösen.",
    readingTime: "8 Min. Lesezeit",
    blocks: [
      {
        type: "section",
        heading: "1. Die Kamera kann den WLAN-QR-Code nicht scannen",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Wenn die Kamera Ihres Smartphones den QR-Code überhaupt nicht erkennt, überprüfen Sie zuerst die Bildqualität. Ein zu kleiner, unscharfer, verzerrter oder schlecht beleuchteter Code lässt sich möglicherweise nur schwer scannen."
            ]
          },
          {
            type: "list",
            items: [
              ["Vergrößern Sie den QR-Code. Wenn er gedruckt ist, versuchen Sie einen größeren Ausdruck."],
              ["Sorgen Sie für einen guten Kontrast. Ein dunkler Code auf hellem Hintergrund lässt sich normalerweise leichter erkennen."],
              ["Vermeiden Sie Spiegelungen und Blendungen, insbesondere wenn der Code auf einem Bildschirm angezeigt wird."],
              ["Achten Sie darauf, dass der gesamte Code einschließlich des weißen Randes sichtbar ist."],
              ["Reinigen Sie die Kameralinse und halten Sie das Smartphone ruhig."],
              ["Probieren Sie die vorinstallierte Kamera-App oder eine andere QR-Scan-Methode aus, die Ihr Gerät unterstützt."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Wenn der QR-Code auf demselben Smartphone angezeigt wird, mit dem Sie ihn scannen möchten, öffnen Sie das Bild auf einem anderen Gerät oder verwenden Sie einen QR-Scanner, der Bilder importieren kann."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "2. Der QR-Code wird erkannt, aber das Smartphone verbindet sich nicht",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Ein erfolgreicher Scan bedeutet nicht automatisch, dass das Smartphone mit dem Netzwerk verbunden ist. Der QR-Code enthält zwar die Netzwerkinformationen, aber das Gerät muss das richtige WLAN finden und die Zugangsdaten überprüfen."
            ]
          },
          {
            type: "list",
            items: [
              ["Prüfen Sie, ob der Router eingeschaltet und das WLAN verfügbar ist."],
              ["Gehen Sie näher an den Router heran und versuchen Sie es erneut."],
              ["Vergewissern Sie sich, dass der auf dem Smartphone angezeigte Netzwerkname dem gewünschten WLAN entspricht."],
              ["Prüfen Sie, ob der Router die maximale Anzahl gleichzeitiger Verbindungen erreicht hat oder Zugriffsbeschränkungen aktiviert sind."],
              ["Schalten Sie das WLAN am Smartphone aus und wieder ein und scannen Sie den Code erneut."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Wenn sich auch andere Geräte nicht verbinden können, liegt das Problem möglicherweise am Router oder an der Internetverbindung und nicht am QR-Code."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "3. Der WLAN-QR-Code meldet ein falsches Passwort",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Dies ist einer der häufigsten Gründe für eine fehlgeschlagene Verbindung über einen WLAN-QR-Code. Der Code kann ein altes Passwort, einen Tippfehler oder die Zugangsdaten eines anderen Netzwerks enthalten."
            ]
          },
          {
            type: "list",
            items: [
              ["Überprüfen Sie das aktuelle WLAN-Passwort in den Router-Einstellungen oder fragen Sie die zuständige Person."],
              ["Achten Sie auf Groß- und Kleinschreibung. Bei Passwörtern wird zwischen beiden unterschieden."],
              ["Prüfen Sie leicht verwechselbare Zeichen wie O und 0 oder l und 1."],
              ["Finden Sie heraus, ob das Router-Passwort geändert wurde, nachdem der QR-Code erstellt wurde."],
              ["Wenn sich der Netzwerkname oder das Passwort geändert hat, erstellen Sie einen neuen QR-Code."]
            ]
          },
          {
            type: "callout",
            title: "Wichtig",
            content: [
              "Ein WLAN-QR-Code wird nicht automatisch aktualisiert, wenn Sie das Router-Passwort ändern. Wer einen alten Code scannt, versucht möglicherweise weiterhin, sich mit den früheren Zugangsdaten zu verbinden."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "4. Sonderzeichen im WLAN-Passwort",
        blocks: [
          {
            type: "paragraph",
            content: [
              "WLAN-Passwörter können Satzzeichen und Sonderzeichen enthalten, zum Beispiel Semikolons, Kommas, Anführungszeichen, umgekehrte Schrägstriche und Doppelpunkte. Bei der Einbettung eines Passworts in einen QR-Code müssen solche Zeichen möglicherweise besonders behandelt werden."
            ]
          },
          {
            type: "paragraph",
            content: [
              "Wenn ein Passwort Sonderzeichen enthält und der QR-Code nicht korrekt erstellt wurde, kann das Gerät einen Teil des Passworts als Formatierungszeichen statt als normalen Text interpretieren. Die Verbindung schlägt dann möglicherweise fehl, obwohl das Passwort richtig aussieht."
            ]
          },
          {
            type: "list",
            items: [
              ["Verwenden Sie einen QR-Code-Generator, der Sonderzeichen in WLAN-Zugangsdaten korrekt kodiert."],
              ["Geben Sie das Passwort sorgfältig ein und vermeiden Sie zusätzliche Leerzeichen am Anfang oder Ende."],
              ["Bearbeiten Sie den kodierten Text nicht manuell, wenn Sie die erforderlichen Escape-Regeln nicht kennen."],
              ["Erstellen Sie einen neuen Code und testen Sie ihn mit dem tatsächlichen Netzwerk."]
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "5. Das WLAN-Netzwerk ist verborgen",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Manche Router sind so eingestellt, dass sie den Netzwerknamen, auch SSID genannt, nicht übertragen. In diesem Fall kann es für ein Gerät schwierig sein, einem verborgenen Netzwerk beizutreten, wenn der QR-Code oder der Scanvorgang diese Einstellung nicht unterstützt."
            ]
          },
          {
            type: "list",
            items: [
              ["Überprüfen Sie den exakten Netzwerknamen einschließlich Groß- und Kleinschreibung sowie Leerzeichen."],
              ["Prüfen Sie, ob der Router die SSID-Ausstrahlung deaktiviert hat."],
              ["Aktivieren Sie beim Erstellen des QR-Codes die Option für ein verborgenes Netzwerk, sofern der Generator sie anbietet."],
              ["Wenn die Verbindung weiterhin fehlschlägt, versuchen Sie, das verborgene Netzwerk manuell in den WLAN-Einstellungen des Geräts hinzuzufügen."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Ein verborgener Netzwerkname ersetzt keine angemessene WLAN-Sicherheit. Verwenden Sie ein starkes Passwort und Sicherheitseinstellungen, die von Ihrem Router und Ihren Geräten unterstützt werden."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "6. Überprüfen Sie den WLAN-Sicherheitstyp",
        blocks: [
          {
            type: "paragraph",
            content: [
              "WLAN-Netzwerke verwenden Sicherheitseinstellungen, die festlegen, wie sich Geräte authentifizieren. Wenn der QR-Code einen anderen Sicherheitstyp angibt als der Router oder das Gerät diese Konfiguration nicht unterstützt, kann die Verbindung scheitern."
            ]
          },
          {
            type: "list",
            items: [
              ["Prüfen Sie den Sicherheitsmodus, der im Router eingestellt ist."],
              ["Stellen Sie sicher, dass der QR-Code mit der passenden Sicherheitsoption erstellt wurde."],
              ["Prüfen Sie, ob das Gerät, das eine Verbindung herstellen soll, die Sicherheitseinstellungen des Routers unterstützt."],
              ["Wenn Sie den Router verwalten, lesen Sie die Dokumentation, bevor Sie Sicherheitseinstellungen ändern."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Verringern Sie nicht einfach die Sicherheit Ihres Netzwerks, nur um ein älteres Gerät zu verbinden. Prüfen Sie zuerst, ob Updates verfügbar sind und welche Sicherheitsmodi das Gerät unterstützt."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "7. Der QR-Code funktioniert auf einem Gerät, aber nicht auf einem anderen",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Smartphones und Betriebssysteme können WLAN-QR-Codes unterschiedlich verarbeiten. Ein Gerät erkennt den Code und bietet eine Verbindung an, während ein anderes möglicherweise nur den kodierten Text anzeigt oder die automatische Verbindung nicht unterstützt."
            ]
          },
          {
            type: "list",
            items: [
              ["Aktualisieren Sie nach Möglichkeit das Betriebssystem und die Kamera-App."],
              ["Versuchen Sie es mit der integrierten Kamera statt mit einer unbekannten Drittanbieter-App."],
              ["Wenn beim Scannen nur Text angezeigt wird, prüfen Sie, ob das Gerät WLAN-Aktionen über QR-Codes unterstützt."],
              ["Versuchen Sie, sich mit demselben Netzwerknamen und Passwort manuell zu verbinden."]
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "8. Erstellen Sie einen neuen WLAN-QR-Code",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Wenn Sie die Netzwerkinformationen überprüft haben und der vorhandene Code weiterhin nicht funktioniert, ist ein neuer QR-Code oft die einfachste Lösung. Verwenden Sie dabei den aktuellen Netzwerknamen, das aktuelle Passwort und die richtigen Sicherheitseinstellungen."
            ]
          },
          {
            type: "list",
            items: [
              ["Öffnen Sie einen WLAN-QR-Code-Generator."],
              ["Geben Sie den exakten Netzwerknamen (SSID) ein."],
              ["Wählen Sie den passenden Sicherheitstyp aus."],
              ["Geben Sie das aktuelle WLAN-Passwort ein, falls das Netzwerk eines verwendet."],
              ["Aktivieren Sie die Option für ein verborgenes Netzwerk, wenn der Netzwerkname nicht übertragen wird."],
              ["Erstellen Sie den Code und speichern Sie ihn in einem klaren, hochwertigen Format."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Sie können einen neuen Code mit dem ",
              {
                type: "link",
                label: "QR-Code-Generator von FoxiFile",
                href: "/tools/qr-code-generator/"
              },
              " erstellen."
            ]
          },
          {
            type: "callout",
            title: "Hinweis zum Datenschutz",
            content: [
              "Ein WLAN-QR-Code enthält die Verbindungsdaten und kann auch das Netzwerkpasswort enthalten. Behandeln Sie den Code daher wie ein Passwort und teilen Sie ihn nur mit vertrauenswürdigen Personen. Das QR-Tool von FoxiFile erstellt den Code direkt in Ihrem Browser; der QR-Code-Inhalt wird vom Generator nicht hochgeladen."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "9. Testen Sie den QR-Code, bevor Sie ihn drucken oder teilen",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Bevor Sie einen WLAN-QR-Code auf einem Poster, einer Speisekarte, einem Informationsblatt für Besucher oder einem Schild anbringen, testen Sie ihn mit einem Smartphone, das noch nicht mit diesem Netzwerk verbunden ist."
            ]
          },
          {
            type: "list",
            items: [
              ["Scannen Sie den Code auf dem gedruckten Exemplar oder in der endgültigen Bilddatei, die Sie verwenden möchten."],
              ["Prüfen Sie, ob der richtige Netzwerkname angezeigt wird."],
              ["Schließen Sie den Verbindungsvorgang ab und kontrollieren Sie, ob das Gerät tatsächlich dem gewünschten Netzwerk beitritt."],
              ["Führen Sie nach Möglichkeit einen weiteren Test mit einem anderen kompatiblen Gerät durch."],
              ["Wiederholen Sie den Test, wenn sich das WLAN-Passwort oder die Netzwerkeinstellungen ändern."]
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "10. Teilen Sie den WLAN-Zugang sicher",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Jede Person, die einen WLAN-QR-Code scannen kann, kann möglicherweise die darin enthaltenen Zugangsdaten erhalten. Veröffentlichen Sie den Code eines privaten Netzwerks daher nicht an einem Ort, der für unbefugte Personen zugänglich ist."
            ]
          },
          {
            type: "list",
            items: [
              ["Erwägen Sie ein separates Gastnetzwerk für Besucher."],
              ["Verwenden Sie ein starkes Passwort und ändern Sie es, wenn es offengelegt wurde."],
              ["Bringen Sie gedruckte QR-Codes nur an Orten an, die für die vorgesehenen Personen zugänglich sind."],
              ["Überprüfen Sie regelmäßig die Router-Einstellungen und die Zugriffsrechte des Gastnetzwerks."]
            ]
          }
        ]
      }
    ],
    faqTitle: "Häufig gestellte Fragen",
    faq: [
      {
        question: "Warum wird mein WLAN-QR-Code gescannt, aber die Verbindung funktioniert nicht?",
        answer: [
          "Der Code enthält möglicherweise einen falschen Netzwerknamen, ein altes Passwort oder eine Sicherheitseinstellung, die nicht zum Router passt. Das Netzwerk kann auch nicht verfügbar sein, oder das Gerät unterstützt die automatische Verbindung über QR-Codes nicht."
        ]
      },
      {
        question: "Funktioniert ein WLAN-QR-Code nach einer Passwortänderung nicht mehr?",
        answer: [
          "Ja. Der Code enthält die Zugangsdaten, die bei seiner Erstellung eingegeben wurden. Wenn Sie das Router-Passwort ändern, erstellen und teilen Sie einen neuen QR-Code."
        ]
      },
      {
        question: "Können Sonderzeichen dazu führen, dass ein WLAN-QR-Code nicht funktioniert?",
        answer: [
          "Ja, wenn der Generator diese Zeichen nicht korrekt kodiert. Verwenden Sie einen Generator, der Sonderzeichen unterstützt, und testen Sie den erstellten Code mit Ihrem Netzwerk."
        ]
      },
      {
        question: "Kann ich einen QR-Code für ein verborgenes WLAN-Netzwerk verwenden?",
        answer: [
          "Oft ja, sofern der Generator die Option für verborgene Netzwerke unterstützt und das scannende Gerät mit dem Verbindungsablauf kompatibel ist. Bei manchen Geräten müssen die Netzwerkinformationen möglicherweise manuell eingegeben werden."
        ]
      },
      {
        question: "Warum funktioniert mein QR-Code auf Android, aber nicht auf dem iPhone oder umgekehrt?",
        answer: [
          "Die Kompatibilität kann je nach Gerät und Betriebssystem unterschiedlich sein. Aktualisieren Sie das Gerät, probieren Sie die integrierte Kamera aus und prüfen Sie, ob die automatische WLAN-Verbindung über QR-Codes unterstützt wird."
        ]
      },
      {
        question: "Ist es sicher, einen WLAN-QR-Code zu teilen?",
        answer: [
          "Ein WLAN-QR-Code kann Personen, die ihn scannen, die Zugangsdaten des Netzwerks offenlegen. Teilen Sie ihn nur mit den vorgesehenen Personen und erwägen Sie ein separates Gastnetzwerk für Besucher."
        ]
      }
    ],
    relatedTool: {
      label: "WLAN-QR-Code erstellen",
      href: "/tools/qr-code-generator/"
    }
  }
};

export default articleContentDe;