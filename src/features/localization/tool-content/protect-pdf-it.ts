import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Proteggere PDF con password",
  intro: "Proteggi i tuoi file PDF con una password e la crittografia AES-256. Imposta e conferma una password, controllane la robustezza e scarica un nuovo PDF crittografato.",
  sections: [
    {
      heading: "Cosa fa lo strumento Proteggi PDF?",
      paragraphs: [
        "Proteggi PDF aggiunge ai documenti PDF una protezione tramite password e crittografia. Per aprire il file protetto sarà necessaria la password scelta.",
        "Lo strumento utilizza la crittografia AES-256 e verifica il file crittografato prima di renderlo disponibile per il download."
      ]
    },
    {
      heading: "A chi è rivolto questo strumento?",
      paragraphs: [
        "È utile quando vuoi condividere o conservare documenti PDF con un ulteriore livello di protezione tramite password."
      ],
      bullets: [
        "A chi condivide documenti e vuole consentire l'apertura solo a chi conosce la password.",
        "Ai professionisti che proteggono report, documenti aziendali e altri file PDF.",
        "A chiunque desideri proteggere un PDF prima di inviarlo o salvarlo."
      ]
    },
    {
      heading: "Come proteggere un PDF",
      paragraphs: [
        "Carica uno o più file PDF, scegli una password per ciascun file e scarica le copie protette."
      ],
      bullets: [
        "Carica o trascina i tuoi file PDF nell'area di caricamento. Puoi aggiungere più file.",
        "Seleziona un file dall'elenco per aprire le relative impostazioni di protezione.",
        "Inserisci una password di almeno 6 caratteri e ripetila per confermarla.",
        "Controlla l'indicatore di robustezza e scegli una password forte e unica.",
        "Seleziona Protect PDF e attendi il completamento della crittografia e della verifica.",
        "Seleziona Download protected PDF per salvare il nuovo file. Ripeti la procedura per ogni file."
      ]
    },
    {
      heading: "Password e opzioni di crittografia",
      paragraphs: [
        "Ogni PDF ha impostazioni di password indipendenti. Puoi mostrare o nascondere i campi e visualizzare un indicatore di robustezza mentre digiti.",
        "La password deve contenere almeno 6 caratteri e i due campi devono corrispondere. Lo strumento utilizza la crittografia AES-256 (AESv3) e verifica il risultato prima di confermare il completamento.",
        "I PDF già crittografati o protetti da password non sono supportati. Carica un PDF non protetto."
      ]
    },
    {
      heading: "La tua privacy è importante",
      paragraphs: [
        "I tuoi file PDF vengono elaborati localmente nel browser e non vengono caricati sul server FoxiFile per la protezione.",
        "I file originali rimangono invariati. Viene creato un PDF crittografato separato da scaricare. Conserva la password in un luogo sicuro: ti servirà per aprire il file protetto."
      ]
    }
  ]
};

export default content;