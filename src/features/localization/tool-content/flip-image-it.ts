import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Capovolgi le immagini in orizzontale o verticale",
    "intro":  "Capovolgi le immagini in orizzontale, in verticale o in entrambe le direzioni. Visualizza il risultato, scegli PNG o JPEG e scarica le immagini singolarmente o in un archivio ZIP.",
    "sections":  [
                     {
                         "heading":  "Scegli la direzione del capovolgimento",
                         "bullets":  [
                                         "Capovolgi in orizzontale per creare un’immagine speculare da sinistra a destra.",
                                         "Capovolgi in verticale per invertire l’immagine dall’alto verso il basso.",
                                         "Capovolgi in entrambe le direzioni per applicare tutte e due le trasformazioni insieme."
                                     ]
                     },
                     {
                         "heading":  "Visualizza ed esporta le immagini",
                         "paragraphs":  [
                                            "Aggiungi una o più immagini e seleziona quella da modificare. Scegli la direzione e controlla il risultato nell’anteprima in tempo reale. Puoi cambiare direzione prima dell’esportazione.",
                                            "Esporta il risultato in formato PNG o JPEG. Per JPEG puoi regolare la qualità. Scarica ogni immagine singolarmente oppure raccogli più risultati in un unico archivio ZIP."
                                        ]
                     },
                     {
                         "heading":  "Elaborazione privata nel browser",
                         "paragraphs":  [
                                            "Le immagini vengono elaborate localmente nel browser e non vengono caricate. Puoi aggiungere più immagini, inclusi i file HEIC e HEIF supportati."
                                        ]
                     }
                 ]
};

export default content;
