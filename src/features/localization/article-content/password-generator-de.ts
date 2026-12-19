import type { ArticleContent } from "./types";

const passwordGeneratorArticleDE: ArticleContent = {
    "title":  "Privater Passwortgenerator – Erstellen Sie starke Passwörter direkt im Browser",
    "description":  "Erstellen Sie zufällige, starke Passwörter mit einem privaten Passwortgenerator. Wählen Sie 8 bis 64 Zeichen und generieren Sie Passwörter lokal im Browser.",
    "intro":  "Ein starkes, einzigartiges Passwort zu erstellen, ist eine der einfachsten Möglichkeiten, die Sicherheit Ihrer Onlinekonten zu verbessern. Ein Passwort sollte schwer zu erraten, ausreichend lang und anders als Ihre übrigen Passwörter sein. Der private Passwortgenerator von FoxiFile erstellt zufällige Passwörter direkt in Ihrem Browser. Sie bestimmen die Länge und die enthaltenen Zeichentypen. Das Passwort wird lokal erstellt und niemals an einen Server gesendet.",
    "readingTime":  "8 min read",
    "blocks":  [
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Ein privater Passwortgenerator erstellt zufällige Passwörter und führt den Vorgang direkt auf Ihrem Gerät aus. Statt selbst ein Passwort zu wählen oder eine bekannte Kombination erneut zu verwenden, können Sie eine schwerer vorhersehbare Zeichenfolge erzeugen. Der FoxiFile-Generator läuft im Browser und sendet das erstellte Passwort nicht an einen Server."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "1. Was ist ein privater Passwortgenerator?",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Namen, Geburtstage, häufige Wörter und vorhersehbare Zahlenfolgen sind leichter zu erraten. Die Wiederverwendung eines Passworts gefährdet außerdem weitere Konten, wenn eine Website kompromittiert wird. Verwenden Sie für jedes Konto ein eigenes Passwort, bevorzugen Sie längere Passwörter, kombinieren Sie verschiedene Zeichentypen, vermeiden Sie persönliche Angaben und nutzen Sie einen vertrauenswürdigen Passwortmanager."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "2. Warum ein starkes, zufälliges Passwort verwenden?",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Die Erstellung mit FoxiFile ist einfach: Öffnen Sie das Tool, wählen Sie die Länge über den Schieberegler, bestimmen Sie die Zeichentypen, aktivieren Sie bei Bedarf den Ausschluss ähnlicher Zeichen und klicken Sie auf Generate Password. Anschließend können Sie das Passwort kopieren und für Ihr Konto verwenden. Das Tool zeigt auch die Zeichenanzahl und eine geschätzte Stärke an."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "3. So erstellen Sie online ein Passwort",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Die Länge ist ein wichtiger Faktor für die Passwortsicherheit. Ein längeres zufälliges Passwort bietet in der Regel mehr mögliche Kombinationen und ist schwerer zu erraten. FoxiFile ermöglicht eine Länge von 8 bis 64 Zeichen. Richten Sie die Länge nach den Anforderungen des jeweiligen Dienstes aus und wählen Sie nach Möglichkeit ein längeres Passwort."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "4. Die Passwortlänge auswählen",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Sie können folgende Zeichengruppen auswählen: Großbuchstaben A–Z, Kleinbuchstaben a–z, Ziffern 0–9 und Sonderzeichen wie Satzzeichen und weitere Symbole. Kombinieren Sie die Gruppen entsprechend den Anforderungen der Website. Mindestens eine Gruppe muss ausgewählt sein. Der Generator stellt sicher, dass mindestens ein Zeichen aus jeder ausgewählten Gruppe enthalten ist."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "5. Zeichentypen anpassen",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Manche Zeichen sehen sich ähnlich, insbesondere bei bestimmten Schriftarten oder auf kleinen Bildschirmen. Der Großbuchstabe O kann beispielsweise mit der Null verwechselt werden, das kleine l mit der Ziffer 1. FoxiFile kann O, 0, l und 1 ausschließen. Dadurch ändert sich die verfügbare Zeichenauswahl und das Passwort lässt sich möglicherweise leichter lesen und manuell eingeben."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "6. Verwechslungsanfällige Zeichen ausschließen",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "FoxiFile verwendet die Browser-API crypto.getRandomValues() statt der gewöhnlichen Funktion Math.random(). Diese API liefert kryptografisch sichere Zufallswerte. Zusätzlich verwendet der Generator Rejection Sampling, um Verzerrungen bei der Zeichenauswahl zu vermeiden, und mischt die Zeichen anschließend sicher. Die Kontosicherheit hängt auch davon ab, wie Sie Ihr Passwort speichern und verwenden. Nutzen Sie einzigartige Passwörter und möglichst einen vertrauenswürdigen Passwortmanager."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "7. Wie sicher ist die Passwortgenerierung?",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "FoxiFile zeigt eine von vier geschätzten Stufen an: schwach, mittel, stark oder sehr stark. Die Schätzung basiert auf der Passwortlänge und der Größe der verfügbaren Zeichenauswahl. Ein längeres Passwort und eine größere Auswahl erhöhen die möglichen Kombinationen. Das Tool berechnet eine Entropieschätzung in Bits. Dies ist eine mathematische Schätzung des Suchraums, keine Garantie gegen jeden Angriff und keine Prüfung auf Datenlecks."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "8. Die geschätzte Passwortstärke verstehen",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "FoxiFile erstellt Passwörter lokal in Ihrem Browser mithilfe des kryptografischen Zufallsgenerators des Browsers. Das generierte Passwort wird niemals an einen Server gesendet. Es ist weder ein Datei-Upload noch ein Konto oder die Angabe persönlicher Daten erforderlich. Sie können das Passwort direkt aus dem Ausgabefeld kopieren. Beachten Sie, dass es dadurch in der Zwischenablage Ihres Geräts liegt. Seien Sie auf gemeinsam genutzten Geräten vorsichtig und fügen Sie Passwörter nicht in nicht vertrauenswürdige Anwendungen oder Websites ein."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "9. Passwörter erstellen, ohne sie hochzuladen",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Ein starkes Passwort ist besonders nützlich, wenn es nur für das Konto verwendet wird, das es schützt. Verwenden Sie dasselbe Passwort nicht für mehrere Dienste. Ein Sicherheitsvorfall auf einer Website kann sonst weitere Konten gefährden. Erstellen Sie für jedes Konto ein eigenes zufälliges Passwort, wählen Sie eine unterstützte Länge, kombinieren Sie erlaubte Zeichentypen und speichern Sie es in einem vertrauenswürdigen Passwortmanager. Teilen Sie Passwörter niemals über ungesicherte Nachrichten."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "10. Für jedes Konto ein eigenes Passwort erstellen",
                       "type":  "section"
                   }
               ],
    "faqTitle":  "Häufig gestellte Fragen",
    "faq":  [
                {
                    "question":  "Ist der Passwortgenerator von FoxiFile kostenlos?",
                    "answer":  [
                                   "Ja. Sie können im Browser zufällige Passwörter erstellen, ohne ein Konto anzulegen."
                               ]
                },
                {
                    "question":  "Werden generierte Passwörter an einen Server hochgeladen?",
                    "answer":  [
                                   "Nein. Passwörter werden lokal im Browser erstellt und niemals an einen Server gesendet."
                               ]
                },
                {
                    "question":  "Welche Länge kann ein generiertes Passwort haben?",
                    "answer":  [
                                   "Über den Schieberegler können Sie eine Länge zwischen 8 und 64 Zeichen wählen."
                               ]
                },
                {
                    "question":  "Kann ich Passwörter mit Zahlen und Symbolen erstellen?",
                    "answer":  [
                                   "Ja. Sie können Großbuchstaben, Kleinbuchstaben, Ziffern und Sonderzeichen einzeln oder kombiniert auswählen."
                               ]
                },
                {
                    "question":  "Was bewirkt die Option zum Ausschluss ähnlicher Zeichen?",
                    "answer":  [
                                   "Sie entfernt O, die Null, das kleine l und die Ziffer 1 aus der verfügbaren Zeichenauswahl."
                               ]
                },
                {
                    "question":  "Wie funktioniert die Schätzung der Passwortstärke?",
                    "answer":  [
                                   "Die Schätzung basiert auf der Länge und der Anzahl verfügbarer Zeichen. Sie berechnet eine ungefähre Entropie und prüft Passwörter nicht anhand geleakter Passwortdatenbanken."
                               ]
                }
            ],
    "relatedTool":  {
                        "href":  "/tools/password-generator/",
                        "label":  "Password Generator"
                    }
};

export default passwordGeneratorArticleDE;
