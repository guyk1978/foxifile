import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Crea codici QR per link, testo, Wi-Fi e contatti",
  intro: "Crea codici QR personalizzati direttamente nel browser. Scegli quali informazioni includere, personalizza l’aspetto, controlla l’anteprima e scarica il risultato come immagine PNG o file SVG.",
  sections: [
    {
      heading: "Che cos’è un generatore di codici QR?",
      paragraphs: [
        "Un codice QR è un’immagine scansionabile che può contenere informazioni come l’indirizzo di un sito web, un messaggio di testo, i dati di connessione Wi-Fi o le informazioni di un contatto.",
        "Questo strumento trasforma le informazioni inserite in un codice QR leggibile con uno smartphone o un lettore compatibile."
      ]
    },
    {
      heading: "Per cosa puoi creare un codice QR?",
      paragraphs: [
        "Scegli uno dei quattro tipi di contenuto in base a ciò che desideri condividere:"
      ],
      bullets: [
        "URL di un sito web: crea un codice che apre un sito HTTP o HTTPS.",
        "Testo: condividi un messaggio o altre informazioni scritte.",
        "Wi-Fi: codifica il nome della rete e, quando necessario, la password e il tipo di sicurezza.",
        "Contatto: crea una scheda vCard con un nome e dati facoltativi come telefono, e-mail, organizzazione, sito web e indirizzo."
      ]
    },
    {
      heading: "Come creare un codice QR",
      paragraphs: [
        "Seleziona il tipo di informazioni da codificare, inserisci i dati richiesti e controlla l’anteprima."
      ],
      bullets: [
        "Scegli URL, Testo, Wi-Fi o Contatto.",
        "Inserisci le informazioni nei campi corrispondenti.",
        "Personalizza i colori e le impostazioni del codice, se necessario.",
        "Controlla il codice generato nell’anteprima.",
        "Scaricalo come PNG o SVG oppure copia l’immagine PNG se il browser supporta la scrittura di immagini negli appunti."
      ]
    },
    {
      heading: "Personalizzazione e download del codice QR",
      paragraphs: [
        "Scegli il colore del codice e quello dello sfondo. Lo strumento mostra anche un avviso quando il contrasto tra i colori potrebbe essere troppo basso.",
        "Seleziona una dimensione di 256, 512, 1024 o 2048 pixel, un livello di correzione degli errori L, M, Q o H e regola il margine intorno al codice da 0 a 8.",
        "Scarica il risultato come immagine PNG o file SVG. Puoi anche copiare l’immagine PNG quando il browser supporta le funzionalità degli appunti necessarie."
      ]
    },
    {
      heading: "La tua privacy è importante",
      paragraphs: [
        "Il contenuto del codice QR viene generato direttamente nel browser. L’immagine viene creata localmente e non è necessario caricare le informazioni inserite su un servizio QR esterno.",
        "Ricorda che un codice QR Wi-Fi può contenere la password della tua rete. Condividilo solo con persone di cui ti fidi."
      ]
    }
  ],
  articleLink: {
    label: "Scopri come risolvere i problemi dei codici QR Wi-Fi",
    href: "/articles/wifi-qr-code-not-working/"
  }
};

export default content;