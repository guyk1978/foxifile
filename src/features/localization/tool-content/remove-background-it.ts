import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Rimozione dello sfondo con IA",
    "intro":  "Rimuovi lo sfondo dalle immagini con uno strumento basato sull\u0027intelligenza artificiale che funziona nel browser. Confronta l\u0027immagine originale con il risultato trasparente e scarica il PNG finale.",
    "sections":  [
                     {
                         "heading":  "Cosa fa questo strumento?",
                         "paragraphs":  [
                                            "Lo strumento utilizza un modello di IA per individuare il soggetto principale di un\u0027immagine e rendere trasparente lo sfondo circostante. Il risultato è un\u0027immagine PNG con trasparenza che mantiene le dimensioni originali."
                                        ]
                     },
                     {
                         "heading":  "A chi è rivolto?",
                         "paragraphs":  [
                                            "È utile per preparare foto di prodotti, ritratti, grafiche e altre immagini per presentazioni, siti web, negozi online, documenti e progetti creativi che richiedono uno sfondo trasparente."
                                        ]
                     },
                     {
                         "heading":  "Come si usa?",
                         "bullets":  [
                                         "Seleziona o trascina una o più immagini nell\u0027area di caricamento.",
                                         "Scegli un\u0027immagine dalla galleria per lavorarci.",
                                         "Seleziona Rimuovi sfondo per avviare l\u0027elaborazione IA di quell\u0027immagine.",
                                         "Confronta l\u0027immagine originale con il risultato trasparente.",
                                         "Scarica il PNG finale oppure tutte le immagini completate in un archivio ZIP."
                                     ]
                     },
                     {
                         "heading":  "Quali formati e opzioni sono supportati?",
                         "bullets":  [
                                         "Input: formati immagine che il browser è in grado di decodificare. L\u0027area di caricamento accetta file immagine e le estensioni HEIC/HEIF, ma la decodifica effettiva dipende dal browser.",
                                         "Output: PNG con sfondo trasparente.",
                                         "Il risultato mantiene le dimensioni originali dell\u0027immagine.",
                                         "È possibile aggiungere più immagini alla galleria, ma la rimozione dello sfondo viene avviata separatamente per ogni immagine.",
                                         "Le immagini completate possono essere scaricate singolarmente o insieme in un archivio ZIP.",
                                         "Il modello IA richiede il supporto WebGPU nel browser. Non è previsto un fallback automatico a WASM."
                                     ]
                     },
                     {
                         "heading":  "Cosa succede ai tuoi file?",
                         "paragraphs":  [
                                            "L\u0027elaborazione avviene localmente nel browser tramite un modello IA e WebGPU. Le immagini non vengono caricate sul nostro server. Il modello analizza una rappresentazione di 512 × 512 e applica la maschera di trasparenza stimata alle dimensioni originali dell\u0027immagine. I risultati possono variare in base all\u0027immagine."
                                        ]
                     }
                 ],
    "articleLink":  {
                        "label":  "Leggi la guida: Come rimuovere lo sfondo da un\u0027immagine online",
                        "href":  "/articles/remove-image-background-online/"
                    }
};

export default content;
