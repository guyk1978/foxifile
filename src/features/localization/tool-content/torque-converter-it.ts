import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertitore di coppia",
  intro: "Converti i valori di coppia tra unità metriche, imperiali e gravitazionali. La conversione si aggiorna in entrambe le direzioni e le conversioni salvate e la cronologia recente rimangono nel browser.",
  sections: [
    {
      heading: "Che cos'è la coppia?",
      paragraphs: [
        "La coppia descrive l'effetto rotatorio di una forza attorno a un asse o a un fulcro. Dipende dalla forza applicata e dalla distanza perpendicolare tra il fulcro e la linea d'azione della forza."
      ]
    },
    {
      heading: "Come convertire le unità di coppia",
      paragraphs: [
        "Inserisci un valore in uno dei campi e seleziona le unità di origine e destinazione. L'altro campo si aggiorna automaticamente. Puoi anche scambiare le unità per invertire la conversione.",
        "Il calcolo utilizza il fattore di ciascuna unità rispetto al newton metro, garantendo risultati coerenti tra tutte le unità supportate."
      ],
      bullets: [
        "Newton metro (Nm)",
        "Kilonewton metro (kNm)",
        "Libbra-piede (lb-ft)",
        "Libbra-pollice (lb-in)",
        "Chilogrammo-forza metro (kgf·m)"
      ]
    },
    {
      heading: "Funzioni utili",
      bullets: [
        "Modifica uno dei due valori per una conversione immediata in entrambe le direzioni.",
        "Cerca le unità e filtrale per categoria.",
        "Copia il valore convertito o l'espressione di conversione.",
        "Salva le conversioni con un nome e un colore personalizzati.",
        "Rinomina, cambia colore o elimina le conversioni salvate.",
        "Consulta le conversioni recenti."
      ]
    },
    {
      heading: "A chi è destinato questo convertitore?",
      paragraphs: [
        "È utile a ingegneri, meccanici, studenti e tecnici che lavorano con sistemi rotanti, elementi di fissaggio, motori, utensili o specifiche meccaniche."
      ]
    },
    {
      heading: "Privacy",
      paragraphs: [
        "Le conversioni e gli elementi salvati vengono gestiti nel browser. I tuoi valori non vengono caricati su un server."
      ]
    }
  ]
};

export default content;