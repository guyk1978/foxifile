import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertitore di temperatura",
  intro: "Converti istantaneamente le temperature tra Celsius, Fahrenheit e Kelvin. Inserisci un valore, seleziona le unità e visualizza il risultato aggiornato automaticamente.",
  sections: [
    {
      heading: "Cosa fa questo strumento",
      paragraphs: [
        "Il convertitore supporta le conversioni tra Celsius (°C), Fahrenheit (°F) e Kelvin (K). Il risultato viene ricalcolato quando modifichi il valore o le unità."
      ],
      bullets: [
        "Conversioni in entrambe le direzioni tra le tre scale.",
        "Scambio delle unità di partenza e di destinazione.",
        "Copia del risultato o dell'espressione completa della conversione."
      ]
    },
    {
      heading: "Come usare il convertitore",
      paragraphs: [
        "Inserisci una temperatura, seleziona l'unità corrente e scegli quella di destinazione. Il risultato viene calcolato automaticamente. Usa il comando di scambio per invertire la conversione."
      ]
    },
    {
      heading: "Conversioni salvate e cronologia",
      paragraphs: [
        "Salva le conversioni più frequenti con un nome e un colore personalizzati. Puoi caricarle, rinominarle, cambiarne il colore o eliminarle. Puoi anche consultare le conversioni recenti."
      ]
    },
    {
      heading: "Precisione e valori validi",
      paragraphs: [
        "Le temperature inferiori allo zero assoluto non sono valide. Il convertitore controlla il limite minimo di ogni scala ed evita cifre decimali superflue."
      ]
    },
    {
      heading: "Privacy e archiviazione",
      paragraphs: [
        "Le conversioni salvate e la cronologia vengono conservate localmente nel browser tramite IndexedDB. Non vengono caricate su un server FoxiFile."
      ]
    }
  ]
};

export default content;