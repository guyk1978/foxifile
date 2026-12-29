import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Divisore CSV",
  intro: "Dividi un file CSV di grandi dimensioni in file più piccoli impostando il numero massimo di righe di dati per ogni parte. Ogni parte mantiene la riga di intestazione originale e l’elaborazione avviene nel browser.",
  sections: [
    {
      heading: "A cosa serve il divisore CSV?",
      paragraphs: [
        "Lo strumento divide un file CSV in più file più piccoli. Scegli il numero massimo di righe di dati per file per creare parti numerate."
      ]
    },
    {
      heading: "Intestazioni e formato CSV",
      bullets: [
        "La riga di intestazione originale viene inserita all’inizio di ogni parte.",
        "L’intestazione non viene conteggiata nel limite delle righe di dati.",
        "Virgole, virgolette, virgolette escape e interruzioni di riga nei campi tra virgolette vengono mantenute."
      ]
    },
    {
      heading: "Come dividere un file CSV",
      bullets: [
        "Seleziona un file CSV dal tuo dispositivo.",
        "Inserisci il numero massimo di righe di dati per file.",
        "Seleziona Dividi CSV per creare le parti.",
        "Scarica ogni parte singolarmente oppure tutte insieme in un archivio ZIP."
      ]
    },
    {
      heading: "Elaborazione privata nel browser",
      paragraphs: [
        "Il file CSV viene letto ed elaborato localmente nel browser. Non viene caricato su FoxiFile e il file originale non viene modificato."
      ]
    }
  ]
};

export default content;