import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertitore di lunghezza",
  intro: "Converti istantaneamente lunghezze e distanze tra unità metriche, imperiali, statunitensi e nautiche. Inserisci un valore, scegli le unità e il risultato si aggiornerà automaticamente.",
  sections: [
    {
      heading: "Come convertire una lunghezza",
      paragraphs: [
        "Inserisci un valore in uno dei campi e seleziona le unità di partenza e di destinazione. L'altro valore si aggiornerà automaticamente. Usa il pulsante di scambio per invertire la direzione della conversione."
      ]
    },
    {
      heading: "Unità di lunghezza supportate",
      bullets: [
        "Metriche: millimetri, centimetri, metri e chilometri.",
        "Imperiali e statunitensi: pollici, piedi, iarde e miglia.",
        "Altre: miglia nautiche."
      ]
    },
    {
      heading: "Salvare e riutilizzare le conversioni",
      paragraphs: [
        "Salva le conversioni più frequenti con un nome e un colore personalizzati. Puoi caricare, rinominare, cambiare colore o eliminare gli elementi salvati e consultare i calcoli recenti."
      ]
    },
    {
      heading: "Copiare e gestire la cronologia",
      paragraphs: [
        "Copia il valore convertito o l'espressione completa. Le conversioni salvate e la cronologia recente vengono memorizzate localmente nel browser tramite IndexedDB, non in un account remoto."
      ]
    }
  ]
};

export default content;