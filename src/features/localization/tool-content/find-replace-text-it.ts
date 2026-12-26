import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Trova e sostituisci testo",
  intro: "Trova un testo specifico nei tuoi contenuti e sostituisci tutte le occorrenze corrispondenti in un solo passaggio. Il testo originale rimane invariato e la versione aggiornata viene mostrata separatamente.",
  sections: [
    {
      heading: "Come trovare e sostituire il testo",
      bullets: [
        "Incolla o digita il contenuto nel campo Testo originale.",
        "Inserisci il testo da trovare e il testo sostitutivo.",
        "Scegli se rispettare maiuscole e minuscole o cercare solo parole intere.",
        "Controlla il numero di corrispondenze e seleziona Sostituisci tutto.",
        "Copia il risultato quando è pronto."
      ]
    },
    {
      heading: "Opzioni di ricerca",
      bullets: [
        "Rispetta maiuscole e minuscole distingue le lettere maiuscole da quelle minuscole.",
        "Solo parole intere evita di trovare il testo all’interno di parole più lunghe.",
        "Lascia vuoto il campo sostitutivo per eliminare il testo trovato.",
        "Lo strumento esegue ricerche di testo normale, non ricerche con espressioni regolari."
      ]
    },
    {
      heading: "Elaborazione privata del testo",
      paragraphs: [
        "Il testo viene elaborato localmente nel browser e non viene caricato su un server.",
        "Il risultato viene sempre calcolato dal testo originale, così puoi modificare le opzioni senza alterare la fonte."
      ]
    }
  ]
};

export default content;
