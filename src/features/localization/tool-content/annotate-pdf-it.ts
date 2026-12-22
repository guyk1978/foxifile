import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Annota i file PDF direttamente nel browser",
  intro: "Aggiungi evidenziazioni, note di testo e disegni ai documenti PDF direttamente nel browser. Controlla le modifiche e scarica una copia annotata senza caricare il file.",
  sections: [
    {
      heading: "Cosa fa lo strumento Annotate PDF?",
      paragraphs: [
        "Annotate PDF ti permette di contrassegnare le pagine PDF con evidenziazioni, note di testo, disegni a mano libera, linee, frecce e rettangoli.",
        "Puoi passare da una pagina all’altra, scegliere colori e spessori, annullare le azioni recenti ed eliminare le annotazioni selezionate."
      ]
    },
    {
      heading: "A chi è utile questo strumento?",
      paragraphs: [
        "È utile quando devi esaminare un documento, mettere in risalto informazioni importanti o aggiungere commenti visivi prima di condividerlo.",
        "Puoi usarlo con documenti personali, materiali di studio, file di lavoro e altri PDF che richiedono un riscontro visivo."
      ],
      bullets: [
        "Studenti che evidenziano passaggi importanti nei materiali di studio.",
        "Professionisti che esaminano documenti e segnalano punti da verificare.",
        "Chiunque voglia aggiungere note o semplici disegni a un PDF."
      ]
    },
    {
      heading: "Come annotare un PDF",
      paragraphs: [
        "Carica un PDF, scegli uno strumento di annotazione e aggiungi i segni alla pagina. Passa alle altre pagine quando serve, quindi scarica il documento annotato."
      ],
      bullets: [
        "Seleziona un file PDF o trascinalo nello strumento.",
        "Scegli evidenziazione, nota di testo, disegno a mano libera, linea, freccia o rettangolo.",
        "Seleziona un colore e uno spessore, quindi aggiungi l’annotazione.",
        "Annulla le azioni recenti o elimina un’annotazione selezionata.",
        "Scarica il PDF completato quando hai finito."
      ]
    },
    {
      heading: "Strumenti di annotazione e opzioni di modifica",
      paragraphs: [
        "Puoi scegliere tra i colori predefiniti o utilizzare il selettore di colore personalizzato. Gli strumenti di disegno e le forme offrono quattro livelli di spessore.",
        "Durante l’esportazione, le annotazioni vengono incorporate nel PDF come livello immagine. Rimangono visibili nel documento, ma non sono oggetti di annotazione PDF separati e modificabili in altre applicazioni."
      ],
      bullets: [
        "Evidenzia aree e aggiungi note di testo.",
        "Disegna a mano libera o aggiungi linee, frecce e rettangoli.",
        "Scegli tra sei colori predefiniti o imposta un colore personalizzato.",
        "Usa quattro spessori, annulla le azioni recenti ed elimina i segni selezionati."
      ]
    },
    {
      heading: "La tua privacy viene prima di tutto",
      paragraphs: [
        "Il PDF viene letto ed elaborato localmente nel browser. Lo strumento utilizza il file selezionato per mostrare le pagine e creare il PDF annotato da scaricare; il documento non viene caricato sul nostro server.",
        "Le annotazioni rimangono nella sessione corrente del browser mentre lavori. Scarica il PDF finale per conservare una copia delle modifiche."
      ]
    }
  ],
  articleLink: {
    label: "Scopri di più su come annotare i file PDF",
    href: "/articles/how-to-annotate-pdf/"
  }
};

export default content;