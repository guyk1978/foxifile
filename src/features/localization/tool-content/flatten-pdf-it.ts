import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Appiattire PDF",
  intro: "Trasforma i campi modulo interattivi di un PDF in contenuti statici oppure converti ogni pagina in un'immagine all'interno di un nuovo PDF. Scegli il metodo più adatto al documento.",
  sections: [
    {
      heading: "Scegli come appiattire il PDF",
      paragraphs: [
        "Appiattisci campi modulo trasforma i campi interattivi supportati in contenuti statici della pagina. Il resto della pagina non viene convertito in un'immagine.",
        "Appiattisci tutto esegue il rendering di ogni pagina come immagine PNG e inserisce le immagini in un nuovo PDF. Il contenuto delle pagine diventa statico e il testo del documento risultante non può più essere selezionato o cercato."
      ]
    },
    {
      heading: "Come usare lo strumento",
      bullets: [
        "Carica un file PDF.",
        "Scegli Appiattisci campi modulo oppure Appiattisci tutto.",
        "Se scegli Appiattisci tutto, seleziona una qualità di 1,5×, 2× o 3×.",
        "Avvia il processo e scarica il PDF appiattito."
      ]
    },
    {
      heading: "Qualità e compatibilità",
      paragraphs: [
        "Una qualità di rendering più alta può produrre immagini più nitide, ma può anche aumentare le dimensioni del file e le risorse necessarie per l'elaborazione. Le pagine molto grandi possono superare i limiti di pixel o di dimensione della tela.",
        "La modalità dei campi modulo non supporta i moduli XFA e richiede che il PDF contenga campi modulo. Se il documento non ne contiene, puoi usare l'altra modalità se adatta alle tue esigenze."
      ]
    },
    {
      heading: "I tuoi file restano privati",
      paragraphs: [
        "L'elaborazione del PDF avviene localmente nel browser. Il file non viene caricato su un server."
      ]
    }
  ]
};

export default content;