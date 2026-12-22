import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Sbloccare un PDF protetto da password",
    "intro":  "Rimuovi la protezione con password da un PDF se conosci la password e scarica una copia sbloccata. Il file originale selezionato non viene sostituito.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Sblocca un PDF protetto usando la password che inserisci.",
                                            "Crea una copia PDF separata da scaricare, con il marchio FoxiFile aggiunto."
                                        ],
                         "heading":  "Cosa fa questo strumento"
                     },
                     {
                         "paragraphs":  [
                                            "Aggiungi uno o più file PDF.",
                                            "Inserisci la password corretta per ogni file. I file vengono elaborati separatamente.",
                                            "Seleziona Sblocca PDF e scarica la copia al termine dell’elaborazione."
                                        ],
                         "heading":  "Come sbloccare un PDF"
                     },
                     {
                         "paragraphs":  [
                                            "È utile se hai l’autorizzazione ad accedere a un PDF e ne conosci già la password."
                                        ],
                         "heading":  "A chi è utile"
                     },
                     {
                         "paragraphs":  [
                                            "Input: file PDF (.pdf).",
                                            "Output: una copia PDF sbloccata. Al documento scaricato viene aggiunto il marchio FoxiFile."
                                        ],
                         "heading":  "Formato supportato"
                     },
                     {
                         "paragraphs":  [
                                            "I file vengono elaborati localmente nel browser e non vengono caricati.",
                                            "Il file originale selezionato non viene sovrascritto: viene creata una copia separata da scaricare."
                                        ],
                         "heading":  "Privacy"
                     }
                 ]
};

export default content;
