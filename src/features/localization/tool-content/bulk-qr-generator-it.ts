import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Generatore di codici QR in blocco",
  intro: "Crea più codici QR da un elenco di testi, link o dati di fogli di calcolo. Importa file CSV o Excel, seleziona le colonne, personalizza l'aspetto e scarica i codici singolarmente o in un archivio ZIP.",
  sections: [
    {
      heading: "Che cos'è un generatore di codici QR in blocco?",
      paragraphs: [
        "Un generatore in blocco crea molti codici QR distinti da una raccolta di valori in un'unica operazione. Invece di inserire ogni elemento separatamente, puoi incollare un elenco o importare un foglio di calcolo.",
        "Ogni riga non vuota può generare il proprio codice QR. I valori duplicati vengono mantenuti come elementi separati."
      ]
    },
    {
      heading: "Aggiungere i dati",
      paragraphs: [
        "Incolla un elenco con un valore per riga oppure importa un file CSV o Excel. Se il foglio contiene più colonne, seleziona quella con il contenuto da codificare e, facoltativamente, un'altra colonna per le etichette."
      ],
      bullets: [
        "Incolla testi o indirizzi web, uno per riga.",
        "Importa file CSV o cartelle di lavoro Excel.",
        "Se necessario, seleziona il foglio e la colonna del contenuto.",
        "Usa un'altra colonna per assegnare nomi o etichette ai codici.",
        "Le righe vuote vengono ignorate, mentre i valori ripetuti vengono mantenuti."
      ]
    },
    {
      heading: "Personalizzare e generare i codici QR",
      paragraphs: [
        "Imposta le opzioni comuni per tutti i codici: colori di primo piano e sfondo, dimensione dell'immagine, margine e livello di correzione degli errori. Le stesse impostazioni vengono applicate all'intero gruppo."
      ],
      bullets: [
        "Controlla quanti elementi possono essere generati.",
        "Esamina l'anteprima e cerca un elemento specifico.",
        "Scarica ogni codice singolarmente come immagine PNG.",
        "Crea un archivio ZIP con tutte le immagini QR.",
        "Stampa un foglio di codici con le relative etichette."
      ]
    },
    {
      heading: "Come usare il generatore in blocco",
      bullets: [
        "Incolla un elenco o carica un file CSV o Excel.",
        "Se hai importato un foglio di calcolo, seleziona il foglio e la colonna del contenuto.",
        "Se vuoi, seleziona una colonna per le etichette.",
        "Personalizza le impostazioni dei codici QR.",
        "Genera i codici e controlla i risultati.",
        "Scarica le immagini singolarmente, crea uno ZIP o stampa il foglio."
      ]
    },
    {
      heading: "Elaborazione locale e privacy",
      paragraphs: [
        "L'elenco e i fogli di calcolo vengono elaborati localmente nel browser. Le informazioni utilizzate per creare i codici QR non vengono caricate su FoxiFile né inviate a un servizio esterno."
      ]
    }
  ]
};

export default content;