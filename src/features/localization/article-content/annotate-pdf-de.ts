import type { ArticleContent } from "./types";

const annotatePdfArticleDe: ArticleContent = {
  title: "PDF annotieren: Markierungen, Notizen und Zeichnungen online hinzufügen",
  description: "Erfahren Sie, wie Sie ein PDF online annotieren, Text hervorheben, Notizen hinzufügen, Pfeile zeichnen und Ihr kommentiertes Dokument speichern.",
  intro: "Mit PDF-Annotationen können Sie wichtige Informationen hervorheben, Kommentare hinzufügen und bestimmte Bereiche direkt auf den Seiten eines Dokuments markieren. Ob Sie einen Bericht prüfen, Lernmaterial bearbeiten oder ein Dokument für andere vorbereiten – Anmerkungen erleichtern das Lesen und die Zusammenarbeit. Diese Anleitung zeigt Ihnen, wie Sie ein PDF online mit Hervorhebungen, Notizen und Zeichnungen annotieren.",
  readingTime: "8 Min. Lesezeit",
  blocks: [
    {
      type: "section",
      heading: "Was bedeutet es, ein PDF zu annotieren?",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Ein PDF zu annotieren bedeutet, visuelle Markierungen oder Kommentare auf den Dokumentseiten hinzuzufügen, ohne den ursprünglichen Inhalt neu zu schreiben. Sie können Textstellen hervorheben, Notizen einfügen, Linien zeichnen oder wichtige Bereiche umrahmen."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Die Anmerkungen werden über dem Seiteninhalt angezeigt. Sie helfen dabei, Informationen zu erklären, zu ordnen oder hervorzuheben, während der ursprüngliche Dokumentinhalt erhalten bleibt."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Warum sollte man ein PDF annotieren?",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Anmerkungen machen Dokumente leichter verständlich und schneller erfassbar. Sie helfen dabei, wichtige Informationen wiederzufinden und Rückmeldungen zu geben, ohne den ursprünglichen Text zu verändern."
          ]
        },
        {
          type: "list",
          items: [
            ["Lernen: ", "Markieren Sie wichtige Ideen und fügen Sie Erinnerungen zu Ihren Lernunterlagen hinzu."],
            ["Arbeit: ", "Kennzeichnen Sie Abschnitte in Berichten, Angeboten oder Projektdokumenten, die geprüft werden müssen."],
            ["Überarbeitung: ", "Ergänzen Sie Kommentare und visuelle Hinweise, um die Durchsicht zu erleichtern."],
            ["Zusammenarbeit: ", "Bereiten Sie eine kommentierte Kopie vor, um Ihre Beobachtungen mit anderen zu teilen."]
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "So annotieren Sie ein PDF online",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Mit einem Online-PDF-Annotierungstool können Sie Markierungen direkt im Browser hinzufügen. Der allgemeine Ablauf ist einfach:"
          ]
        },
        {
          type: "list",
          items: [
            ["Öffnen Sie das Tool: ", { type: "link", label: "Starten Sie das PDF-Annotierungstool", href: "/tools/annotate-pdf/" }, " und öffnen Sie den Arbeitsbereich."],
            ["Laden Sie Ihr Dokument: ", "Wählen Sie die PDF-Datei aus, die Sie annotieren möchten."],
            ["Wählen Sie ein Werkzeug: ", "Nutzen Sie den Textmarker, Notizen, Freihandzeichnungen, Linien, Pfeile oder Rechtecke."],
            ["Fügen Sie Anmerkungen hinzu: ", "Klicken oder ziehen Sie auf der Seite, um Ihre Markierungen zu platzieren."],
            ["Prüfen Sie das Ergebnis: ", "Gehen Sie die Seiten durch und kontrollieren Sie die Position Ihrer Anmerkungen."],
            ["Exportieren Sie das Dokument: ", "Laden Sie das annotierte PDF herunter, wenn Sie fertig sind."]
          ]
        },
        {
          type: "callout",
          title: "Tipp",
          content: [
            "Bewahren Sie vor dem Bearbeiten eine Kopie des ursprünglichen PDFs auf. So können Sie bei Bedarf jederzeit zum unveränderten Dokument zurückkehren."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "So markieren Sie Text in einem PDF",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Mit Hervorhebungen können Sie wichtige Sätze, Zahlen oder Textpassagen sichtbar machen. Wählen Sie das Hervorhebungswerkzeug und eine Farbe aus. Ziehen Sie anschließend den Zeiger über den Bereich, den Sie markieren möchten."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Verwenden Sie möglichst wenige Farben und legen Sie eine einheitliche Bedeutung für jede Farbe fest. Beispielsweise kann eine Farbe für zentrale Aussagen und eine andere für Punkte stehen, die noch überprüft werden müssen."
          ]
        },
        {
          type: "paragraph",
          content: [
            "In diesem Tool wird die Hervorhebung über dem Seiteninhalt gezeichnet. Der ursprüngliche PDF-Text wird dabei weder ausgewählt noch verändert."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "So fügen Sie Notizen und Kommentare hinzu",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Mit Notizen können Sie eine Erklärung, Frage oder Erinnerung an einer bestimmten Stelle im Dokument hinterlassen. Wählen Sie das Notizwerkzeug, klicken Sie auf die Seite und geben Sie den gewünschten Text ein, wenn Sie dazu aufgefordert werden."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Platzieren Sie Notizen in der Nähe der betreffenden Textstelle, ohne wichtige Informationen zu verdecken. Halten Sie Kommentare kurz und präzise, damit andere Leser ihren Zweck schnell verstehen."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "So zeichnen Sie, fügen Pfeile hinzu und markieren wichtige Bereiche",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Zeichenwerkzeuge sind hilfreich, wenn Sie Zusammenhänge zeigen, einen Bereich einrahmen oder die Aufmerksamkeit auf ein visuelles Element lenken möchten. Je nach Bedarf können Sie Freihandzeichnungen, Linien, Pfeile oder Rechtecke verwenden."
          ]
        },
        {
          type: "list",
          items: [
            ["Freihandzeichnung: ", "Kreisen Sie ein Element ein oder zeichnen Sie eine freie Markierung."],
            ["Linie: ", "Trennen Sie Bereiche optisch oder unterstreichen Sie ein Element."],
            ["Pfeil: ", "Weisen Sie gezielt auf einen Teil einer Grafik, eines Bildes oder einer Tabelle hin."],
            ["Rechteck: ", "Rahmen Sie einen Bereich ein, damit er besser auffällt."]
          ]
        },
        {
          type: "paragraph",
          content: [
            "Sie können eine Farbe auswählen und die Linienstärke anpassen. Vermeiden Sie zu viele Markierungen: Eine übersichtliche Anmerkung ist meist hilfreicher als eine überladene Seite."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "So annotieren Sie mehrere PDF-Seiten",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Ein PDF kann mehrere Seiten enthalten, und Sie können an verschiedenen Stellen des Dokuments Anmerkungen hinzufügen. Verwenden Sie die Seitennavigation, um die gewünschte Seite aufzurufen, und wählen Sie anschließend das passende Werkzeug."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Wechseln Sie nach der Bearbeitung einer Seite zur nächsten und wiederholen Sie den Vorgang. Gehen Sie vor dem Export alle Seiten durch, um sicherzustellen, dass die Markierungen auf den richtigen Seiten erscheinen und keine wichtigen Inhalte verdecken."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "So speichern und laden Sie ein annotiertes PDF herunter",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Wenn Sie mit Ihren Anmerkungen fertig sind, verwenden Sie die Exportfunktion, um eine neue Dokumentversion zu erstellen und herunterzuladen. Das Tool fügt die visuellen Markierungen in die PDF-Seiten ein."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Bei diesem Tool werden exportierte Anmerkungen als Bildinhalt in die Seiten eingebettet. Sie werden daher nicht als eigenständige, bearbeitbare PDF-Anmerkungsobjekte gespeichert. Der ursprüngliche Dokumenttext wird nicht neu geschrieben."
          ]
        },
        {
          type: "callout",
          title: "Wichtig",
          content: [
            "Visuelle Anmerkungen sind keine sichere Methode zum Schwärzen vertraulicher Informationen. Verwenden Sie sie nicht, um sensible Inhalte zu verbergen: Der ursprüngliche Inhalt kann im Dokument weiterhin vorhanden sein."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Tipps für klare und hilfreiche PDF-Anmerkungen",
      blocks: [
        {
          type: "list",
          items: [
            ["Bleiben Sie konsequent: ", "Verwenden Sie dieselben Farben für dieselben Arten von Informationen."],
            ["Arbeiten Sie präzise: ", "Platzieren Sie jede Markierung in der Nähe der zugehörigen Textstelle."],
            ["Vermeiden Sie Überladung: ", "Heben Sie nur Inhalte hervor, die wirklich wichtig sind."],
            ["Schreiben Sie kurze Notizen: ", "Eine klare Bemerkung ist oft hilfreicher als ein langer Kommentar."],
            ["Prüfen Sie jede Seite: ", "Kontrollieren Sie die Position der Anmerkungen, bevor Sie die Datei herunterladen."],
            ["Bewahren Sie das Original auf: ", "Behalten Sie eine unveränderte Kopie als Referenz."]
          ]
        },
        {
          type: "paragraph",
          content: [
            "Achten Sie auch auf den Datenschutz und prüfen Sie, wie das verwendete Tool Dateien verarbeitet. Bei FoxiFile werden Dateien lokal im Browser verarbeitet und nicht hochgeladen."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Bevor Sie ein annotiertes PDF teilen",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Gehen Sie vor dem Teilen alle Seiten durch. Prüfen Sie, ob die Anmerkungen gut lesbar und richtig positioniert sind und zu den passenden Textstellen gehören."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Kontrollieren Sie außerdem, ob die exportierte Datei tatsächlich die Version ist, die Sie versenden möchten. Wenn das Dokument vertrauliche Informationen enthält, verwenden Sie ein echtes Werkzeug zur sicheren Datenentfernung statt einfacher visueller Markierungen."
          ]
        }
      ]
    }
  ],
  faqTitle: "Häufig gestellte Fragen",
  faq: [
    {
      question: "Wie kann ich ein PDF kostenlos online annotieren?",
      answer: [
        "Öffnen Sie ",
        { type: "link", label: "das PDF-Annotierungstool", href: "/tools/annotate-pdf/" },
        ", laden Sie Ihre Datei hoch, wählen Sie ein Anmerkungswerkzeug und fügen Sie Ihre Markierungen hinzu. Anschließend können Sie das annotierte Dokument exportieren und herunterladen."
      ]
    },
    {
      question: "Kann ich Text in einem PDF hervorheben?",
      answer: [
        "Ja. Mit einem Hervorhebungswerkzeug können Sie Textstellen auf den Seiten sichtbar markieren. Bei diesem Tool handelt es sich um eine visuelle Markierung über dem Seiteninhalt; der ursprüngliche Text wird nicht verändert."
      ]
    },
    {
      question: "Kann ich Notizen und Kommentare zu einem PDF hinzufügen?",
      answer: [
        "Ja. Wählen Sie das Notizwerkzeug, klicken Sie auf die gewünschte Stelle und geben Sie Ihren Kommentar ein. Platzieren Sie Notizen so, dass wichtige Inhalte lesbar bleiben."
      ]
    },
    {
      question: "Bleiben Anmerkungen nach dem Export bearbeitbar?",
      answer: [
        "Bei diesem Tool werden exportierte Anmerkungen als Bilder in die PDF-Seiten eingebettet. Sie bleiben nicht als eigenständige PDF-Anmerkungsobjekte erhalten, die separat bearbeitet werden können."
      ]
    },
    {
      question: "Kann ich mehrere Seiten desselben PDFs annotieren?",
      answer: [
        "Ja. Sie können zwischen den Seiten wechseln, an verschiedenen Stellen Anmerkungen hinzufügen und anschließend das Dokument mit den Markierungen auf den jeweiligen Seiten exportieren."
      ]
    },
    {
      question: "Werden meine PDF-Dateien auf einen Server hochgeladen?",
      answer: [
        "Bei FoxiFile werden Dateien lokal in Ihrem Browser verarbeitet und nicht hochgeladen. Verwenden Sie visuelle Anmerkungen dennoch nicht, um vertrauliche Informationen sicher zu verbergen."
      ]
    }
  ],
  relatedTool: {
    label: "PDF-Annotierungstool ausprobieren",
    href: "/tools/annotate-pdf/"
  }
};

export default annotatePdfArticleDe;