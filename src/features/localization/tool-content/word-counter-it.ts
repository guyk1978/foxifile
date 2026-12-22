import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Contatore di parole",
    "intro":  "Analizza i testi con il conteggio di parole e caratteri, le statistiche di frasi e paragrafi e le stime dei tempi di lettura e parlato.",
    "sections":  [
                     {
                         "heading":  "Cosa puoi misurare",
                         "bullets":  [
                                         "Parole e caratteri, con e senza spazi.",
                                         "Frasi, paragrafi e righe.",
                                         "Tempo stimato di lettura e parlato.",
                                         "Media di parole per frase e lunghezza media delle parole."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Scrivi o incolla il testo nell\u0027editor. Le statistiche si aggiornano automaticamente.",
                                            "Usa Incolla per aggiungere testo dagli appunti, Copia per copiare il testo corrente o Cancella per svuotare l\u0027editor."
                                        ],
                         "heading":  "Come usare lo strumento"
                     },
                     {
                         "paragraphs":  [
                                            "I tempi sono stime basate sulla lunghezza del testo e sulle velocità medie configurate. I tempi effettivi variano da persona a persona."
                                        ],
                         "heading":  "Capire le stime"
                     },
                     {
                         "paragraphs":  [
                                            "L\u0027analisi avviene nel browser. Il testo non viene caricato su un server."
                                        ],
                         "heading":  "Privacy"
                     }
                 ]
};

export default content;
