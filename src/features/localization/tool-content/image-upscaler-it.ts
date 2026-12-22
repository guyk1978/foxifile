import type { ToolContent } from "./types";

export default {
    "title":  "Informazioni sull’ingranditore di immagini",
    "intro":  "Ingrandisci le immagini di 4 volte con un modello AI eseguito direttamente nel browser. L’elaborazione è locale e puoi scegliere il formato di output.",
    "articleLink":  {
                        "href":  "/articles/how-to-upscale-an-image/",
                        "label":  "Leggi la guida completa per ingrandire le immagini"
                    },
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Lo strumento quadruplica larghezza e altezza di un’immagine utilizzando un modello di intelligenza artificiale. L’immagine viene elaborata in sezioni più piccole per gestire dimensioni maggiori."
                                        ],
                         "heading":  "Cosa fa questo strumento?"
                     },
                     {
                         "paragraphs":  [
                                            "È utile quando ti serve una versione più grande di una foto, una grafica o un’altra immagine per un progetto, una presentazione, un sito web o uso personale. Il risultato dipende dall’immagine originale e dal modello; l’ingrandimento non garantisce il recupero di dettagli assenti nell’originale."
                                        ],
                         "heading":  "A chi è rivolto?"
                     },
                     {
                         "heading":  "Come ingrandire un’immagine",
                         "bullets":  [
                                         "Seleziona o trascina uno o più file immagine nell’area di caricamento.",
                                         "Scegli PNG, WebP o JPEG per ogni risultato.",
                                         "Avvia l’elaborazione e controllane l’avanzamento.",
                                         "Visualizza il risultato e scarica le immagini singolarmente oppure tutte insieme in un archivio ZIP."
                                     ]
                     },
                     {
                         "heading":  "Formati e opzioni supportati",
                         "bullets":  [
                                         "Input: formati immagine supportati dal browser, oltre a HEIC e HEIF, convertiti in PNG prima dell’elaborazione.",
                                         "Output: PNG, WebP o JPEG. PNG e WebP mantengono la trasparenza; le aree trasparenti in JPEG diventano bianche.",
                                         "Il fattore di ingrandimento è fisso: 4×.",
                                         "L’immagine finale è limitata a 24 milioni di pixel e a 32.767 pixel per dimensione."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Le immagini vengono elaborate localmente nel browser e non vengono caricate sui nostri server. Il modello AI e le risorse necessarie vengono caricati da FoxiFile nel browser. I file originali restano sul tuo dispositivo."
                                        ],
                         "heading":  "La tua privacy viene prima di tutto"
                     }
                 ]
} satisfies ToolContent;