import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Rendi ricercabile un PDF scansionato con OCR",
  intro: "Riconosce il testo nelle pagine scansionate di un PDF e crea una copia in cui è possibile cercare e selezionare il testo. Le immagini originali delle pagine vengono mantenute e viene aggiunto un livello di testo invisibile.",
  sections: [
    {
      heading: "Cosa fa questo strumento",
      paragraphs: [
        "Utilizza il riconoscimento ottico dei caratteri (OCR) per identificare il testo nelle pagine PDF scansionate.",
        "Mantiene l'immagine di ogni pagina come sfondo visivo e aggiunge un livello di testo invisibile che consente di cercare e selezionare il testo riconosciuto.",
        "Crea un download separato di un PDF ricercabile con il marchio FoxiFile."
      ]
    },
    {
      heading: "Come rendere ricercabile un PDF",
      paragraphs: [
        "Aggiungi uno o più file PDF. Ogni file viene elaborato separatamente, uno alla volta.",
        "Scegli le lingue di riconoscimento: inglese, ebraico oppure inglese ed ebraico.",
        "Avvia l'OCR per un file. Al termine dell'elaborazione, scarica la relativa copia ricercabile."
      ]
    },
    {
      heading: "A chi è rivolto",
      paragraphs: [
        "Utile per documenti scansionati e PDF basati su immagini che non contengono un livello di testo ricercabile.",
        "La qualità del riconoscimento dipende dalla nitidezza della scansione, dall'orientamento delle pagine e dalle lingue selezionate. I risultati OCR possono contenere errori e vanno controllati quando la precisione è importante."
      ]
    },
    {
      heading: "Formato supportato",
      paragraphs: [
        "Input: file PDF (.pdf).",
        "Output: un PDF ricercabile che conserva le immagini delle pagine e aggiunge un livello di testo invisibile. Al documento scaricato viene aggiunto il marchio FoxiFile."
      ]
    },
    {
      heading: "Privacy",
      paragraphs: [
        "I file vengono elaborati localmente nel browser e non vengono caricati su un server.",
        "I file originali non vengono sostituiti. Lo strumento crea un download separato."
      ]
    }
  ]
};

export default content;