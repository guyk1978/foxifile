import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertitore da EPUB a PDF",
    "intro":  "Converti e-book EPUB in file PDF scaricabili direttamente nel browser. Aggiungi più libri, convertili singolarmente o tutti insieme e scarica PDF separati oppure un unico archivio ZIP.",
    "sections":  [
                     {
                         "bullets":  [
                                         "Converti più libri EPUB nella stessa sessione.",
                                         "Scarica ogni PDF separatamente oppure tutti i libri convertiti in un archivio ZIP.",
                                         "Supporta testi in ebraico e latino."
                                     ],
                         "paragraphs":  [
                                            "Il convertitore segue l\u0027ordine di lettura dei capitoli e ricostruisce i contenuti leggibili in formato PDF. Supporta testo, titoli, paragrafi, citazioni, elenchi numerati e puntati e molte immagini incorporate. Dai titoli crea anche segnalibri PDF per facilitare la navigazione."
                                        ],
                         "heading":  "Cosa fa questo strumento"
                     },
                     {
                         "heading":  "Come convertire EPUB in PDF",
                         "bullets":  [
                                         "Seleziona o trascina uno o più file EPUB nell\u0027area di caricamento.",
                                         "Converti un singolo libro oppure avvia la conversione di tutti i libri nell\u0027elenco.",
                                         "Scarica ogni PDF completato o tutti i risultati insieme in un archivio ZIP."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Ogni file EPUB deve avere una dimensione massima di 50 MB. È previsto anche un limite alla quantità di contenuti per mantenere la conversione gestibile. Layout complessi e risorse non supportate possono essere semplificati o esclusi. Il layout PDF viene ricostruito e potrebbe quindi non corrispondere esattamente all\u0027aspetto dell\u0027EPUB originale."
                                        ],
                         "heading":  "Limiti dei file e formattazione"
                     },
                     {
                         "paragraphs":  [
                                            "I file vengono elaborati localmente nel browser e non vengono caricati su un server. Seleziona i file EPUB da convertire e scarica i PDF risultanti sul tuo dispositivo."
                                        ],
                         "heading":  "Privacy"
                     }
                 ]
};

export default content;
