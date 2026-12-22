import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Ritaglia immagini online",
  intro: "Ritaglia le immagini nell’area esatta che ti serve direttamente nel browser. Regola il ritaglio, scegli le proporzioni, ruota o capovolgi l’immagine, imposta le dimensioni di output e scarica i risultati singolarmente o in un archivio ZIP.",
  sections: [
    {
      heading: "Come ritagliare le immagini",
      bullets: [
        "Carica una o più immagini, inclusi i file HEIC e HEIF.",
        "Seleziona un’immagine e trascina l’area di ritaglio per scegliere cosa mantenere.",
        "Scegli proporzioni predefinite, libere o personalizzate.",
        "Ruota, capovolgi o ingrandisci l’immagine, quindi regola larghezza e altezza di output.",
        "Ritaglia una singola immagine o l’intero gruppo e scarica i risultati separatamente o in un file ZIP."
      ]
    },
    {
      heading: "Opzioni di ritaglio ed esportazione",
      paragraphs: [
        "Scegli PNG, JPEG o WebP come formato di output. Puoi regolare la qualità di JPEG e WebP e selezionare un colore di sfondo per le esportazioni JPEG. PNG viene esportato senza un’impostazione di qualità.",
        "L’editor supporta proporzioni quadrate, verticali, orizzontali, classiche e story, oltre a proporzioni personalizzate. Puoi anche ruotare l’immagine, capovolgerla orizzontalmente o verticalmente e regolare lo zoom."
      ]
    },
    {
      heading: "Dimensioni e privacy",
      paragraphs: [
        "Imposta larghezza e altezza di output entro i limiti supportati: 32.767 pixel per lato e 100 milioni di pixel complessivi. Anche le immagini originali sono limitate a 100 milioni di pixel.",
        "Le immagini vengono elaborate localmente nel browser e non vengono caricate."
      ]
    }
  ]
};

export default content;