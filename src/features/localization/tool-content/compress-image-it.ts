import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Comprimi immagini online",
  intro: "Riduci le dimensioni dei file immagine direttamente nel browser. Elabora più immagini, scegli formato e qualità, modifica le dimensioni e prova a raggiungere una dimensione file desiderata.",
  sections: [
    {
      heading: "Cosa offre il compressore di immagini",
      paragraphs: [
        "Comprimi le immagini singolarmente o in batch. Scegli l'output WebP automatico, mantieni un formato originale supportato oppure converti in WebP, JPEG o PNG.",
        "La modalità automatica prova prima l'esportazione WebP e utilizza PNG come alternativa se il browser non supporta tale esportazione."
      ],
      bullets: [
        "Scegli una qualità più bassa, bilanciata o alta, oppure imposta un valore dal 10% al 100%.",
        "Imposta larghezza e altezza massime mantenendo le proporzioni dell'immagine.",
        "Imposta una dimensione file obiettivo e consenti un ulteriore ridimensionamento per provare a raggiungerla.",
        "Personalizza qualità, formato, dimensioni e dimensione obiettivo per ogni immagine.",
        "Scarica i risultati singolarmente o in un archivio ZIP."
      ]
    },
    {
      heading: "Come comprimere le immagini",
      paragraphs: [
        "Aggiungi una o più immagini, scegli qualità e formato di output e, se necessario, attiva il ridimensionamento o la dimensione obiettivo. Avvia la compressione e scarica i file."
      ],
      bullets: [
        "Scegli WebP o JPEG per una compressione con perdita e qualità regolabile.",
        "L'esportazione PNG non utilizza l'impostazione di qualità come JPEG o WebP.",
        "Con una dimensione obiettivo attiva, il compressore prova livelli di qualità inferiori. Il ridimensionamento aggiuntivo può aiutare, ma non garantisce il raggiungimento della dimensione richiesta."
      ]
    },
    {
      heading: "Privacy e gestione dei file",
      paragraphs: [
        "La decodifica, il ridimensionamento e la codifica delle immagini avvengono nel browser. I file di output vengono creati localmente per il download e le immagini non vengono caricate su un server di conversione."
      ]
    }
  ]
};

export default content;