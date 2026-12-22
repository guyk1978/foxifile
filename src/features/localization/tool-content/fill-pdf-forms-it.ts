import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Come compilare moduli PDF",
    "intro":  "Compila moduli PDF interattivi direttamente nel browser. Lo strumento rileva i campi supportati, consente di inserire informazioni con un\u0027anteprima in tempo reale e crea un PDF compilato da scaricare.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Lo strumento rileva i campi interattivi di un modulo PDF e li mostra in un pannello modificabile accanto all\u0027anteprima del documento.",
                                            "Puoi compilare i campi supportati senza stampare il modulo e senza usare un\u0027altra applicazione PDF desktop."
                                        ],
                         "heading":  "Cosa fa lo strumento"
                     },
                     {
                         "paragraphs":  [
                                            "Compila campi di testo su una o più righe, caselle di controllo, menu a discesa, elenchi a selezione multipla e gruppi di pulsanti di opzione.",
                                            "I campi obbligatori sono contrassegnati, mentre quelli di sola lettura non possono essere modificati."
                                        ],
                         "heading":  "Campi del modulo supportati"
                     },
                     {
                         "paragraphs":  [
                                            "L\u0027anteprima del documento si aggiorna quando modifichi i valori. Puoi spostarti tra le pagine del PDF per controllare il modulo.",
                                            "Prima di creare il file, lo strumento verifica che i campi obbligatori siano stati compilati."
                                        ],
                         "heading":  "Anteprima e convalida"
                     },
                     {
                         "paragraphs":  [
                                            "Seleziona Compila e scarica PDF per creare una copia completata. I valori vengono appiattiti nel documento affinché restino visibili nei comuni lettori PDF.",
                                            "Il file originale non viene sovrascritto. Il PDF compilato viene scaricato come file separato."
                                        ],
                         "heading":  "Scaricare il PDF compilato"
                     },
                     {
                         "paragraphs":  [
                                            "Il PDF viene elaborato localmente nel browser e non viene caricato su un server.",
                                            "Lo strumento richiede un PDF con campi modulo interattivi supportati. Un normale PDF che contiene solo righe stampate o spazi vuoti non è un modulo interattivo e non consente di rilevare campi da compilare."
                                        ],
                         "heading":  "Privacy e limitazioni"
                     }
                 ]
};

export default content;
