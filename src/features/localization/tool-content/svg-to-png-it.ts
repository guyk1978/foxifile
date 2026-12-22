import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertitore da SVG a PNG",
    "intro":  "Converti uno o più file vettoriali SVG in immagini PNG direttamente nel browser. Mantieni le dimensioni originali oppure imposta dimensioni personalizzate, scegli uno sfondo trasparente o a tinta unita, visualizza l’anteprima e scarica le immagini singolarmente o in un archivio ZIP.",
    "sections":  [
                     {
                         "bullets":  [
                                         "Il formato di input supportato è SVG.",
                                         "Le dimensioni vengono rilevate da width, height o viewBox. Se non sono disponibili, viene utilizzata la dimensione predefinita di 512 × 512 pixel."
                                     ],
                         "paragraphs":  [
                                            "Carica o trascina uno o più file SVG. Sono supportati file fino a 10 MB ciascuno e viene creata un’immagine PNG separata per ogni file."
                                        ],
                         "heading":  "Aggiungere file SVG"
                     },
                     {
                         "bullets":  [
                                         "Imposta larghezza e altezza separatamente.",
                                         "Ogni lato può raggiungere 32.767 pixel.",
                                         "L’area massima di output è di 100 milioni di pixel."
                                     ],
                         "paragraphs":  [
                                            "Per impostazione predefinita, ogni PNG utilizza le dimensioni rilevate nel file SVG originale. Attiva la dimensione personalizzata per impostare larghezza e altezza."
                                        ],
                         "heading":  "Scegliere le dimensioni di output"
                     },
                     {
                         "paragraphs":  [
                                            "Scegli uno sfondo trasparente per mantenere la trasparenza oppure disattiva questa opzione e seleziona un colore di sfondo uniforme."
                                        ],
                         "heading":  "Impostare lo sfondo"
                     },
                     {
                         "bullets":  [
                                         "I download singoli mantengono il nome originale con estensione .png.",
                                         "Scarica tutti i risultati in un archivio svg-to-png.zip."
                                     ],
                         "paragraphs":  [
                                            "Il convertitore crea anteprime PNG e mostra le dimensioni di output. Puoi scaricare ogni immagine singolarmente oppure tutte le immagini convertite insieme."
                                        ],
                         "heading":  "Anteprima e download"
                     },
                     {
                         "bullets":  [
                                         "I tuoi file vengono elaborati localmente nel browser e non vengono caricati.",
                                         "Dimensioni di output molto grandi possono superare i limiti di dimensione o di pixel."
                                     ],
                         "paragraphs":  [
                                            "Il contenuto SVG viene ripulito prima del rendering. Gli elementi non supportati, i gestori di eventi, gli stili e i riferimenti esterni non sicuri vengono rimossi. Alcune funzioni SVG avanzate potrebbero quindi apparire diversamente nell’immagine PNG."
                                        ],
                         "heading":  "Gestione SVG e privacy"
                     }
                 ]
};

export default content;
