import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Stampare più foto su una sola pagina",
  intro: "Disponi le tue foto su pagine pronte per la stampa e crea un PDF direttamente nel browser. Scegli il formato della carta, l’orientamento, il numero di foto per pagina, i margini e la spaziatura. Le foto restano sul tuo dispositivo.",
  sections: [
    {
      heading: "Crea un layout per stampare le foto",
      paragraphs: [
        "Photo Print ti permette di inserire più immagini sullo stesso foglio invece di stampare ogni foto separatamente. Scegli il formato A4, A5 o Letter e l’orientamento verticale oppure orizzontale.",
        "Scegli 1, 2, 4, 6, 9, 12 o 16 foto per pagina. Regola i margini e lo spazio tra le immagini in base alla stampante e alla carta."
      ]
    },
    {
      heading: "Adatta o riempi le foto",
      paragraphs: [
        "Usa Fit per mostrare l’intera foto senza ritagliarla. Scegli Fill per riempire tutta l’area disponibile, ritagliando i bordi quando necessario."
      ]
    },
    {
      heading: "Anteprima ed esportazione",
      bullets: [
        "Aggiungi più immagini e cambia il loro ordine prima della stampa.",
        "Rimuovi singole foto dal layout.",
        "Visualizza l’anteprima delle pagine mentre modifichi le impostazioni.",
        "Esporta le pagine in PDF oppure stampale."
      ]
    },
    {
      heading: "Elaborazione privata nel browser",
      paragraphs: [
        "Photo Print elabora le immagini localmente nel browser. Le tue foto non vengono caricate su FoxiFile per l’elaborazione."
      ]
    }
  ]
};

export default content;