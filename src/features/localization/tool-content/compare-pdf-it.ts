import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Confronta documenti PDF",
  intro: "Confronta due versioni di un PDF per individuare il testo aggiunto, rimosso o rimasto invariato. FoxiFile confronta il testo estratto pagina per pagina e presenta le differenze in un report chiaro.",
  sections: [
    {
      heading: "Cosa fa lo strumento Confronta PDF?",
      paragraphs: [
        "Lo strumento legge il testo da un PDF originale e da una versione aggiornata, quindi confronta le pagine e le righe corrispondenti. I risultati mostrano le righe aggiunte, quelle rimosse e le pagine che contengono modifiche."
      ]
    },
    {
      heading: "A chi è utile?",
      paragraphs: [
        "È utile per controllare versioni riviste di contratti, relazioni, manuali, proposte e altri documenti PDF contenenti testo. Aiuta a individuare le modifiche tra una versione precedente e una più recente."
      ]
    },
    {
      heading: "Come confrontare due PDF",
      bullets: [
        "Carica il PDF originale nella prima area.",
        "Carica il PDF aggiornato nella seconda area.",
        "Avvia il confronto PDF e attendi che il testo venga estratto e confrontato.",
        "Esamina il riepilogo e l’elenco, pagina per pagina, delle righe aggiunte e rimosse."
      ]
    },
    {
      heading: "File supportati e limiti",
      bullets: [
        "Entrambi i file devono essere documenti PDF.",
        "Ogni file può avere una dimensione massima di 100 MB e contenere fino a 250 pagine.",
        "Il confronto si basa sul testo estratto e abbina le pagine in base al numero di pagina.",
        "Le pagine scansionate senza un livello di testo estraibile possono risultare non disponibili. Lo strumento non esegue OCR.",
        "Lo strumento confronta il contenuto testuale, non l’aspetto visivo, le immagini, i caratteri o la formattazione."
      ]
    },
    {
      heading: "I file restano sul tuo dispositivo",
      paragraphs: [
        "L’estrazione e il confronto del testo avvengono localmente nel browser. I documenti non vengono caricati su un server. Lo strumento mostra un report e non crea un PDF unito o modificato."
      ]
    }
  ]
};

export default content;