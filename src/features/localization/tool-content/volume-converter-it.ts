import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertitore di volume",
  intro: "Converti istantaneamente i volumi dei liquidi tra unità metriche, statunitensi e imperiali. Inserisci un valore, scegli le unità e visualizza il risultato aggiornato automaticamente.",
  sections: [
    {
      heading: "Come convertire il volume",
      paragraphs: [
        "Inserisci un valore in uno dei campi e seleziona le unità di partenza e di destinazione. L'altro valore si aggiorna automaticamente. Usa il pulsante di scambio per invertire la direzione della conversione."
      ]
    },
    {
      heading: "Unità di volume supportate",
      bullets: [
        "Sistema metrico: millilitri, litri e metri cubi.",
        "Sistema statunitense: cucchiaini, cucchiai, once liquide, tazze, pinte, quarti e galloni.",
        "Sistema imperiale: once liquide, pinte e galloni."
      ]
    },
    {
      heading: "Salvare e riutilizzare le conversioni",
      paragraphs: [
        "Salva le conversioni più utilizzate con un nome e un colore personalizzati. Puoi caricare, rinominare, cambiare colore o eliminare le conversioni salvate e consultare i calcoli recenti."
      ]
    },
    {
      heading: "Copiare e gestire la cronologia",
      paragraphs: [
        "Copia il valore convertito o l'espressione completa. Le conversioni salvate e la cronologia recente vengono memorizzate localmente nel browser tramite IndexedDB, non in un account remoto. La cronologia conserva fino a 50 conversioni."
      ]
    }
  ]
};

export default content;