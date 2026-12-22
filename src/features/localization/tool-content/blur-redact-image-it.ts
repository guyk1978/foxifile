import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Sfocare e oscurare immagini online",
  intro: "Sfoca, pixelizza o copri le aree selezionate con un rettangolo nero pieno. Modifica le immagini nel browser e scarica i risultati come PNG o ZIP.",
  sections: [
    { heading: "Seleziona un'area", paragraphs: ["Carica un'immagine e trascina sulle zone che desideri modificare. Puoi creare più aree separate e gestirle individualmente."] },
    { heading: "Scegli un effetto", bullets: ["Sfocatura: ammorbidisce i dettagli.", "Pixelizzazione: trasforma i dettagli in un mosaico.", "Oscuramento: copre l'area con un rettangolo nero pieno."] },
    { heading: "Regola le aree", paragraphs: ["Modifica l'intensità della sfocatura o la dimensione dei pixel, seleziona le aree esistenti, annulla l'ultima azione o elimina tutte le aree."] },
    { heading: "Scarica le immagini", paragraphs: ["Esporta un'immagine come PNG. Se modifichi più immagini, scarica tutti i risultati in un archivio ZIP."] },
    { heading: "Privacy e informazioni sensibili", paragraphs: ["Sfocatura e pixelizzazione potrebbero non nascondere completamente i dettagli identificativi e non sono una censura sicura. Per le informazioni sensibili, usa l'effetto nero pieno e controlla l'immagine esportata prima di condividerla. Le immagini vengono elaborate localmente nel browser e non vengono caricate."] },
    { heading: "Formati e limiti", paragraphs: ["Supporta JPEG, PNG, WebP, BMP, HEIC e HEIF. Ogni file può raggiungere 40 MB e l'immagine può contenere fino a 100 megapixel."] }
  ]
};

export default content;