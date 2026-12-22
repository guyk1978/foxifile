import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Modifica PDF",
  intro: "Aggiungi testo, immagini e firme alle pagine PDF direttamente nel browser. Posiziona e personalizza i contenuti aggiunti, quindi scarica una copia modificata del documento.",
  sections: [
    {
      heading: "Cosa fa questo strumento?",
      paragraphs: [
        "Modifica PDF consente di posizionare nuovo testo e immagini sopra le pagine PDF esistenti. È utile per aggiungere note, etichette, recapiti e firme come immagini. Non riscrive direttamente il testo già presente nel documento originale."
      ]
    },
    {
      heading: "A chi è rivolto?",
      paragraphs: [
        "Usa questo strumento quando devi aggiungere informazioni a un PDF, inserire un'immagine della firma o arricchire un documento con testo e grafica senza installare software sul computer."
      ]
    },
    {
      heading: "Come si usa?",
      bullets: [
        "Carica un file PDF o trascinalo nell'area di lavoro.",
        "Usa i controlli di navigazione per passare da una pagina all'altra.",
        "Inserisci il testo e aggiungilo alla pagina corrente, oppure carica un'immagine PNG o JPEG.",
        "Seleziona un elemento aggiunto e trascinalo nella posizione desiderata. Usa le maniglie per ridimensionarlo o ruotarlo.",
        "Modifica le impostazioni disponibili per testo o immagini e rimuovi gli elementi aggiunti quando necessario.",
        "Al termine, scarica il PDF modificato."
      ]
    },
    {
      heading: "Opzioni per testo e immagini",
      paragraphs: [
        "Le impostazioni del testo includono dimensione e colore del carattere, stile normale o grassetto, allineamento, opacità e direzione da sinistra a destra o da destra a sinistra. Le immagini possono essere spostate, ridimensionate, ruotate e regolate nell'opacità. I file immagine devono essere PNG o JPEG e non superare i 15 MB ciascuno."
      ]
    },
    {
      heading: "Esportazione del PDF",
      paragraphs: [
        "Il file esportato mantiene le pagine del documento originale e include il testo e le immagini aggiunti alle rispettive pagine. Il nuovo testo viene incorporato nel PDF come contenuto immagine. Il file scaricato mantiene il nome originale con il suffisso -edited.pdf."
      ]
    },
    {
      heading: "File e privacy",
      paragraphs: [
        "Il PDF e le immagini aggiunte vengono elaborati localmente nel browser e non vengono caricati sui server FoxiFile."
      ]
    }
  ]
};

export default content;