import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Aggiungere una filigrana alle immagini",
  intro: "Proteggi le tue immagini o rafforza il tuo marchio aggiungendo una filigrana di testo o un'immagine. Personalizza aspetto, posizione e disposizione, quindi visualizza un'anteprima prima di esportare.",
  sections: [
    {
      heading: "Cosa puoi fare con questo strumento",
      bullets: [
        "Aggiungere una filigrana di testo oppure utilizzare un'immagine, ad esempio un logo.",
        "Personalizzare colore, carattere, dimensione, opacità e rotazione.",
        "Posizionare una singola filigrana oppure ripeterla sull'immagine con una disposizione a griglia.",
        "Scegliere una posizione predefinita o trascinare la filigrana direttamente nell'anteprima.",
        "Esportare le immagini con filigrana in formato PNG o JPG."
      ]
    },
    {
      heading: "Come aggiungere una filigrana",
      paragraphs: [
        "Carica una o più immagini. Scegli se utilizzare testo o un'immagine come filigrana, quindi regola l'aspetto e la posizione.",
        "Controlla il risultato nell'anteprima in tempo reale. Nella modalità singola puoi trascinare liberamente la filigrana. Quando il risultato è pronto, scegli il formato di output ed esporta le immagini."
      ]
    },
    {
      heading: "Elaborazione in batch",
      paragraphs: [
        "Puoi aggiungere più immagini e applicare a tutte le stesse impostazioni della filigrana. Esportale insieme in un archivio ZIP oppure scarica ogni immagine separatamente."
      ]
    },
    {
      heading: "Privacy ed elaborazione locale",
      paragraphs: [
        "Le immagini vengono elaborate localmente nel browser e non vengono caricate su un server. Puoi aggiungere una filigrana ed esportare i risultati senza inviare i file a un servizio di archiviazione online."
      ]
    }
  ]
};

export default content;
