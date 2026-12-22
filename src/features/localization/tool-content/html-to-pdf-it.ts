import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertitore da HTML a PDF",
  intro: "Converti file HTML e archivi ZIP contenenti pagine web in documenti PDF direttamente nel browser. Visualizza l’anteprima della pagina, quindi stampala o scarica un PDF.",
  sections: [
    {
      heading: "Cosa fa questo strumento",
      paragraphs: [
        "Lo strumento converte un documento HTML o un progetto HTML supportato contenuto in un archivio ZIP in un PDF. Gli archivi ZIP possono includere immagini, fogli di stile e caratteri locali utilizzati dalla pagina."
      ]
    },
    {
      heading: "Come convertire HTML in PDF",
      bullets: [
        "Aggiungi un file HTML o un archivio ZIP contenente la pagina e le sue risorse locali.",
        "Seleziona il documento e controlla l’anteprima.",
        "Scegli Stampa per aprire la finestra di stampa del browser oppure Scarica PDF per creare un PDF A4 verticale.",
        "Salva il PDF sul tuo dispositivo."
      ]
    },
    {
      heading: "Privacy e sicurezza",
      paragraphs: [
        "I file vengono elaborati localmente nel browser e non vengono caricati. Per sicurezza, gli script, i frame incorporati, i moduli e i collegamenti attivi vengono rimossi dal documento preparato. Le risorse esterne non vengono recuperate."
      ]
    },
    {
      heading: "Note importanti",
      paragraphs: [
        "L’impaginazione del PDF può differire dalla pagina originale in base agli stili, ai caratteri e al rendering del browser. Il download diretto utilizza pagine A4 verticali e potrebbe non riprodurre esattamente ogni layout web."
      ]
    }
  ]
};

export default content;