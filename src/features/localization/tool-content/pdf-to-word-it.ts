import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Come convertire PDF in Word",
  intro: "Converti documenti PDF in file Word modificabili. Elabora più PDF, scarica ogni file DOCX separatamente oppure raccogli i documenti convertiti in un unico archivio ZIP.",
  sections: [
    {
      heading: "Cosa fa lo strumento PDF in Word?",
      paragraphs: [
        "Lo strumento converte documenti PDF in file DOCX modificabili. Puoi aggiungere più PDF e convertirli singolarmente oppure elaborare l'intero elenco in sequenza.",
        "Il rapporto di conversione può segnalare contenuti rimossi, alterati o sostituiti durante la conversione, così puoi controllare le eventuali differenze nel documento risultante."
      ]
    },
    {
      heading: "A chi è rivolto?",
      paragraphs: [
        "È utile quando vuoi continuare a modificare il testo di un PDF in Microsoft Word o in un'altra applicazione compatibile con DOCX. Può essere utilizzato con relazioni, documenti, moduli e altri PDF che contengono testo selezionabile."
      ]
    },
    {
      heading: "Come si usa?",
      bullets: [
        "Carica uno o più file PDF.",
        "Se un PDF è protetto da password, inseriscila quando richiesto.",
        "Converti un singolo file oppure avvia la conversione di tutti i file nell'elenco.",
        "Controlla lo stato di conversione di ogni file e le eventuali modifiche al contenuto segnalate.",
        "Scarica ogni file DOCX separatamente oppure scarica tutti i documenti completati in un archivio ZIP."
      ]
    },
    {
      heading: "Quali formati e opzioni sono supportati?",
      paragraphs: [
        "Il formato di input è PDF e quello di output è DOCX. È possibile elaborare più PDF in sequenza e scaricare i documenti convertiti singolarmente o insieme in un file ZIP.",
        "Lo strumento estrae il testo selezionabile. I PDF scansionati che contengono solo immagini richiedono l'OCR prima della conversione. Questo strumento non offre OCR. Il rapporto può indicare i contenuti che non è stato possibile conservare completamente."
      ]
    },
    {
      heading: "Cosa succede ai tuoi file?",
      paragraphs: [
        "I PDF vengono elaborati localmente nel browser e non vengono caricati sul nostro server. I documenti Word e l'archivio ZIP vengono generati nel browser e sono pronti per il download sul tuo dispositivo."
      ]
    }
  ]
};

export default content;