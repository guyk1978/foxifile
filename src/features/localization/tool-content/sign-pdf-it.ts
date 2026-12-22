import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Firma PDF online",
  intro: "Aggiungi la tua firma a mano alle pagine PDF. Disegna una firma, scegli il colore, posizionala nel documento, regola dimensioni e rotazione e scarica un nuovo PDF.",
  sections: [
    {
      heading: "A cosa serve lo strumento Firma PDF?",
      paragraphs: [
        "Questo strumento ti permette di disegnare una firma a mano direttamente nel browser e inserirla nelle pagine di un PDF. Puoi spostare, ridimensionare e ruotare ogni firma inserita prima di creare il nuovo documento.",
        "La firma viene incorporata nel documento come immagine. Lo strumento non crea una firma digitale basata su certificato, non verifica la tua identità e non fornisce autenticazione crittografica del documento."
      ]
    },
    {
      heading: "A chi è rivolto questo strumento?",
      paragraphs: [
        "È utile quando vuoi aggiungere una firma manoscritta visibile a un PDF senza stampare il documento e firmarlo a mano."
      ],
      bullets: [
        "Persone che firmano moduli e documenti che accettano una firma manoscritta inserita.",
        "Professionisti che desiderano aggiungere una firma visibile a relazioni, lettere o documenti aziendali.",
        "Chiunque voglia posizionare firme su pagine specifiche di un PDF."
      ]
    },
    {
      heading: "Come firmare un PDF",
      paragraphs: [
        "Carica un PDF, disegna la tua firma e posizionala sulla pagina. Controlla la posizione e l’aspetto, quindi scarica una nuova copia firmata."
      ],
      bullets: [
        "Carica un file PDF per aprire il documento e visualizzare l’anteprima delle pagine.",
        "Disegna la firma nell’area di disegno. Puoi ingrandire quest’area, scegliere un colore oppure cancellare il disegno e ricominciare.",
        "Seleziona Aggiungi firma alla pagina per inserirla nella pagina attualmente visualizzata.",
        "Trascina una firma inserita per cambiarne la posizione. Usa il controllo delle dimensioni per regolarne la larghezza e quello della rotazione per ruotarla.",
        "Passa da una pagina all’altra per aggiungere firme anche altrove. Puoi inserire più firme nella stessa pagina.",
        "Seleziona Scarica PDF firmato per creare e scaricare un nuovo file il cui nome termina con -signed.pdf."
      ]
    },
    {
      heading: "Opzioni di firma e file supportati",
      paragraphs: [
        "Lo strumento accetta un file PDF alla volta. Le firme vengono disegnate a mano su un'area di disegno; puoi sceglierne il colore, ingrandire l'area e cancellare il disegno.",
        "Ogni firma inserita può essere spostata, ridimensionata dal 15% al 65% della larghezza dell'anteprima della pagina e ruotata da -180 a 180 gradi. Puoi rimuovere la firma selezionata e aggiungere più firme su pagine diverse.",
        "La firma viene incorporata nel PDF come immagine PNG. Non sono supportate firme digitali basate su certificati, verifiche dell'identità o firme crittografiche."
      ]
    },
    {
      heading: "La tua privacy prima di tutto",
      paragraphs: [
        "Il PDF viene letto ed elaborato localmente nel browser. Il documento non viene caricato sul server FoxiFile per essere firmato.",
        "Il file originale rimane invariato. Viene creato un PDF firmato separato che puoi scaricare e salvare sul tuo dispositivo."
      ]
    }
  ]
};

export default content;