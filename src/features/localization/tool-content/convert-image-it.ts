import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertire immagini online",
    "intro":  "Converti immagini tra WebP, JPEG e PNG direttamente nel browser. Aggiungi più immagini e scarica i risultati singolarmente o insieme in un archivio ZIP.",
    "sections":  [
                     {
                         "heading":  "Come convertire le immagini",
                         "bullets":  [
                                         "Carica immagini JPG, JPEG, JFIF, PNG, WebP, HEIC o HEIF.",
                                         "Scegli WebP, JPEG o PNG come formato di output.",
                                         "Regola la qualità per WebP e JPEG e converti una o tutte le immagini.",
                                         "Scarica ogni risultato oppure salva tutte le immagini in un file ZIP."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "La qualità è regolabile per WebP e JPEG. PNG viene esportato senza controllo della qualità. Nella conversione JPEG, le aree trasparenti ricevono uno sfondo bianco."
                                        ],
                         "heading":  "Formati e qualità"
                     },
                     {
                         "paragraphs":  [
                                            "Le immagini mantengono le dimensioni originali. Ogni lato può raggiungere 32.767 pixel, con un massimo di 100 milioni di pixel totali. I file vengono elaborati localmente e non caricati."
                                        ],
                         "heading":  "Dimensioni e privacy"
                     }
                 ]
};

export default content;
