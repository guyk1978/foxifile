import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertire MOV in MP4 online",
  intro: "Converti video MOV QuickTime in MP4 direttamente nel browser. Elabora i video singolarmente o in batch, senza ricodifica quando i flussi originali sono compatibili.",
  sections: [
    {
      heading: "Convertire video MOV in MP4",
      paragraphs: [
        "Il convertitore utilizza FFmpeg WebAssembly per copiare i flussi video e audio originali in un contenitore MP4. Poiché i flussi vengono copiati e non ricodificati, la conversione può essere più veloce e non ne riduce intenzionalmente la qualità.",
        "Non tutti i codec supportati da MOV sono compatibili con MP4. I file con flussi incompatibili potrebbero non essere convertiti."
      ]
    },
    {
      heading: "Come convertire MOV in MP4",
      bullets: [
        "Carica uno o più file MOV.",
        "Seleziona un video per visualizzarne l'anteprima, se necessario.",
        "Converti un singolo video oppure avvia la conversione in batch.",
        "Scarica ogni file MP4 o un archivio ZIP al termine della conversione multipla."
      ]
    },
    {
      heading: "Limiti e compatibilità",
      paragraphs: [
        "Ogni file può avere una dimensione massima di 250 MB. La conversione richiede un browser compatibile con Web Workers e WebAssembly. Il risultato dipende dalla compatibilità dei codec video e audio originali con il contenitore MP4."
      ]
    },
    {
      heading: "Conversione in batch",
      paragraphs: [
        "I video vengono elaborati in sequenza. Quando vengono convertiti più file insieme, quelli completati correttamente vengono raccolti in un archivio ZIP. Gli errori vengono segnalati singolarmente."
      ]
    },
    {
      heading: "Privacy",
      paragraphs: [
        "I tuoi file vengono elaborati localmente nel browser e non vengono caricati. FFmpeg viene eseguito nel browser tramite WebAssembly."
      ]
    }
  ]
};

export default content;
