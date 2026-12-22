import type { ToolContent } from "./types";

const content: ToolContent = {
    title: "Aggiungi testo alle immagini",
    intro: "Aggiungi testo personalizzato alle tue immagini. Crea e modifica più livelli di testo, personalizzane l'aspetto e la posizione ed esporta le immagini finite.",
    sections: [
        {
            heading: "Aggiungere e organizzare i livelli di testo",
            bullets: [
                "Aggiungi più livelli di testo, selezionali, duplicali o eliminali.",
                "Sposta, ridimensiona e ruota il testo direttamente nell'anteprima.",
                "Modifica l'ordine dei livelli e usa le funzioni annulla e ripristina."
            ]
        },
        {
            heading: "Personalizzare l'aspetto",
            paragraphs: [
                "Modifica il testo e scegli carattere, dimensione, colore, allineamento e opacità. Applica grassetto, corsivo e sottolineato.",
                "Visualizza le modifiche mentre lavori. Gestisci più immagini nella stessa sessione e personalizza il testo di ciascuna separatamente."
            ]
        },
        {
            heading: "Esportare le immagini",
            paragraphs: [
                "Scarica le immagini modificate in formato PNG, JPG o WebP. Puoi regolare la qualità di output per JPG e WebP.",
                "Se modifichi più immagini, scarica tutti i risultati insieme in un archivio ZIP."
            ]
        },
        {
            heading: "Elaborazione privata nel browser",
            paragraphs: [
                "Le immagini vengono elaborate localmente nel browser e non vengono caricate. Sono supportati i formati JPEG, PNG, WebP, BMP, HEIC e HEIF."
            ]
        }
    ]
};

export default content;