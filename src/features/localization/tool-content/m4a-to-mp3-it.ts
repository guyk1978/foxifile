import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertire M4A in MP3",
    "intro":  "Converti file audio M4A in MP3 direttamente nel browser. Ascolta l’audio originale e il risultato convertito prima di scaricarlo.",
    "sections":  [
                     {
                         "heading":  "Come funziona la conversione da M4A a MP3",
                         "paragraphs":  [
                                            "Il convertitore utilizza FFmpeg WebAssembly e l’encoder MP3 per elaborare l’audio nel browser. Aggiungi un file M4A, avvia la conversione e scarica il file MP3 risultante."
                                        ]
                     },
                     {
                         "heading":  "Convertire uno o più file",
                         "bullets":  [
                                         "Converti i file M4A singolarmente e scarica ogni MP3 separatamente.",
                                         "Più file vengono elaborati in sequenza e i risultati completati correttamente vengono raccolti in un archivio ZIP.",
                                         "Ascolta l’audio originale e l’MP3 convertito."
                                     ]
                     },
                     {
                         "heading":  "Dimensione massima e requisiti del browser",
                         "bullets":  [
                                         "Ogni file sorgente può avere una dimensione massima di 250 MB.",
                                         "Il browser deve supportare Web Workers e WebAssembly.",
                                         "Il tempo di conversione dipende dalla dimensione del file, dalla durata dell’audio e dalle prestazioni del dispositivo."
                                     ]
                     },
                     {
                         "heading":  "Privacy ed elaborazione locale",
                         "paragraphs":  [
                                            "I file audio vengono elaborati localmente nel browser e non vengono caricati su un server. La conversione avviene sul tuo dispositivo."
                                        ]
                     }
                 ]
};

export default content;
