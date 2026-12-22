import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertire PDF in immagini",
  intro: "Trasforma le pagine di un PDF in immagini PNG o JPG separate direttamente nel browser. Scegli le pagine da convertire, imposta la risoluzione e scarica le immagini singolarmente o insieme in un file ZIP.",
  sections: [
    {
      heading: "Cosa fa questo strumento?",
      paragraphs: [
        "PDF in immagini trasforma le pagine di un documento PDF in file immagine separati. Puoi esportare le pagine in formato PNG o JPG e scegliere la risoluzione di rendering."
      ]
    },
    {
      heading: "A chi è rivolto?",
      paragraphs: [
        "Usa questo strumento quando hai bisogno di versioni immagine delle pagine PDF da condividere, inserire in presentazioni, documenti, siti web o altri flussi di lavoro che richiedono file immagine individuali."
      ]
    },
    {
      heading: "Come si usa?",
      bullets: [
        "Seleziona un file PDF oppure trascinalo nell’area di caricamento.",
        "Scegli se convertire tutte le pagine, un intervallo o pagine specifiche. Puoi anche selezionare le pagine dalla galleria delle miniature.",
        "Scegli PNG o JPG e imposta la risoluzione su 96, 150, 200 o 300 DPI.",
        "Per il formato JPG, regola la qualità dell’immagine dal 60% al 100%.",
        "Avvia la conversione e scarica ogni immagine separatamente oppure tutte insieme in un unico file ZIP."
      ]
    },
    {
      heading: "Formati e impostazioni",
      paragraphs: [
        "Input: PDF. Output: PNG o JPG. Puoi convertire tutte le pagine oppure scegliere un intervallo o un elenco di pagine specifiche. Gli elenchi supportano numeri separati da virgole e intervalli, ad esempio: 1, 3, 5-7. Le risoluzioni disponibili sono 96, 150, 200 e 300 DPI. La qualità JPG è regolabile dal 60% al 100% ed è disponibile solo per l’output JPG."
      ]
    },
    {
      heading: "Anteprima e download",
      paragraphs: [
        "Lo strumento mostra le miniature delle pagine per consentirti di esaminarle e selezionarle prima della conversione. Puoi aprire un’anteprima ingrandita, regolare lo zoom e spostarti tra le pagine. Le immagini convertite possono essere scaricate singolarmente o insieme in un archivio ZIP."
      ]
    },
    {
      heading: "I tuoi file e la privacy",
      paragraphs: [
        "Il PDF viene elaborato localmente nel browser e non viene caricato sui server di FoxiFile."
      ]
    }
  ]
};

export default content;