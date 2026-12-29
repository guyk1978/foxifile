import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Confronta cartelle",
  intro: "Confronta due cartelle per individuare file aggiunti, mancanti, modificati o identici. FoxiFile confronta i contenuti con SHA-256 direttamente nel browser e consente di scaricare un report CSV.",
  sections: [
    {
      heading: "Cosa fa Confronta cartelle?",
      paragraphs: [
        "Lo strumento confronta i percorsi relativi e i contenuti dei file in due cartelle selezionate, inclusi quelli nelle sottocartelle. Utilizza hash SHA-256 per determinare se i file con lo stesso percorso hanno contenuti identici."
      ]
    },
    {
      heading: "Come interpretare i risultati",
      bullets: [
        "Aggiunto: il file è presente solo nella seconda cartella.",
        "Mancante: il file è presente solo nella prima cartella.",
        "Modificato: il file è presente in entrambe le cartelle, ma il contenuto è diverso.",
        "Identico: il file è presente in entrambe le cartelle e il contenuto corrisponde."
      ]
    },
    {
      heading: "Come confrontare due cartelle",
      bullets: [
        "Seleziona la prima cartella.",
        "Seleziona la seconda cartella.",
        "Avvia il confronto e attendi il completamento del calcolo degli hash.",
        "Filtra i risultati per stato per esaminare differenze specifiche.",
        "Scarica il report del confronto in formato CSV."
      ]
    },
    {
      heading: "Elaborazione privata nel browser",
      paragraphs: [
        "I contenuti delle cartelle vengono letti e confrontati localmente nel browser. I file non vengono caricati su FoxiFile. Gli hash SHA-256 vengono calcolati nel browser per confrontare i contenuti."
      ]
    }
  ]
};

export default content;
