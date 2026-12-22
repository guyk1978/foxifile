import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Dividere file PDF",
  intro: "Dividi un documento PDF in più file PDF più piccoli direttamente nel browser. Seleziona singole pagine o intervalli di pagine e scarica tutti i file ottenuti insieme in un unico archivio ZIP.",
  sections: [
    {
      heading: "Cosa fa lo strumento per dividere PDF?",
      paragraphs: [
        "Lo strumento divide un documento PDF in file separati in base ai gruppi di pagine specificati. Ogni gruppo separato da una virgola crea un file PDF distinto contenente le pagine selezionate."
      ]
    },
    {
      heading: "A chi è utile questo strumento?",
      paragraphs: [
        "È utile quando devi separare capitoli, moduli, fatture, sezioni specifiche o singole pagine da un PDF più grande senza creare manualmente ogni documento."
      ]
    },
    {
      heading: "Come si divide un PDF?",
      bullets: [
        "Seleziona un file PDF oppure trascinalo nell'area di caricamento.",
        "Inserisci i numeri delle pagine o gli intervalli da estrarre, separando i gruppi con virgole.",
        "Puoi indicare una singola pagina, ad esempio 5, oppure un intervallo, ad esempio 2-6.",
        "Combina più gruppi, ad esempio: 1-3, 5, 8-10.",
        "Avvia la divisione e scarica l'archivio ZIP."
      ]
    },
    {
      heading: "Intervalli di pagine e file risultanti",
      paragraphs: [
        "Ogni gruppo separato da una virgola diventa un file PDF distinto. Ad esempio, inserendo 1-3, 5, 8-10 vengono creati tre file: uno con le pagine da 1 a 3, uno con la pagina 5 e uno con le pagine da 8 a 10.",
        "Lo strumento verifica che gli intervalli siano validi e non superino il numero di pagine del documento. I PDF generati vengono raccolti in un unico archivio ZIP il cui nome riprende quello del file originale e termina con -split.zip."
      ]
    },
    {
      heading: "I tuoi file e la privacy",
      paragraphs: [
        "Il tuo PDF viene elaborato localmente nel browser e non viene caricato su un server. La divisione avviene sul tuo dispositivo e puoi salvare direttamente l'archivio ZIP risultante."
      ]
    }
  ]
};

export default content;