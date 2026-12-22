import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Aggiungi una filigrana ai file PDF",
    "intro":  "Aggiungi una filigrana di testo a uno o più file PDF. Personalizza testo, aspetto e posizione, scegli le pagine da contrassegnare e scarica i documenti elaborati.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Aggiunge una filigrana di testo alle pagine selezionate dei tuoi file PDF.",
                                            "Scegli un modello CONFIDENTIAL, DRAFT o APPROVED oppure inserisci un testo personalizzato. La filigrana viene renderizzata come immagine e incorporata nelle pagine PDF."
                                        ],
                         "heading":  "Cosa fa questo strumento"
                     },
                     {
                         "paragraphs":  [
                                            "Aggiungi uno o più file PDF. Puoi sbloccare i file protetti inserendo la password corretta.",
                                            "Usa le stesse impostazioni per tutti i file oppure configura ogni file individualmente. Personalizza testo, posizione, coordinate orizzontali e verticali, dimensione del carattere, opacità, colore e rotazione.",
                                            "Scegli le pagine da contrassegnare: tutte, un intervallo, numeri specifici, pagine pari o dispari. Controlla l’anteprima e applica la filigrana a tutti i file o solo al file attivo.",
                                            "Scarica ogni PDF elaborato singolarmente oppure raccogli tutti i risultati in un archivio ZIP."
                                        ],
                         "heading":  "Come aggiungere una filigrana"
                     },
                     {
                         "paragraphs":  [
                                            "Utile per contrassegnare i documenti come riservati, bozze o approvati, oppure per aggiungere un avviso personalizzato.",
                                            "L’anteprima consente di verificare la posizione prima dell’elaborazione. Controlla il PDF finale per assicurarti che la filigrana non copra contenuti importanti."
                                        ],
                         "heading":  "A chi è utile"
                     },
                     {
                         "paragraphs":  [
                                            "Input: file PDF, inclusi quelli protetti da password se viene fornita la password corretta.",
                                            "Output: file PDF con filigrana. È possibile scaricare più file elaborati insieme in un archivio ZIP."
                                        ],
                         "heading":  "Formato supportato"
                     },
                     {
                         "paragraphs":  [
                                            "I file vengono elaborati localmente nel browser e non vengono caricati su un server.",
                                            "I file originali non vengono sostituiti. Lo strumento crea nuovi file PDF da scaricare."
                                        ],
                         "heading":  "Privacy"
                     }
                 ]
};

export default content;
