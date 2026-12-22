import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertitore di velocità",
  intro: "Converti le misure di velocità tra unità metriche, imperiali, nautiche e specialistiche. Inserisci un valore per visualizzare subito la velocità equivalente.",
  sections: [
    {
      heading: "Che cos'è un convertitore di velocità?",
      paragraphs: [
        "Un convertitore di velocità trasforma una misura da un'unità a un'altra mantenendo invariata la velocità fisica rappresentata.",
        "Questo strumento supporta chilometri orari, metri al secondo, miglia orarie, piedi al secondo, nodi e Mach."
      ]
    },
    {
      heading: "Come convertire la velocità",
      bullets: [
        "Inserisci un valore di velocità non negativo in uno dei campi.",
        "Seleziona l'unità di partenza e quella di destinazione.",
        "Il valore equivalente viene calcolato automaticamente.",
        "Usa il comando di scambio per invertire la direzione della conversione.",
        "Copia il risultato o l'espressione completa della conversione."
      ]
    },
    {
      heading: "Salvare e ritrovare le conversioni",
      paragraphs: [
        "Salva le conversioni più utilizzate con un nome e un colore personalizzati. Puoi caricarle, rinominarle, cambiarne il colore o eliminarle.",
        "La cronologia delle conversioni recenti è disponibile per una consultazione rapida."
      ]
    },
    {
      heading: "A chi è rivolto questo strumento?",
      paragraphs: [
        "È utile per studenti, automobilisti, viaggiatori, sportivi, marinai e per chiunque confronti diverse unità di velocità."
      ]
    },
    {
      heading: "Privacy e archiviazione",
      paragraphs: [
        "Le conversioni vengono calcolate nel browser. Le conversioni salvate e la cronologia sono conservate localmente nel browser tramite IndexedDB e non vengono caricate su un server."
      ]
    }
  ]
};

export default content;