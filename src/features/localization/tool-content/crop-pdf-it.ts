import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Ritagliare pagine PDF online",
  intro: "Ritaglia le pagine PDF regolando i margini o selezionando un'area personalizzata. Applica lo stesso ritaglio a tutte le pagine oppure scegli un intervallo specifico, quindi scarica un nuovo PDF.",
  sections: [
    {
      heading: "Cosa fa lo strumento per ritagliare PDF?",
      paragraphs: [
        "Questo strumento consente di modificare l'area visibile delle pagine PDF. Puoi ridurre i margini superflui o definire un'area rettangolare personalizzata per controllare quale parte di ogni pagina viene visualizzata.",
        "Il ritaglio modifica i limiti di visualizzazione della pagina. Non garantisce che il contenuto al di fuori dell'area visibile venga eliminato definitivamente dal file PDF."
      ]
    },
    {
      heading: "A chi è destinato questo strumento?",
      paragraphs: [
        "È utile quando le pagine PDF hanno margini troppo ampi, quando vuoi inquadrare il contenuto in modo più preciso o quando desideri un layout visivo più uniforme."
      ],
      bullets: [
        "Studenti che preparano appunti, dispense e materiali di studio.",
        "Professionisti che perfezionano il layout di relazioni e documenti.",
        "Chiunque voglia ridurre i margini visibili o concentrarsi su un'area specifica delle pagine PDF."
      ]
    },
    {
      heading: "Come ritagliare un PDF",
      paragraphs: [
        "Carica un PDF per aprire il documento e visualizzare un'anteprima della prima pagina. Scegli un metodo di ritaglio, seleziona le pagine da modificare e scarica il PDF ritagliato."
      ],
      bullets: [
        "Scegli Ritaglia margini per inserire valori separati per i margini superiore, inferiore, sinistro e destro, in millimetri.",
        "Scegli Ritaglio libero per disegnare un'area rettangolare sulla pagina. Trascina all'interno dell'area per spostarla oppure usa la maniglia nell'angolo per ridimensionarla. Puoi azzerare la selezione e disegnarne una nuova.",
        "Applica il ritaglio a tutte le pagine oppure disattiva Tutte le pagine e inserisci un intervallo, ad esempio: 1-3, 5, 8-10.",
        "Usa l'anteprima della prima pagina come riferimento visivo mentre regoli le impostazioni. L'anteprima non mostra un risultato separato per ogni pagina selezionata.",
        "Seleziona Scarica PDF ritagliato per creare e salvare il nuovo file. Il nome del file scaricato termina con -cropped.pdf."
      ]
    },
    {
      heading: "Opzioni di ritaglio e file supportati",
      paragraphs: [
        "Lo strumento accetta un file PDF alla volta. Il ritaglio tramite margini utilizza valori in millimetri per ciascun lato. Il ritaglio libero consente di disegnare, spostare e ridimensionare una selezione rettangolare nell'anteprima.",
        "Quando vengono selezionate più pagine, gli stessi valori dei margini o la stessa area relativa di ritaglio libero vengono applicati a tutte le pagine selezionate. Non è possibile configurare un'area di ritaglio libero diversa per ogni pagina.",
        "Lo strumento aggiorna il Crop Box delle pagine PDF invece di convertirle in immagini. Il contenuto al di fuori dell'area ritagliata può rimanere nel PDF sottostante ed essere ancora accessibile in alcuni lettori o editor PDF. Non utilizzare il ritaglio visivo come metodo sicuro per eliminare informazioni riservate."
      ]
    },
    {
      heading: "La tua privacy prima di tutto",
      paragraphs: [
        "Il PDF viene letto ed elaborato localmente nel tuo browser. Il documento non viene caricato sul server FoxiFile per il ritaglio.",
        "Il file originale rimane invariato. Lo strumento crea un PDF ritagliato separato che puoi scaricare e salvare sul tuo dispositivo."
      ]
    }
  ]
};

export default content;