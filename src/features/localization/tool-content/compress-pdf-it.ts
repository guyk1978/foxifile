import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Comprimi i file PDF senza caricarli",
  intro: "Riduci le dimensioni dei file PDF direttamente nel browser. Scegli un livello di compressione, elabora uno o più file e scarica i risultati senza caricare i documenti su un server.",
  sections: [
    {
      heading: "A cosa serve lo strumento Comprimi PDF?",
      paragraphs: [
        "Lo strumento aiuta a ridurre le dimensioni dei documenti PDF. I file più piccoli possono essere più facili da archiviare, condividere e allegare alle e-mail.",
        "Puoi scegliere un livello di compressione per ogni file ed elaborare i documenti singolarmente o insieme."
      ]
    },
    {
      heading: "A chi è destinato questo strumento?",
      paragraphs: [
        "È utile per chiunque abbia bisogno di ridurre le dimensioni dei PDF prima di condividerli, archiviarli o inviarli.",
        "Puoi anche elaborare più documenti PDF nella stessa sessione."
      ],
      bullets: [
        "Chi prepara allegati PDF per le e-mail.",
        "Studenti e professionisti che condividono documenti.",
        "Chi organizza più file PDF."
      ]
    },
    {
      heading: "Come comprimere i file PDF",
      paragraphs: [
        "Aggiungi uno o più file PDF, scegli il livello di compressione per ciascun file e avvia il processo."
      ],
      bullets: [
        "Seleziona i file PDF.",
        "Scegli una compressione Leggera, Consigliata o Forte.",
        "Comprimi un file singolarmente oppure usa Comprimi tutto.",
        "Scarica ogni risultato separatamente oppure tutti insieme in un archivio ZIP."
      ]
    },
    {
      heading: "Formati supportati",
      paragraphs: [
        "Lo strumento accetta documenti PDF e permette di selezionare più file nella stessa sessione.",
        "I risultati sono file PDF. Puoi scaricare più risultati insieme in un archivio ZIP."
      ]
    },
    {
      heading: "La tua privacy viene prima di tutto",
      paragraphs: [
        "L'elaborazione avviene localmente nel browser tramite WebAssembly. I documenti vengono elaborati sul tuo dispositivo e non caricati sul nostro server.",
        "Puoi usare lo strumento senza inviare i tuoi PDF a un servizio remoto di elaborazione."
      ]
    }
  ],
  articleLink: {
    label: "Scopri di più sulla compressione PDF senza caricamento",
    href: "/articles/compress-pdf-without-uploading/"
  }
};

export default content;