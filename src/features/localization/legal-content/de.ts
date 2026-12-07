
import type { LegalContentDictionary } from "../types/legal-content";

export const legalContent: LegalContentDictionary = {
  about: {
    title: "Über FoxiFile",
    intro: "Einfache und praktische Werkzeuge für die Arbeit mit PDF-Dateien und Bildern.",
    blocks: [
      {
        type: "section",
        heading: "Was ist FoxiFile?",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile ist eine Online-Sammlung von Werkzeugen, die den Zugang zu häufig benötigten Funktionen für PDF-Dateien und Bilder erleichtern sollen. Ziel ist es, eine unkomplizierte und übersichtliche Nutzung zu ermöglichen, damit alltägliche Aufgaben mit Dateien ohne unnötige Komplexität erledigt werden können.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Unser Ansatz",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile legt Wert auf praktische Funktionen, eine übersichtliche Benutzeroberfläche und leicht verständliche Werkzeuge. Wir möchten nützliche Dateioperationen über eine einfache Website zugänglich machen.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Wer betreibt FoxiFile?",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile wird unabhängig von Guy Korenhauzer betrieben.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Fragen oder Feedback",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Wenn Sie eine Frage haben, ein Problem feststellen oder Feedback geben möchten, besuchen Sie bitte unsere Seite ",
              {
                type: "link",
                label: "Kontakt",
                href: "/contact",
              },
              ".",
            ],
          },
        ],
      },
    ],
  },
  contact: {
    title: "Kontakt",
    intro: "Haben Sie Fragen, Feedback oder benötigen Sie Hilfe mit FoxiFile?",
    blocks: [
      {
        type: "section",
        heading: "Kontakt aufnehmen",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Bei allgemeinen Fragen, technischen Problemen, Feedback oder datenschutzbezogenen Anliegen können Sie den Betreiber der Website per E-Mail kontaktieren.",
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Betreiber der Website",
        blocks: [
          {
            type: "paragraph",
            content: ["Guy Korenhauzer"],
          },
          {
            type: "paragraph",
            content: ["FoxiFile"],
          },
        ],
      },
      {
        type: "section",
        heading: "Wenn Sie uns kontaktieren",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Bitte beschreiben Sie Ihre Frage oder Ihr Problem möglichst genau. Wenn Sie ein technisches Problem melden, geben Sie den Namen des Tools und die Schritte an, die zu dem Problem geführt haben. Senden Sie keine sensiblen Dateien oder persönlichen Informationen per E-Mail, es sei denn, dies ist für die Bearbeitung Ihrer Anfrage erforderlich.",
            ],
          },
        ],
      },
    ],
  },
  privacy: {
    title: "Datenschutzerklärung",
    intro:
      "Diese Erklärung beschreibt, wie FoxiFile Informationen verarbeiten kann, wenn Sie die Website besuchen oder ihre Dienste nutzen.",
    blocks: [
      {
        type: "updated",
        label: "Zuletzt aktualisiert:",
        date: "5. November 2026",
      },
      {
        type: "section",
        heading: "1. Websitebetreiber",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile wird von Guy Korenhauzer betrieben. Bei Fragen zu dieser Erklärung können Sie uns unter ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              " kontaktieren.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "2. Geltungsbereich dieser Erklärung",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Diese Erklärung gilt für die FoxiFile-Website und die dort angebotenen Tools. Sie beschreibt, welche Informationen verarbeitet werden können, wenn Sie die Website besuchen, ihre Funktionen nutzen oder uns kontaktieren.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "3. Dateien, die Sie verarbeiten lassen",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile bietet Tools zur Bearbeitung von PDF-Dateien und Bildern. Die von Ihnen ausgewählten Dateien werden verwendet, um den von Ihnen angeforderten Vorgang auszuführen.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Sie sollten nicht davon ausgehen, dass Dateien dauerhaft gespeichert werden. Die Verarbeitung hängt vom jeweiligen Tool und dessen Funktionsweise ab. Vermeiden Sie das Hochladen von Dateien mit sensiblen oder vertraulichen Informationen, es sei denn, dies ist erforderlich und Sie verstehen, wie das betreffende Tool funktioniert.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "4. Informationen, die erfasst werden können",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Je nachdem, wie Sie die Website nutzen, können unter anderem folgende Informationen erfasst oder verarbeitet werden:",
            ],
          },
          {
            type: "list",
            items: [
              ["Technische Informationen wie Browsertyp, Betriebssystem, Gerätetyp und Verbindungsdaten."],
              ["Nutzungsdaten wie besuchte Seiten, verwendete Tools und Interaktionen mit der Website."],
              ["Informationen, die Sie uns bei einer Kontaktaufnahme freiwillig mitteilen, beispielsweise Ihre E-Mail-Adresse und den Inhalt Ihrer Nachricht."],
              ["Technische Informationen, die erforderlich sind, um die Sicherheit, den Betrieb und die Verfügbarkeit der Website zu gewährleisten."],
            ],
          },
          {
            type: "paragraph",
            content: [
              "Welche Informationen tatsächlich verarbeitet werden, kann je nach den von Ihnen genutzten Funktionen und der Konfiguration der verfügbaren Dienste variieren.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "5. Wie Informationen verwendet werden können",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Informationen können für folgende Zwecke verwendet werden:",
            ],
          },
          {
            type: "list",
            items: [
              ["Bereitstellung und Wartung der Tools und Funktionen von FoxiFile."],
              ["Beantwortung von Fragen, Supportanfragen und Feedback."],
              ["Erkennung technischer Probleme sowie Verbesserung der Leistung und Benutzerfreundlichkeit."],
              ["Schutz der Website, Verhinderung missbräuchlicher Nutzung und Gewährleistung der Sicherheit."],
              ["Analyse der Website-Nutzung und Bewertung möglicher Verbesserungen."],
              ["Erfüllung geltender gesetzlicher Verpflichtungen."],
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "6. Analysedienste",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile kann Analysedienste von Drittanbietern, beispielsweise Google Analytics, integrieren, um besser zu verstehen, wie Besucher die Website nutzen, und um ihre Funktionen zu verbessern.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Solche Dienste können Nutzungsdaten und technische Informationen mithilfe von Cookies oder ähnlichen Technologien erfassen. Ob diese Dienste eingesetzt werden, hängt von ihrer Implementierung und Konfiguration auf der Website ab.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "7. Werbedienste",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile kann Werbedienste von Drittanbietern, beispielsweise Google AdSense, integrieren, um Anzeigen auf der Website darzustellen.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Wenn solche Dienste integriert werden, können Werbeanbieter Cookies oder ähnliche Technologien verwenden, um Anzeigen entsprechend ihren eigenen Richtlinien und den geltenden Einstellungen bereitzustellen, zu messen und zu personalisieren.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "8. Cookies und ähnliche Technologien",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Die Website kann Cookies und ähnliche Technologien verwenden, um bestimmte Funktionen bereitzustellen, Einstellungen zu speichern, die Nutzung der Website zu analysieren und gegebenenfalls Analyse- oder Werbedienste anzubieten.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Sie können Cookies über die Einstellungen Ihres Browsers kontrollieren oder löschen. Das Deaktivieren bestimmter Cookies kann die Funktion einiger Website-Funktionen beeinträchtigen.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Weitere Informationen finden Sie in unserer ",
              {
                type: "link",
                label: "Cookie-Richtlinie",
                href: "/cookies",
              },
              ".",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "9. Weitergabe von Informationen und Dienstleister",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile verkauft wissentlich keine personenbezogenen Informationen. Informationen können an externe Dienstleister weitergegeben werden, wenn dies erforderlich ist, um die Website zu hosten, zu schützen, zu warten oder ihre Funktionen bereitzustellen sowie gegebenenfalls Analyse- oder Werbedienste anzubieten.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Diese Dienstleister können Informationen gemäß ihren eigenen Bedingungen und Datenschutzrichtlinien verarbeiten. Informationen können außerdem offengelegt werden, wenn dies gesetzlich vorgeschrieben ist oder zum Schutz der Rechte, der Sicherheit oder des Betriebs der Website erforderlich ist.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "10. Verarbeitung von Informationen in anderen Ländern",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Die von der Website genutzten Dienstleister können in verschiedenen Ländern tätig sein. Daher können Informationen außerhalb Ihres Wohnsitzlandes verarbeitet oder gespeichert werden, vorbehaltlich der geltenden Gesetze und gegebenenfalls erforderlicher geeigneter Schutzmaßnahmen.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "11. Speicherung von Informationen",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Informationen werden nur so lange gespeichert, wie es für die in dieser Erklärung beschriebenen Zwecke, die Erfüllung gesetzlicher Verpflichtungen, die Beilegung von Streitigkeiten und die Durchsetzung geltender Vereinbarungen erforderlich ist.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Die Speicherdauer kann je nach Art der Informationen, Zweck der Verarbeitung und Anforderungen der Dienstleister variieren.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "12. Ihre Datenschutzrechte",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Abhängig von Ihrem Wohnsitz und den geltenden Datenschutzgesetzen können Sie Rechte in Bezug auf Ihre personenbezogenen Daten haben. Dazu können das Recht auf Auskunft, Berichtigung oder Löschung, das Recht auf Widerspruch gegen bestimmte Verarbeitungen sowie der Widerruf einer Einwilligung gehören, wenn die Verarbeitung auf einer solchen Einwilligung beruht.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Bei Fragen oder Anliegen zum Datenschutz kontaktieren Sie uns bitte unter ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ". Vor der Bearbeitung bestimmter Anfragen müssen wir möglicherweise Ihre Identität überprüfen.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "13. Datenschutz von Kindern",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile richtet sich nicht an Kinder, die nach geltendem Recht noch nicht alt genug sind, den Dienst selbstständig zu nutzen. Wir erfassen wissentlich keine personenbezogenen Daten von Kindern ohne eine gegebenenfalls gesetzlich erforderliche Zustimmung. Wenn Sie vermuten, dass ein Kind uns personenbezogene Informationen übermittelt hat, kontaktieren Sie uns bitte, damit wir den Sachverhalt prüfen können.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "14. Sicherheit",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Wir ergreifen angemessene Maßnahmen, um die Website und die darüber verarbeiteten Informationen zu schützen. Allerdings kann keine Methode der elektronischen Übertragung oder Speicherung absolute Sicherheit gewährleisten.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Wir empfehlen Ihnen, sensible oder vertrauliche Informationen nicht per E-Mail zu versenden und nicht in zu verarbeitende Dateien aufzunehmen, sofern dies nicht erforderlich ist.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "15. Änderungen dieser Erklärung",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Wir können diese Datenschutzerklärung gelegentlich aktualisieren, um Änderungen an der Website, ihren Funktionen oder den gesetzlichen Anforderungen zu berücksichtigen. Das Datum der letzten Aktualisierung wird am Anfang dieser Seite angezeigt.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "16. Kontakt",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Wenn Sie Fragen, Kommentare oder Anliegen zu dieser Datenschutzerklärung haben, können Sie uns unter ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              " schreiben.",
            ],
          },
        ],
      },
    ],
  },
  cookies: {
    title: "Cookie-Richtlinie",
    intro:
      "Diese Seite erläutert, wie FoxiFile Cookies und ähnliche Speichertechnologien im Browser verwenden kann.",
    blocks: [
      {
        type: "updated",
        label: "Zuletzt aktualisiert:",
        date: "5. November 2026",
      },
      {
        type: "section",
        heading: "1. Was sind Cookies?",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Cookies sind kleine Textdateien, die Websites in Ihrem Browser speichern können. Sie können dazu dienen, Einstellungen zu speichern, die Funktionalität einer Website aufrechtzuerhalten, die Nutzung zu verstehen und Werbung zu unterstützen.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Zu ähnlichen Technologien gehören lokaler Speicher (Local Storage), Sitzungsspeicher (Session Storage), Pixel, Tags und andere browserbasierte Kennungen. In dieser Richtlinie verwenden wir den Begriff „Cookies“ allgemein auch für solche Technologien, sofern nicht anders angegeben.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "2. Derzeit festgestellte Technologien",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Der zur Erstellung dieser Richtlinie überprüfte Website-Code verwendet den lokalen Browserspeicher, um das vom Besucher gewählte Erscheinungsbild zu speichern. Dadurch kann die Website bei späteren Besuchen das ausgewählte helle oder dunkle Design wieder anzeigen.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Der lokale Speicher ist kein herkömmliches HTTP-Cookie. Die Daten werden im Browser gespeichert und können in der Regel über dessen Einstellungen gelöscht werden.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Im bei der Erstellung dieser Richtlinie überprüften Code wurde keine Integration von Google Analytics oder Google AdSense festgestellt. Die Hosting-Infrastruktur, das Verhalten des Browsers und künftige Integrationen können jedoch weitere Technologien einbeziehen. Daher sollte die aktive Konfiguration der Website vor dem Start und bei jeder Änderung überprüft werden.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "3. Arten von Technologien, die verwendet werden können",
        blocks: [
          {
            type: "subsection",
            heading: "Notwendige und funktionale Technologien",
            blocks: [
              {
                type: "paragraph",
                content: [
                  "Diese Technologien können für den Betrieb der Website erforderlich sein, zur Sicherheit beitragen und Einstellungen wie das ausgewählte Erscheinungsbild speichern.",
                ],
              },
            ],
          },
          {
            type: "subsection",
            heading: "Analysetechnologien",
            blocks: [
              {
                type: "paragraph",
                content: [
                  "Eine mögliche zukünftige Integration von Google Analytics wird erwogen. Wenn dieser Dienst aktiviert wird, könnte er uns dabei helfen, zu verstehen, wie Besucher die Website nutzen, welche Seiten und Tools sie aufrufen und wie leistungsfähig die Website ist.",
                ],
              },
            ],
          },
          {
            type: "subsection",
            heading: "Werbetechnologien",
            blocks: [
              {
                type: "paragraph",
                content: [
                  "Google AdSense könnte künftig eingeführt werden. Wenn dieser Dienst aktiviert wird, könnten Technologien eingesetzt werden, um Werbung anzuzeigen, ihre Leistung zu messen, wiederholte Anzeigen zu begrenzen und Werbung zu personalisieren, soweit dies zulässig ist und die geltenden Einwilligungsanforderungen erfüllt werden.",
                ],
              },
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "4. Ihre Wahlmöglichkeiten",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Sie können Cookies und Daten im lokalen Speicher in der Regel über die Einstellungen Ihres Browsers verwalten oder löschen. Das Blockieren oder Löschen dieser Technologien kann gespeicherte Einstellungen oder bestimmte Funktionen der Website beeinträchtigen.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Wenn künftig nicht notwendige Analyse- oder Werbetechnologien eingeführt werden, stellt FoxiFile einen geeigneten Einwilligungsmechanismus bereit, sofern dies nach geltendem Recht oder den Richtlinien der jeweiligen Dienste erforderlich ist. Informationen zu den verfügbaren Auswahlmöglichkeiten und zum Widerruf der Einwilligung werden bereitgestellt, sobald diese Mechanismen eingerichtet sind.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "5. Technologien von Drittanbietern",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Wenn Google Analytics oder Google AdSense aktiviert wird, können diese Anbieter eigene Cookies oder ähnliche Technologien verwenden und Informationen gemäß ihren jeweiligen Richtlinien und Nutzungsbedingungen verarbeiten.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Die jeweiligen Anbieter, Zwecke, Technologien und Einstellungen werden näher beschrieben, sobald diese Dienste eingerichtet sind.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "6. Aktualisierungen dieser Richtlinie",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Diese Richtlinie kann aktualisiert werden, wenn die Website zusätzliche Cookies oder ähnliche Technologien verwendet oder sich ihre Konfiguration ändert. Besucher sollten diese Seite regelmäßig auf Aktualisierungen überprüfen.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "7. Kontakt",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Bei Fragen zu dieser Cookie-Richtlinie können Sie den Betreiber der Website kontaktieren: ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ".",
            ],
          },
          {
            type: "paragraph",
            content: ["Guy Korenhauzer — FoxiFile"],
          },
        ],
      },
    ],
  },
  terms: {
    title: "Nutzungsbedingungen",
    intro: "Bitte lesen Sie diese Bedingungen, bevor Sie FoxiFile nutzen.",
    blocks: [
      {
        type: "updated",
        label: "Zuletzt aktualisiert:",
        date: "5. November 2026",
      },
      {
        type: "section",
        heading: "1. Über diese Bedingungen",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Diese Nutzungsbedingungen regeln Ihren Zugriff auf die FoxiFile-Website und ihre Tools sowie deren Nutzung. Die Website wird unabhängig von Guy Korenhauzer betrieben. Indem Sie auf FoxiFile zugreifen oder die Website nutzen, erklären Sie sich mit diesen Bedingungen einverstanden. Wenn Sie nicht einverstanden sind, nutzen Sie die Website bitte nicht.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "2. Zulässige Nutzung",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Sie dürfen FoxiFile nur für rechtmäßige Zwecke und in Übereinstimmung mit diesen Bedingungen nutzen. Sie sind dafür verantwortlich, dass Ihre Nutzung der Website den geltenden Gesetzen entspricht und die Rechte anderer nicht verletzt.",
            ],
          },
          {
            type: "paragraph",
            content: ["Sie dürfen nicht:"],
          },
          {
            type: "list",
            items: [
              ["Die Website für rechtswidrige, betrügerische oder schädliche Zwecke nutzen."],
              ["Versuchen, den Betrieb oder die Sicherheit der Website zu beeinträchtigen."],
              ["Versuchen, sich unbefugten Zugriff auf Systeme oder Daten zu verschaffen."],
              ["Automatisierte Mittel einsetzen, um die Website zu stören, zu überlasten oder unzulässig darauf zuzugreifen."],
              ["Inhalte hochladen, verarbeiten oder verbreiten, zu deren Nutzung Sie nicht berechtigt sind."],
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "3. Ihre Dateien und Inhalte",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Sie bleiben für die Dateien und Inhalte verantwortlich, die Sie mit FoxiFile verwenden. Sie müssen über alle Rechte und Genehmigungen verfügen, die für die Verarbeitung dieser Dateien erforderlich sind. Sie sind dafür verantwortlich, eigene Kopien der Originaldateien aufzubewahren und die von den Tools erzeugten Ergebnisse zu überprüfen.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "4. Tools und Ergebnisse",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile stellt Tools für gängige Dateioperationen bereit. Die Ergebnisse können je nach Dateiformat, Dateizustand, Browserfunktionen und anderen technischen Faktoren variieren. Wir garantieren nicht, dass jedes Tool mit jeder Datei funktioniert oder Ergebnisse liefert, die allen Anforderungen der Nutzer entsprechen.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Sie sollten die Ausgabe überprüfen, bevor Sie sich darauf verlassen, sie weitergeben oder die Originaldatei löschen.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "5. Verfügbarkeit und Änderungen",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Wir können jeden Teil von FoxiFile jederzeit aktualisieren, ändern, aussetzen oder einstellen. Wir garantieren weder eine ununterbrochene Verfügbarkeit noch, dass die Website jederzeit fehlerfrei ist.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "6. Geistiges Eigentum",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Der Name FoxiFile, das Branding, das Website-Design und die ursprünglichen Website-Inhalte sind durch die geltenden Gesetze zum Schutz geistigen Eigentums geschützt. Diese Bedingungen übertragen Ihnen keine Eigentumsrechte an diesen Materialien. Sie dürfen Website-Materialien nicht kopieren oder kommerziell verwerten, es sei denn, dies ist gesetzlich erlaubt oder wurde zuvor genehmigt.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "7. Dienste und Links Dritter",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Die Website kann Links zu Diensten Dritter oder Integrationen mit solchen Diensten enthalten. Für diese Dienste gelten deren eigene Bedingungen und Richtlinien. Wir übernehmen keine Verantwortung für Websites, Dienste oder Inhalte Dritter.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "8. Haftungsausschluss und Haftungsbeschränkung",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Soweit nach geltendem Recht zulässig, wird FoxiFile ohne ausdrückliche oder stillschweigende Garantien, die rechtlich ausgeschlossen werden dürfen, „wie besehen“ und „nach Verfügbarkeit“ bereitgestellt. Nichts in diesen Bedingungen schließt Rechte oder Haftung aus oder beschränkt diese, soweit ein solcher Ausschluss oder eine solche Beschränkung nach geltendem Recht unzulässig ist.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "9. Änderungen dieser Bedingungen",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Diese Bedingungen können von Zeit zu Zeit aktualisiert werden. Die jeweils aktuelle Version wird mit ihrem Aktualisierungsdatum auf dieser Seite veröffentlicht. Wenn Sie FoxiFile nach einer Aktualisierung weiterhin nutzen, erkennen Sie die überarbeiteten Bedingungen an, soweit dies nach geltendem Recht zulässig ist.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "10. Kontakt",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Fragen zu diesen Bedingungen können Sie an folgende Adresse senden: ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ".",
            ],
          },
        ],
      },
    ],
  },
  disclaimer: {
    title: "Haftungsausschluss",
    intro: "Wichtige Informationen zur Nutzung von FoxiFile und seinen Tools.",
    blocks: [
      {
        type: "section",
        heading: "Allgemeine Informationen",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile stellt Online-Tools für die Bearbeitung von PDF-Dateien und Bildern bereit. Die Website und ihre Tools dienen allgemeinen Informationszwecken und praktischen Anwendungen. Sie ersetzen keine professionelle Beratung, wenn eine solche erforderlich ist.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Genauigkeit der Ergebnisse",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Obwohl wir uns bemühen, nützliche und zuverlässige Tools bereitzustellen, können wir nicht garantieren, dass jeder Vorgang bei jeder Datei oder in jeder Situation ein vollständiges, genaues oder geeignetes Ergebnis liefert. Überprüfen Sie bearbeitete Dateien immer, bevor Sie sich auf sie verlassen.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Originaldateien aufbewahren",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Sie sind dafür verantwortlich, Sicherungskopien Ihrer Originaldateien aufzubewahren. Löschen Sie keine Originaldatei und verlassen Sie sich nicht auf eine Ausgabedatei als einzige Kopie, bevor Sie geprüft haben, dass das Ergebnis korrekt und verwendbar ist.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Ihre Verantwortung",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Sie sind für die Dateien verantwortlich, die Sie verarbeiten lassen, für die Rechte, die Sie an diesen Dateien besitzen, und dafür, wie Sie die resultierenden Ausgaben verwenden oder verbreiten. Stellen Sie sicher, dass Ihre Nutzung den geltenden Gesetzen und allen Verpflichtungen in Bezug auf Ihre Inhalte entspricht.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Dienste Dritter",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Verweise oder Links zu Produkten und Diensten Dritter werden Ihnen der Einfachheit halber zur Verfügung gestellt. Sie stellen nicht zwangsläufig eine Empfehlung oder Befürwortung dar. Ihre Verfügbarkeit und Bedingungen können sich ändern.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Keine professionelle Beratung",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile bietet keine Rechts-, Finanz-, Medizin- oder sonstige gesetzlich regulierte professionelle Beratung an. Wenden Sie sich an eine qualifizierte Fachperson, wenn Sie eine auf Ihre persönliche Situation zugeschnittene Beratung benötigen.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Kontakt",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Wenn Sie Fragen zu diesem Haftungsausschluss haben, kontaktieren Sie uns bitte unter ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ".",
            ],
          },
        ],
      },
    ],
  },
};
