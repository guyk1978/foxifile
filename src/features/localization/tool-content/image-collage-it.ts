import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Creare collage di foto online",
  intro: "Unisci più foto in un unico collage. Scegli una griglia o un layout libero, organizza le immagini, personalizza forme e bordi ed esporta il risultato come immagine.",
  sections: [
    {
      heading: "Organizza le tue foto",
      paragraphs: [
        "Aggiungi fino a 32 immagini e disponile in una griglia o liberamente. Cambia l’ordine, scegli un modello uniforme, largo o alto e regola spaziatura e sfondo."
      ]
    },
    {
      heading: "Personalizza ogni immagine",
      paragraphs: [
        "Ritaglia e posiziona le immagini, ruotale e scegli forme come cerchi, stelle, cuori ed esagoni. Aggiungi bordi e regolane lo spessore e il colore."
      ]
    },
    {
      heading: "Come creare un collage",
      bullets: [
        "Carica le foto da combinare.",
        "Scegli un modello a griglia oppure passa al layout libero.",
        "Disponi le immagini e personalizzane l’aspetto.",
        "Imposta le dimensioni del collage e il colore dello sfondo.",
        "Controlla l’anteprima ed esporta in PNG, JPEG o WebP."
      ]
    },
    {
      heading: "Impostazioni di esportazione e limiti",
      paragraphs: [
        "Puoi utilizzare fino a 32 immagini, con un limite di 40 MB per immagine. Il risultato è limitato a 100 megapixel e a una dimensione massima di 32.767 pixel. Per i file JPEG e WebP puoi regolare la qualità."
      ]
    },
    {
      heading: "Privacy",
      paragraphs: [
        "I file vengono elaborati localmente nel browser e non vengono caricati su un server. Le foto rimangono sul tuo dispositivo durante la creazione e l’esportazione del collage."
      ]
    }
  ]
};

export default content;