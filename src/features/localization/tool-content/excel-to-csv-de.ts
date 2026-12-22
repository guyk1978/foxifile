import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Excel in CSV umwandeln",
    "intro":  "Wandle Excel-Tabellen direkt im Browser in CSV-Dateien um. Wähle ein Arbeitsblatt aus, prüfe die Vorschau und lade eine oder mehrere Dateien herunter.",
    "sections":  [
                     {
                         "heading":  "So wandelst du Excel in CSV um",
                         "bullets":  [
                                         "Lade eine oder mehrere XLSX- oder XLS-Dateien hoch.",
                                         "Wähle das gewünschte Arbeitsblatt aus.",
                                         "Prüfe die Vorschau mit bis zu 25 Zeilen und 15 Spalten.",
                                         "Wandle das ausgewählte Arbeitsblatt um und lade die CSV-Datei herunter."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Du kannst mehrere Excel-Dateien in einer Sitzung verarbeiten. Bei mehreren konvertierten Dateien kann FoxiFile die erzeugten CSV-Dateien in einem ZIP-Archiv bündeln. Alle fertigen Dateien lassen sich auch gemeinsam herunterladen."
                                        ],
                         "heading":  "Mehrere Tabellen konvertieren"
                     },
                     {
                         "paragraphs":  [
                                            "Der Konverter erstellt CSV-Dateien mit kommagetrennten Werten und fügt eine UTF-8-BOM hinzu, damit Tabellenprogramme die Textkodierung besser erkennen können. Jedes ausgewählte Arbeitsblatt wird als eigene CSV-Datei exportiert."
                                        ],
                         "heading":  "CSV-Format und Kompatibilität"
                     },
                     {
                         "paragraphs":  [
                                            "Das Tool eignet sich, um Tabellendaten in Datenbanken, Reporting-Tools, Datenverarbeitungsprozesse oder Anwendungen zu übertragen, die CSV-Dateien unterstützen."
                                        ],
                         "heading":  "Für wen ist das Tool geeignet?"
                     },
                     {
                         "heading":  "Dateigrenzen und Datenschutz",
                         "bullets":  [
                                         "Unterstützte Formate: XLSX und XLS.",
                                         "Maximale Dateigröße: 100 MB pro Datei.",
                                         "Die Dateien werden lokal im Browser verarbeitet und nicht hochgeladen."
                                     ]
                     }
                 ]
};

export default content;
