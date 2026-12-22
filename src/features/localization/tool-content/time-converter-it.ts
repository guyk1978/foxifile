import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertitore di tempo",
  intro: "Converti durate tra unità di uso quotidiano, unità di calendario e unità di tempo molto piccole o grandi. Inserisci un valore, scegli le unità e ottieni il risultato equivalente.",
  sections: [
    {
      heading: "Unità disponibili",
      paragraphs: ["Converti tra secondi, minuti, ore, giorni, settimane, mesi medi, anni medi, millisecondi, microsecondi e decenni medi."]
    },
    {
      heading: "Come usare il convertitore",
      bullets: ["Inserisci un valore non negativo.", "Scegli l'unità di partenza e quella di destinazione.", "Scambia le unità per invertire la direzione della conversione.", "Salva le conversioni utili e ricaricale in seguito."]
    },
    {
      heading: "Cosa sono le unità di calendario medie",
      paragraphs: ["Mesi, anni e decenni utilizzano durate gregoriane medie. Sono adatti alle conversioni generali di durata, ma non rappresentano la lunghezza esatta di un determinato mese né il tempo tra due date specifiche."]
    },
    {
      heading: "Conversioni salvate e cronologia",
      paragraphs: ["Salva le conversioni con un nome, rinominale, cambia il colore o eliminale. Il convertitore conserva anche una cronologia di massimo 50 conversioni recenti, che puoi caricare nuovamente."]
    },
    {
      heading: "I tuoi dati restano nel browser",
      paragraphs: ["Le conversioni salvate e la cronologia vengono memorizzate localmente nel browser tramite IndexedDB. Non vengono caricate su FoxiFile."]
    }
  ]
};

export default content;