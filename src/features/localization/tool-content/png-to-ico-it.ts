import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertitore da PNG a ICO",
    "intro":  "Converti una o più immagini PNG in file icona ICO direttamente nel browser. Ogni file ICO include quattro dimensioni: 16 × 16, 32 × 32, 48 × 48 e 256 × 256 pixel. Visualizza le immagini in anteprima e scarica le icone singolarmente o tutte insieme in un archivio ZIP.",
    "sections":  [
                     {
                         "bullets":  [
                                         "L’unico formato di input supportato è PNG.",
                                         "Ogni file può avere dimensioni fino a 50 MB.",
                                         "Le immagini non devono superare 32.767 pixel per lato o 100 milioni di pixel complessivi."
                                     ],
                         "paragraphs":  [
                                            "Carica o trascina una o più immagini PNG. Ogni immagine viene convertita in un file ICO separato."
                                        ],
                         "heading":  "Aggiungere immagini PNG"
                     },
                     {
                         "bullets":  [
                                         "Tutte e quattro le dimensioni vengono generate automaticamente.",
                                         "Le proporzioni originali vengono mantenute e l’immagine è centrata su una superficie quadrata trasparente.",
                                         "Il ridimensionamento utilizza un’interpolazione di alta qualità."
                                     ],
                         "paragraphs":  [
                                            "Ogni file ICO contiene quattro immagini PNG incorporate da 16 × 16, 32 × 32, 48 × 48 e 256 × 256 pixel. Queste dimensioni sono adatte agli usi comuni, comprese le icone delle applicazioni e dei collegamenti di Windows."
                                        ],
                         "heading":  "Creare icone ICO in più dimensioni"
                     },
                     {
                         "bullets":  [
                                         "Scarica ogni file ICO separatamente.",
                                         "Scarica tutte le icone convertite in un archivio png-to-ico.zip.",
                                         "I file ICO generati mantengono i nomi dei file PNG originali."
                                     ],
                         "paragraphs":  [
                                            "Controlla ogni immagine caricata e le sue dimensioni originali prima di scaricare l’icona generata."
                                        ],
                         "heading":  "Anteprima e download"
                     },
                     {
                         "bullets":  [
                                         "Sono accettate solo immagini PNG.",
                                         "Lo strumento crea file ICO; non converte i file ICO nuovamente in PNG."
                                     ],
                         "paragraphs":  [
                                            "Le immagini vengono decodificate e convertite tramite le funzionalità immagine e canvas del browser. I tuoi file vengono elaborati localmente nel browser e non vengono caricati."
                                        ],
                         "heading":  "Privacy ed elaborazione locale"
                     }
                 ]
};

export default content;
