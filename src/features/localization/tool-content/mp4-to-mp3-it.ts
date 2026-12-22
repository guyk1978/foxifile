import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertire MP4 in MP3 online",
    "intro":  "Estrai l\u0027audio dai video MP4 e salvalo come file MP3. Converti i video singolarmente oppure elabora più file direttamente nel browser.",
    "sections":  [
                     {
                         "heading":  "Estrarre l\u0027audio dai video MP4",
                         "paragraphs":  [
                                            "Il convertitore utilizza FFmpeg WebAssembly per estrarre la prima traccia audio da un video MP4 e codificarla in MP3. I video senza una traccia audio supportata non possono essere convertiti."
                                        ]
                     },
                     {
                         "heading":  "Come convertire MP4 in MP3",
                         "bullets":  [
                                         "Carica uno o più video MP4.",
                                         "Visualizza un\u0027anteprima del video selezionato, se necessario.",
                                         "Converti un video singolarmente oppure scegli di convertire tutti i video.",
                                         "Scarica ogni file MP3 oppure un archivio ZIP quando converti più video insieme."
                                     ]
                     },
                     {
                         "heading":  "Qualità audio e limiti",
                         "paragraphs":  [
                                            "La codifica MP3 utilizza l\u0027impostazione di qualità del convertitore. Ogni file MP4 può avere una dimensione massima di 250 MB. La conversione richiede un browser compatibile con Web Workers e WebAssembly."
                                        ]
                     },
                     {
                         "heading":  "Conversione multipla",
                         "paragraphs":  [
                                            "Più video vengono convertiti in sequenza. Quando elabori più video insieme, i file MP3 convertiti correttamente vengono raccolti in un archivio ZIP. Gli errori vengono segnalati per ciascun file."
                                        ]
                     },
                     {
                         "heading":  "Privacy",
                         "paragraphs":  [
                                            "I tuoi file vengono elaborati localmente nel browser e non vengono caricati. Il motore di conversione funziona nel browser tramite WebAssembly."
                                        ]
                     }
                 ]
};

export default content;
