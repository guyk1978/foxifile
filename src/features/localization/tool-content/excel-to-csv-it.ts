import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertire Excel in CSV",
    "intro":  "Converti i fogli di calcolo Excel in file CSV direttamente nel browser. Scegli un foglio, visualizza un\u0027anteprima e scarica uno o più file.",
    "sections":  [
                     {
                         "heading":  "Come convertire Excel in CSV",
                         "bullets":  [
                                         "Carica uno o più file XLSX o XLS.",
                                         "Seleziona il foglio di lavoro da convertire.",
                                         "Controlla l\u0027anteprima, che mostra fino a 25 righe e 15 colonne.",
                                         "Converti il foglio selezionato e scarica il file CSV risultante."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Puoi elaborare più file Excel nella stessa sessione. Quando vengono convertiti più file, FoxiFile può raccogliere i CSV risultanti in un archivio ZIP. Puoi anche scaricare insieme tutti i file completati."
                                        ],
                         "heading":  "Convertire più file"
                     },
                     {
                         "paragraphs":  [
                                            "Il convertitore crea file CSV con valori separati da virgole e include un BOM UTF-8 per aiutare i programmi di fogli di calcolo a riconoscere la codifica del testo. Ogni foglio selezionato viene esportato in un file CSV separato."
                                        ],
                         "heading":  "Formato CSV e compatibilità"
                     },
                     {
                         "paragraphs":  [
                                            "È utile per trasferire dati dai fogli di calcolo a database, strumenti di reporting, flussi di elaborazione dati e applicazioni che supportano i file CSV."
                                        ],
                         "heading":  "A chi è utile questo strumento?"
                     },
                     {
                         "heading":  "Limiti e privacy",
                         "bullets":  [
                                         "Formati supportati: XLSX e XLS.",
                                         "Dimensione massima: 100 MB per file.",
                                         "I file vengono elaborati localmente nel browser e non vengono caricati su un server."
                                     ]
                     }
                 ]
};

export default content;
