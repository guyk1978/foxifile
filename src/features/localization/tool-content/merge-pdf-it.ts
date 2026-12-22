import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Unire file PDF",
  intro: "Combina più documenti PDF in un unico file direttamente nel browser. Aggiungi i file, disponili nell'ordine desiderato e crea un solo PDF senza caricare i documenti su un server.",
  sections: [
    {
      heading: "Cosa fa lo strumento per unire PDF?",
      paragraphs: [
        "Lo strumento combina due o più file PDF in un unico documento. Tutte le pagine di ciascun file selezionato vengono incluse nel PDF finale e mantengono il loro ordine originale all'interno del documento di origine."
      ]
    },
    {
      heading: "A chi è rivolto questo strumento?",
      paragraphs: [
        "È utile quando vuoi raccogliere documenti correlati, come rapporti, moduli, fatture, contratti o documenti scansionati, in un unico PDF più semplice da archiviare e condividere."
      ]
    },
    {
      heading: "Come si uniscono i file PDF?",
      bullets: [
        "Seleziona o trascina nell'area di caricamento almeno due file PDF.",
        "Controlla l'elenco dei file selezionati.",
        "Usa le frecce su e giù per modificare l'ordine dei file.",
        "Rimuovi i file che non desideri includere.",
        "Avvia l'unione e salva il PDF risultante."
      ]
    },
    {
      heading: "Ordine dei file e risultato",
      paragraphs: [
        "I file vengono uniti nell'ordine mostrato nell'elenco. Tutte le pagine del primo file precedono quelle del secondo, e così via. Puoi modificare l'ordine prima di avviare l'unione.",
        "Il documento risultante viene scaricato con il nome foxifile-merged.pdf."
      ]
    },
    {
      heading: "I tuoi file e la privacy",
      paragraphs: [
        "I tuoi file PDF vengono elaborati localmente nel browser e non vengono caricati su un server. L'unione avviene sul tuo dispositivo e puoi salvare direttamente il documento risultante."
      ]
    }
  ]
};

export default content;