import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Come riparare un PDF danneggiato",
  intro: "Repair PDF di FoxiFile tenta di ricostruire la struttura interna di un PDF danneggiato direttamente nel browser. In seguito verifica se il file riscritto può essere riaperto e mantiene il numero di pagine originale.",
  sections: [
    {
      heading: "Cosa fa lo strumento Ripara PDF?",
      paragraphs: [
        "Lo strumento tenta di risolvere i problemi strutturali di un PDF caricando il documento e riscrivendone la struttura interna.",
        "Dopo la riscrittura, prova ad aprire nuovamente il nuovo file e verifica che il numero di pagine corrisponda a quello originale. Se i controlli hanno esito positivo, puoi scaricare una copia riparata separata.",
        "Questo processo non garantisce che ogni documento danneggiato possa essere riparato o che i contenuti persi possano essere recuperati."
      ]
    },
    {
      heading: "A chi è destinato questo strumento?",
      paragraphs: [
        "È utile quando un PDF non si apre correttamente o sembra presentare problemi strutturali che impediscono a un lettore PDF di elaborarlo.",
        "Puoi provarlo se hai un PDF danneggiato e vuoi verificare se è possibile riscriverne correttamente la struttura.",
        "Non è una soluzione garantita per file gravemente danneggiati, pagine mancanti o testi e immagini persi."
      ]
    },
    {
      heading: "Come riparare un PDF",
      bullets: [
        "Seleziona un file PDF dal tuo dispositivo oppure trascinalo nell’area di caricamento.",
        "Controlla il file selezionato e avvia la riparazione.",
        "Attendi mentre lo strumento tenta di caricare e riscrivere il documento.",
        "Lo strumento prova a riaprire il PDF riparato e a confrontarne il numero di pagine con quello originale.",
        "Se la convalida riesce, scarica il nuovo file il cui nome termina con _repaired.pdf."
      ]
    },
    {
      heading: "Formati supportati e limitazioni",
      paragraphs: [
        "Lo strumento accetta un file PDF alla volta e produce un PDF riparato. Non offre la selezione delle pagine né altre impostazioni di riparazione.",
        "I PDF crittografati o protetti da password non sono supportati. Lo strumento non aggira le password e non rimuove la crittografia.",
        "Una convalida riuscita conferma che il file riscritto può essere riaperto e mantiene lo stesso numero di pagine. Non verifica che tutti i testi, le immagini, i caratteri e i dettagli di impaginazione siano intatti.",
        "I file gravemente danneggiati e i contenuti mancanti potrebbero non essere recuperabili. La riscrittura di un PDF può inoltre invalidare le firme digitali esistenti."
      ]
    },
    {
      heading: "I tuoi file e la privacy",
      paragraphs: [
        "Il PDF viene elaborato localmente nel browser. Non viene caricato sul server FoxiFile per la riparazione.",
        "Il documento riparato viene creato nel browser e scaricato come file separato. Il PDF originale non viene modificato.",
        "Conserva una copia di backup dei documenti importanti e controlla il file riparato prima di utilizzarlo, soprattutto se contiene informazioni importanti o firme."
      ]
    }
  ],
  articleLink: {
    label: "Leggi la guida completa per riparare un PDF",
    href: "/articles/repair-pdf-without-uploading/"
  }
};

export default content;