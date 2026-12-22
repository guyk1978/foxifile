import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "PDF-Formulare ausfüllen",
    "intro":  "Füllen Sie interaktive PDF-Formulare direkt im Browser aus. Das Tool erkennt unterstützte Formularfelder, ermöglicht die Eingabe mit einer Live-Vorschau und erstellt eine ausgefüllte PDF-Datei zum Herunterladen.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Das Tool erkennt interaktive Felder in einem PDF-Formular und zeigt sie neben der Dokumentvorschau in einem bearbeitbaren Bereich an.",
                                            "Sie können unterstützte Felder ausfüllen, ohne das Formular auszudrucken oder eine separate PDF-Desktopanwendung zu verwenden."
                                        ],
                         "heading":  "Was das Tool macht"
                     },
                     {
                         "paragraphs":  [
                                            "Füllen Sie ein- und mehrzeilige Textfelder, Kontrollkästchen, Dropdown-Listen, Mehrfachauswahllisten und Optionsfeldgruppen aus.",
                                            "Pflichtfelder sind gekennzeichnet. Schreibgeschützte Felder können nicht bearbeitet werden."
                                        ],
                         "heading":  "Unterstützte Formularfelder"
                     },
                     {
                         "paragraphs":  [
                                            "Die Dokumentvorschau wird aktualisiert, sobald Sie Feldwerte ändern. Sie können zwischen den PDF-Seiten wechseln, um das Formular zu überprüfen.",
                                            "Vor der Erstellung der Datei prüft das Tool, ob alle Pflichtfelder ausgefüllt sind."
                                        ],
                         "heading":  "Live-Vorschau und Prüfung"
                     },
                     {
                         "paragraphs":  [
                                            "Wählen Sie PDF ausfüllen und herunterladen, um eine ausgefüllte Kopie zu erstellen. Die Formularwerte werden in das Dokument eingebettet, damit sie auch in gängigen PDF-Viewern sichtbar bleiben.",
                                            "Die Originaldatei wird nicht überschrieben. Die ausgefüllte PDF wird als separate Datei heruntergeladen."
                                        ],
                         "heading":  "Ausgefüllte PDF herunterladen"
                     },
                     {
                         "paragraphs":  [
                                            "Ihre PDF-Datei wird lokal im Browser verarbeitet und nicht auf einen Server hochgeladen.",
                                            "Das Tool benötigt eine PDF-Datei mit unterstützten interaktiven Formularfeldern. Eine normale PDF-Datei mit lediglich gedruckten Linien oder Leerstellen ist kein interaktives Formular; solche Felder können daher nicht automatisch ausgefüllt werden."
                                        ],
                         "heading":  "Datenschutz und Einschränkungen"
                     }
                 ]
};

export default content;
