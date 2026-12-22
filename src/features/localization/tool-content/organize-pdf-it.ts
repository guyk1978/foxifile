import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Come organizzare le pagine di un PDF",
  intro: "Riordina le pagine di un PDF, ruota quelle con l’orientamento errato ed elimina quelle che non ti servono. Controlla le modifiche nell’anteprima e salva un nuovo PDF organizzato.",
  sections: [
    {
      heading: "Cosa permette di fare lo strumento Organizza PDF?",
      paragraphs: [
        "Lo strumento consente di modificare l’ordine delle pagine di un documento, ruotare singole pagine ed eliminare quelle non necessarie. Puoi controllare le miniature e aprire un’anteprima ingrandita prima di salvare.",
        "Viene creato un nuovo PDF con l’ordine e le rotazioni selezionati. Il file originale non viene sovrascritto."
      ]
    },
    {
      heading: "A chi è utile questo strumento?",
      paragraphs: [
        "Usalo quando le pagine scansionate sono nell’ordine sbagliato, alcune sono orientate lateralmente o il documento contiene pagine che non ti servono più. È utile per organizzare relazioni, moduli, materiali di studio e documenti scansionati."
      ]
    },
    {
      heading: "Come si usa?",
      bullets: [
        "Carica un file PDF.",
        "Trascina le miniature per riordinare le pagine oppure usa i controlli con le frecce.",
        "Ruota le singole pagine quando è necessario correggerne l’orientamento.",
        "Elimina le pagine che non vuoi nel documento finale.",
        "Apri l’anteprima ingrandita per controllare una pagina e regolare lo zoom.",
        "Salva il PDF organizzato per creare e scaricare un nuovo file."
      ]
    },
    {
      heading: "Quali formati e opzioni sono supportati?",
      paragraphs: [
        "Lo strumento elabora un documento PDF alla volta. Puoi riordinare, ruotare, eliminare e visualizzare in anteprima le sue pagine. Il documento salvato mantiene l’ordine e le rotazioni selezionati."
      ]
    },
    {
      heading: "Che cosa succede al tuo file?",
      paragraphs: [
        "Il PDF viene elaborato localmente nel browser e non viene caricato sul nostro server. Il risultato viene creato nel browser e scaricato sul tuo dispositivo."
      ]
    }
  ]
};

export default content;