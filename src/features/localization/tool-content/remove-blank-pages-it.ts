import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Rimuovi le pagine vuote da PDF",
  intro: "Analizza un PDF per individuare le pagine che sembrano vuote, controlla i risultati e rimuovi quelle che non ti servono. Scarica un nuovo PDF con le pagine rimanenti.",
  sections: [
    {
      heading: "Cosa fa lo strumento per rimuovere le pagine vuote?",
      paragraphs: [
        "Questo strumento analizza le pagine di un PDF e stima la quantità di contenuto visibile presente in ciascuna. Individua le pagine che sembrano vuote, segnala quelle che potrebbero contenere poco contenuto e permette di rimuovere le pagine selezionate da un nuovo PDF.",
        "Il file originale non viene modificato. Lo strumento crea un PDF separato con le pagine che scegli di conservare."
      ]
    },
    {
      heading: "A chi è utile questo strumento?",
      paragraphs: [
        "È utile quando un PDF contiene pagine vuote non necessarie, ad esempio dopo una scansione, l'unione di documenti o l'esportazione di file."
      ],
      bullets: [
        "Studenti che vogliono ripulire appunti e materiali di studio scansionati.",
        "Professionisti che preparano report e documenti da condividere.",
        "Chiunque voglia rimuovere le pagine vuote prima di stampare o archiviare un PDF."
      ]
    },
    {
      heading: "Come rimuovere le pagine vuote",
      paragraphs: [
        "Carica un PDF e attendi il completamento dell'analisi delle pagine. Scegli la selezione automatica oppure controlla le pagine manualmente prima di creare il documento ripulito."
      ],
      bullets: [
        "In modalità automatica, le pagine identificate come vuote vengono selezionate per la rimozione.",
        "In modalità revisione, esamina le miniature e seleziona o deseleziona le singole pagine.",
        "Usa Seleziona tutto o Deseleziona tutto per modificare rapidamente la selezione in modalità revisione.",
        "Apri l'anteprima di una pagina per esaminarla ingrandita, regolare lo zoom e spostarti tra le pagine.",
        "Controlla le pagine selezionate e assicurati che ne rimanga almeno una.",
        "Seleziona Rimuovi e scarica per creare il PDF ripulito. Puoi scaricare nuovamente il risultato quando serve."
      ]
    },
    {
      heading: "Rilevamento e file supportati",
      paragraphs: [
        "Lo strumento accetta un file PDF alla volta. Analizza le immagini renderizzate delle pagine per stimare la quantità di contenuto non bianco presente in ciascuna. Le pagine vengono classificate come vuote, sospette o contenenti contenuto.",
        "La selezione automatica riguarda le pagine classificate come vuote. Le pagine classificate come sospette non vengono selezionate automaticamente e devono essere controllate con attenzione. Il rilevamento si basa sul contenuto visivo e non garantisce di individuare tutte le pagine vuote o di riconoscere correttamente ogni segno tenue, elemento chiaro o impaginazione insolita.",
        "Il risultato è un nuovo PDF creato dalle pagine conservate, nel loro ordine originale. Lo strumento rimuove le pagine senza riscrivere il contenuto visibile delle pagine mantenute."
      ]
    },
    {
      heading: "La tua privacy prima di tutto",
      paragraphs: [
        "Il PDF viene letto, analizzato ed elaborato localmente nel browser. Il documento non viene caricato sul server FoxiFile per rilevare o rimuovere le pagine vuote.",
        "Il PDF originale rimane invariato. Scarica il nuovo PDF per salvarlo sul tuo dispositivo."
      ]
    }
  ]
};

export default content;