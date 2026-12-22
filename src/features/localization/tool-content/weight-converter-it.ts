import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertitore di peso",
  intro: "Converti pesi e masse tra unità metriche, imperiali, statunitensi e specialistiche. Ottieni risultati immediati, salva le conversioni utili e consulta i calcoli recenti.",
  sections: [
    {
      heading: "Cosa fa questo strumento",
      paragraphs: [
        "Converti tra 16 unità di peso e massa, dai microgrammi e milligrammi fino a chilogrammi, tonnellate, libbre, once e unità specialistiche come carati, grani e once troy.",
        "Il convertitore utilizza le definizioni delle unità e i fattori di conversione integrati nello strumento."
      ]
    },
    {
      heading: "Come convertire un peso",
      bullets: [
        "Inserisci un valore numerico non negativo.",
        "Scegli le unità di partenza e di destinazione tramite i selettori con ricerca.",
        "Il risultato si aggiorna mentre digiti.",
        "Inverti le unità oppure copia il risultato e l’espressione di conversione."
      ]
    },
    {
      heading: "Categorie di unità",
      paragraphs: [
        "Esplora le categorie Metrica, Imperiale e statunitense e Specializzata. Cerca per nome o simbolo dell’unità."
      ]
    },
    {
      heading: "Salvare e ritrovare le conversioni",
      paragraphs: [
        "Salva le conversioni frequenti con un nome e un colore personalizzati. Puoi caricarle, rinominarle, cambiarne il colore o eliminarle.",
        "Anche i calcoli recenti vengono conservati nel browser, fino a un massimo di 50 conversioni."
      ]
    },
    {
      heading: "A chi è rivolto questo strumento",
      paragraphs: [
        "Utile per misurazioni quotidiane, cucina, studio, acquisti, scienza, gioielleria e altre attività che richiedono conversioni di unità di peso."
      ]
    },
    {
      heading: "Privacy e archiviazione nel browser",
      paragraphs: [
        "Le conversioni salvate e i calcoli recenti vengono archiviati in IndexedDB nel browser. Restano in questo browser e non vengono caricati durante la conversione."
      ]
    }
  ]
};

export default content;