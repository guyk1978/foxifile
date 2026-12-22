import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertitore di superficie",
  intro: "Converti misure di superficie tra unità metriche, imperiali, statunitensi e unità per la misurazione dei terreni.",
  sections: [
    {
      heading: "Cosa fa il convertitore",
      paragraphs: [
        "Converti tra millimetri quadrati, centimetri quadrati, metri quadrati, chilometri quadrati, pollici quadrati, piedi quadrati, iarde quadrate, miglia quadrate, ettari e acri.",
        "Il risultato si aggiorna quando modifichi il valore o le unità."
      ]
    },
    {
      heading: "Come convertire una superficie",
      bullets: [
        "Inserisci il valore da convertire.",
        "Seleziona l'unità di partenza e quella di destinazione.",
        "Visualizza il valore convertito nel campo del risultato.",
        "Usa il comando di scambio per invertire la conversione."
      ]
    },
    {
      heading: "Unità metriche, imperiali e per i terreni",
      paragraphs: [
        "Sono incluse le comuni unità metriche e imperiali, oltre a ettari e acri per la misurazione dei terreni.",
        "Le conversioni si basano su fattori espressi in metri quadrati. I valori negativi non sono accettati."
      ]
    },
    {
      heading: "Salvare e riutilizzare le conversioni",
      paragraphs: [
        "Salva una conversione con un nome e un colore personalizzati per poterla riutilizzare.",
        "Anche le conversioni recenti vengono conservate nel browser e mostrate nella cronologia."
      ]
    },
    {
      heading: "Privacy e archiviazione locale",
      paragraphs: [
        "Le conversioni salvate e la cronologia vengono archiviate localmente nel browser tramite IndexedDB. Non vengono caricate sui server FoxiFile."
      ]
    }
  ]
};

export default content;