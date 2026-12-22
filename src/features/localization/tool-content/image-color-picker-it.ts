import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Seleziona i colori da qualsiasi immagine",
  intro: "Carica un'immagine e seleziona un pixel per identificarne il colore. Copia il valore esatto in HEX, RGB o RGBA, controlla la posizione e ritrova i colori selezionati di recente.",
  sections: [
    {
      heading: "Come usare il selettore di colori",
      paragraphs: [
        "Carica un'immagine PNG, JPG, JPEG o WebP. Fai clic o tocca l'immagine per selezionare il colore del pixel desiderato. Puoi anche usare la tastiera per selezionare il centro dell'immagine.",
        "Il colore selezionato viene mostrato in un'anteprima insieme ai relativi valori e alle coordinate nell'immagine. Usa i comandi di copia per copiare il formato che ti serve."
      ]
    },
    {
      heading: "Formati colore e cronologia",
      bullets: [
        "HEX: valore esadecimale del colore, con una componente alfa quando il pixel è trasparente.",
        "RGB: valori dei canali rosso, verde e blu.",
        "RGBA: valori RGB insieme al livello di trasparenza del pixel.",
        "Colori recenti: puoi ritrovare fino a 20 colori selezionati durante la sessione di lavoro corrente."
      ]
    },
    {
      heading: "Formati e limiti delle immagini",
      bullets: [
        "Formati supportati: PNG, JPG, JPEG e WebP.",
        "Dimensione massima del file: 50 MB.",
        "Dimensioni massime: 32.767 pixel per lato e 40 megapixel complessivi."
      ]
    },
    {
      heading: "La tua privacy",
      paragraphs: [
        "L'immagine viene elaborata localmente nel browser e non viene caricata su un server. Rimane sul tuo dispositivo mentre selezioni i colori."
      ]
    }
  ],
  articleLink: {
    label: "Scopri come selezionare i colori da un'immagine",
    href: "/articles/pick-colors-from-image-online/"
  }
};

export default content;