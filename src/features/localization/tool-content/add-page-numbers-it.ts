import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Aggiungere numeri di pagina a un PDF",
    "intro":  "Aggiungi numeri di pagina chiari e uniformi a tutte le pagine di un PDF direttamente nel browser. Scegli la posizione, personalizza il formato e l’aspetto e controlla l’anteprima prima di salvare.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Lo strumento aggiunge un numero a ogni pagina di un documento PDF. Puoi scegliere la posizione, il formato, il numero iniziale, la dimensione del carattere e il colore."
                                        ],
                         "heading":  "Cosa fa lo strumento per aggiungere numeri di pagina?"
                     },
                     {
                         "paragraphs":  [
                                            "È utile per preparare relazioni, materiali di studio, manuali, proposte, contratti e altri documenti più facili da consultare quando le pagine sono numerate."
                                        ],
                         "heading":  "A chi è rivolto questo strumento?"
                     },
                     {
                         "heading":  "Come si aggiungono i numeri di pagina?",
                         "bullets":  [
                                         "Seleziona un PDF oppure trascinalo nell’area di caricamento.",
                                         "Scegli una delle sei posizioni: in alto o in basso, a sinistra, al centro o a destra.",
                                         "Seleziona un formato di numerazione e imposta il numero iniziale.",
                                         "Regola la dimensione del carattere e il colore.",
                                         "Controlla l’anteprima e usa i comandi di navigazione per esaminare altre pagine.",
                                         "Applica la numerazione e salva il nuovo PDF."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Sono disponibili quattro formati: solo numero (1), Page N, N of total e Page N of total. Il numero iniziale può essere qualsiasi numero intero pari o superiore a 1.",
                                            "La dimensione del carattere può essere impostata da 8 a 36 e puoi scegliere il colore dei numeri. Le posizioni disponibili sono in basso a sinistra, in basso al centro, in basso a destra, in alto a sinistra, in alto al centro e in alto a destra.",
                                            "L’anteprima si aggiorna quando modifichi le impostazioni. Puoi spostarti tra le pagine per controllare il risultato. La numerazione viene applicata a tutte le pagine del documento; non è possibile selezionare un intervallo di pagine."
                                        ],
                         "heading":  "Formati di numerazione e aspetto"
                     },
                     {
                         "paragraphs":  [
                                            "Il PDF viene elaborato localmente nel browser e non viene caricato su un server. Il documento numerato viene salvato come nuovo PDF e il file originale rimane invariato."
                                        ],
                         "heading":  "I tuoi file e la privacy"
                     }
                 ]
};

export default content;
