import type { ToolContent } from "./types";
const content: ToolContent = {
    title: "Convertire immagini in testo online",
    intro: "Estrai testo modificabile dalle immagini con la tecnologia OCR. Riconosci il testo in 11 lingue, controlla il risultato e copialo o scarica file TXT.",
    sections: [
        { heading: "Come funziona l'OCR", paragraphs: ["Il riconoscimento ottico dei caratteri (OCR) analizza l'immagine e identifica caratteri e parole. Lo strumento utilizza Tesseract OCR nel browser e carica il motore e i dati linguistici dai file dell'app FoxiFile."] },
        { heading: "Aggiungere immagini e scegliere le lingue", bullets: ["Carica immagini JPG, JPEG, PNG, WebP, BMP, HEIC o HEIF.", "Scegli tra 11 lingue: inglese, ebraico, arabo, spagnolo, francese, tedesco, italiano, portoghese, russo, cinese semplificato e giapponese.", "Elabora più immagini nella stessa sessione e ottieni un testo separato per ciascuna."] },
        { heading: "Controllare, copiare e scaricare il testo", bullets: ["Controlla e modifica il testo riconosciuto.", "Copia il risultato negli appunti.", "Scarica un risultato come TXT o più risultati in un archivio ZIP."] },
        { heading: "Limiti e precisione del riconoscimento", paragraphs: ["Ogni immagine può avere una dimensione massima di 40 MB e 100 megapixel. Per l'OCR viene ridimensionata quando necessario per rispettare i limiti di elaborazione.", "La precisione dipende da risoluzione, nitidezza, contrasto, orientamento e lingua selezionata. Scrittura a mano, caratteri insoliti, layout complessi e immagini di bassa qualità possono causare errori. Controlla sempre il risultato: l'OCR non garantisce una trascrizione perfetta."] },
        { heading: "Elaborazione privata nel browser", paragraphs: ["Il riconoscimento viene eseguito nel browser. Le immagini non vengono caricate su un server di elaborazione FoxiFile. Il motore OCR e i dati linguistici vengono caricati dai file dell'app e possono essere memorizzati nella cache."] }
    ]
};
export default content;