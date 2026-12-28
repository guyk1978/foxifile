import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertitore da PSD a PNG",
    "intro":  "Converti file PSD e PSB supportati in immagini PNG direttamente nel browser. L\u0027elaborazione avviene localmente sul dispositivo. Lo strumento esporta l\u0027immagine composita, non i livelli Photoshop modificabili.",
    "sections":  [
                     {
                         "bullets":  [
                                         "Carica un file PSD o PSB.",
                                         "Converti i dati dell\u0027immagine composita supportati.",
                                         "Scarica il file PNG."
                                     ],
                         "paragraphs":  [
                                            "Seleziona un file PSD o PSB, avvia la conversione e scarica l\u0027immagine PNG risultante."
                                        ],
                         "heading":  "Come convertire PSD in PNG"
                     },
                     {
                         "bullets":  [
                                         "Formati: PSD e PSB.",
                                         "Modalità colore: solo RGB.",
                                         "Profondità: 8 bit per canale.",
                                         "Dimensione massima del file: 50 MB.",
                                         "Dimensione massima dell\u0027immagine: 12 milioni di pixel."
                                     ],
                         "paragraphs":  [
                                            "Sono supportati file RGB a 8 bit per canale, file fino a 50 MB e immagini fino a 12 milioni di pixel. Alcuni file possono contenere dati o funzionalità non convertibili."
                                        ],
                         "heading":  "File supportati e limiti"
                     },
                     {
                         "paragraphs":  [
                                            "Il PNG viene creato dai dati disponibili dell\u0027immagine composita. I livelli non vengono mantenuti come livelli modificabili e lo strumento non offre compatibilità completa con Photoshop. La trasparenza viene mantenuta quando è presente nell\u0027immagine supportata."
                                        ],
                         "heading":  "Cosa include la conversione"
                     }
                 ]
};

export default content;
