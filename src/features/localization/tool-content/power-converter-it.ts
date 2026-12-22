import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertitore di potenza",
    "intro":  "Converti tra watt, kilowatt, megawatt, cavalli vapore, BTU all’ora e kilovoltampere.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Converti tra W, kW, MW, hp, BTU/h e kVA. Le unità sono raggruppate nelle categorie Metrico e SI, Imperiale e USA ed Elettrico."
                                        ],
                         "heading":  "Unità supportate"
                     },
                     {
                         "paragraphs":  [
                                            "Inserisci un valore non negativo e seleziona le unità di origine e destinazione. Cerca un’unità o filtra per categoria. Il risultato si aggiorna mentre digiti. Scambia le unità oppure copia il risultato o l’espressione completa."
                                        ],
                         "heading":  "Come convertire la potenza"
                     },
                     {
                         "paragraphs":  [
                                            "Il kVA misura la potenza apparente, mentre il kW misura la potenza attiva. La conversione tra kVA e unità di potenza attiva richiede un fattore di potenza tra 0,01 e 1,00. Le conversioni senza kVA usano i fattori standard."
                                        ],
                         "heading":  "kVA e fattore di potenza"
                     },
                     {
                         "paragraphs":  [
                                            "Salva una conversione con nome e colore personalizzati. Puoi rinominarla, cambiarne il colore, eliminarla e ricaricare le conversioni recenti."
                                        ],
                         "heading":  "Conversioni salvate e cronologia"
                     },
                     {
                         "paragraphs":  [
                                            "I calcoli vengono eseguiti nel browser. Le conversioni salvate e la cronologia sono archiviate localmente tramite IndexedDB e non vengono caricate su FoxiFile."
                                        ],
                         "heading":  "Privacy e archiviazione locale"
                     }
                 ]
};

export default content;
