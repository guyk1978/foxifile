import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Proteggere pagine selezionate di un PDF",
  intro: "Scegli le pagine da proteggere, imposta una password condivisa per quelle pagine e crea un archivio .foxipdf di FoxiFile. In seguito potrai visualizzare le pagine o ripristinare il documento come PDF normale dopo aver sbloccato le pagine protette.",
  sections: [
    {
      heading: "Cosa fa questo strumento?",
      paragraphs: [
        "PDF Protection Lab consente di selezionare pagine specifiche di un PDF e proteggerle con una password. Ogni pagina selezionata viene crittografata separatamente all’interno di un archivio FoxiFile.",
        "Le pagine non selezionate rimangono senza protezione e possono essere visualizzate senza inserire una password."
      ]
    },
    {
      heading: "A chi è rivolto?",
      bullets: [
        "A chi desidera limitare l’accesso solo ad alcune pagine di un documento.",
        "A chi vuole lasciare alcune pagine accessibili e proteggere le altre.",
        "A chi desidera aprire in seguito un archivio protetto o ripristinarlo come PDF normale."
      ]
    },
    {
      heading: "Come proteggere le pagine selezionate",
      bullets: [
        "Carica un file PDF e attendi che vengano visualizzate le pagine.",
        "Seleziona le pagine da proteggere. Puoi usare Seleziona tutto o Cancella selezione.",
        "Inserisci una password di almeno 8 caratteri e confermala. La stessa password verrà usata per tutte le pagine selezionate in questa operazione.",
        "Avvia la protezione e attendi che le pagine vengano crittografate e verificate.",
        "Scarica l’archivio .foxipdf e conserva la password in un luogo sicuro."
      ]
    },
    {
      heading: "Aprire o ripristinare un archivio FoxiFile",
      paragraphs: [
        "Puoi aprire un archivio .foxipdf nel lettore e scorrere le sue pagine. Le pagine non protette possono essere visualizzate direttamente. Per visualizzare una pagina protetta, devi prima sbloccarla con la relativa password.",
        "Puoi anche ripristinare l’intero documento come PDF normale. Inserisci la password o le password necessarie per tutte le pagine protette, quindi scarica il PDF ripristinato.",
        "Il ripristino supporta una password condivisa oppure password separate per le singole pagine protette, se l’archivio è stato creato con password differenti."
      ]
    },
    {
      heading: "Formato del file e note sulle password",
      paragraphs: [
        "La protezione crea un archivio .foxipdf, un formato specifico di FoxiFile e non un PDF standard. Non può essere aperto direttamente con un normale lettore PDF.",
        "L’attuale procedura di protezione utilizza una password condivisa per tutte le pagine selezionate nella stessa operazione. Durante il ripristino è possibile inserire password diverse se l’archivio contiene pagine protette con password differenti.",
        "Per ottenere un PDF normale, apri l’archivio in FoxiFile e completa la procedura di ripristino."
      ]
    },
    {
      heading: "La tua privacy",
      paragraphs: [
        "I tuoi file vengono elaborati localmente nel browser e non vengono caricati su un server. Il PDF originale rimane sul tuo dispositivo e puoi scaricare direttamente l’archivio creato."
      ]
    }
  ]
};

export default content;