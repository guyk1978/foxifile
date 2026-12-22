import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertitore di angoli",
  intro: "Converti gli angoli tra gradi, radianti, gradi centesimali, primi d’arco, secondi d’arco e giri. Modifica uno dei due valori per una conversione immediata e salva le conversioni nel browser.",
  sections: [
    {
      heading: "Comprendere le unità angolari",
      paragraphs: [
        "Un angolo descrive la rotazione tra due direzioni. Gradi e radianti sono ampiamente utilizzati in matematica, scienza e ingegneria. I gradi centesimali dividono un giro completo in 400 parti.",
        "Primi e secondi d’arco sono suddivisioni più piccole del grado. Un grado contiene 60 primi d’arco o 3.600 secondi d’arco. Un giro rappresenta una rotazione completa."
      ]
    },
    {
      heading: "Come convertire gli angoli",
      paragraphs: [
        "Inserisci un valore in uno dei campi e seleziona le unità di origine e destinazione. L’altro valore si aggiorna automaticamente. Puoi scambiare le unità per invertire la conversione.",
        "Il convertitore supporta sei unità: grado, radiante, grado centesimale, primo d’arco, secondo d’arco e giro. Sono supportati anche gli angoli negativi."
      ],
      bullets: [
        "360 gradi = 2π radianti",
        "360 gradi = 400 gradi centesimali",
        "360 gradi = 1 giro",
        "1 grado = 60 primi d’arco",
        "1 grado = 3.600 secondi d’arco"
      ]
    },
    {
      heading: "Funzioni utili",
      bullets: [
        "Modificare uno dei due valori per una conversione immediata in entrambe le direzioni.",
        "Cercare le unità e filtrare per categoria.",
        "Scambiare le unità selezionate.",
        "Copiare il valore convertito o l’espressione di conversione.",
        "Salvare le conversioni con un nome e un colore personalizzati.",
        "Rinominare, cambiare colore o eliminare le conversioni salvate.",
        "Consultare la cronologia recente."
      ]
    },
    {
      heading: "A chi è destinato questo convertitore?",
      paragraphs: [
        "È utile per studenti, insegnanti, ingegneri, progettisti, scienziati e chiunque lavori con geometria, navigazione, rotazioni o misure angolari."
      ]
    },
    {
      heading: "Privacy",
      paragraphs: [
        "Le conversioni, gli elementi salvati e la cronologia vengono elaborati localmente nel browser. I valori non vengono caricati su un server."
      ]
    }
  ]
};

export default content;