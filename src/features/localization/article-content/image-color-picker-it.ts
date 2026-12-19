import type { ArticleContent } from "./types";

const imageColorPickerArticleIt: ArticleContent = {
  title: "Come scegliere i colori da un'immagine online",
  description: "Scopri come selezionare qualsiasi colore da un'immagine, ottenere i valori HEX, RGB e RGBA e copiare subito i codici colore con un selettore di colori online gratuito.",
  intro: "Vuoi abbinare un colore a una foto, ricreare un design o individuare una tonalità precisa? Un selettore di colori per immagini online ti permette di scegliere un punto dell'immagine e leggere i valori esatti del colore." + " " + "Seleziona un'immagine, fai clic sull'area desiderata e ottieni i valori HEX, RGB e RGBA. Puoi quindi copiare il codice colore che ti serve." + " " + "In questa guida vedrai come selezionare i colori dalle immagini, comprendere i diversi formati, copiare i codici, usare la cronologia dei colori recenti e conoscere i formati e i limiti delle immagini supportati.",
  readingTime: "8 min read",
  blocks: [
    {
      type: "section",
      heading: "Che cos'è un selettore di colori per immagini?",
      blocks: [
        { type: "paragraph", content: ["Un selettore di colori per immagini è uno strumento che legge il colore del pixel nel punto che scegli all'interno di un'immagine. Invece di cercare di indovinare una tonalità a occhio, puoi ottenere direttamente i valori corrispondenti al pixel selezionato."] },
        { type: "paragraph", content: ["Può essere utile, ad esempio, per:"] },
        { type: "list", items: [["Abbinare i colori di fotografie, illustrazioni o immagini di riferimento."], ["Ricreare una combinazione di colori per un nuovo progetto."], ["Identificare i colori di un'interfaccia o di un sito web."], ["Scegliere colori per presentazioni, grafiche e opere digitali."], ["Riprendere i colori di un logo o di un elemento visivo che si è autorizzati a utilizzare."]] },
      ],
    },
    {
      type: "section",
      heading: "Come selezionare un colore da un'immagine",
      blocks: [
        { type: "paragraph", content: [{ type: "link", label: "Apri il selettore di colori per immagini", href: "/tools/image-color-picker/" }, " direttamente nel browser. Non è necessario installare nulla né creare un account."] },
        { type: "list", items: [["Seleziona un'immagine dal tuo dispositivo oppure trascinala nell'area dedicata."], ["Sono supportati i formati PNG, JPG, JPEG e WebP."], ["Fai clic o tocca il punto dell'immagine di cui vuoi conoscere il colore."], ["Se preferisci usare la tastiera, premi Invio o la barra spaziatrice per selezionare il colore al centro dell'immagine."], ["Visualizza i valori HEX, RGB e RGBA, l'anteprima del colore e le coordinate del pixel selezionato."], ["Copia il valore nel formato che ti serve."]] },
        { type: "paragraph", content: ["Il risultato corrisponde al pixel selezionato, non a una stima del colore predominante dell'intera immagine."] },
      ],
    },
    {
      type: "section",
      heading: "Capire i formati HEX, RGB e RGBA",
      blocks: [
        { type: "paragraph", content: ["Lo stesso colore può essere rappresentato in diversi formati. HEX, RGB e RGBA sono comunemente utilizzati nella progettazione digitale e nello sviluppo web."] },
        { type: "list", items: [["**HEX:** un valore esadecimale composto normalmente da sei caratteri dopo il simbolo #. Esempio: #3498DB. Se il pixel è trasparente, il valore può includere anche le informazioni del canale alfa."], ["**RGB:** rappresenta un colore tramite tre componenti: rosso, verde e blu. Ogni valore varia da 0 a 255. Esempio: rgb(52, 152, 219)."], ["**RGBA:** aggiunge al formato RGB un canale alfa che indica la trasparenza. Esempio: rgba(52, 152, 219, 0.5). Un valore alfa pari a 1 indica opacità completa, mentre 0 indica trasparenza completa."]] },
        { type: "paragraph", content: ["Il formato più adatto dipende dal progetto. HEX è molto usato nei fogli di stile CSS, mentre RGB e RGBA possono essere pratici quando lavori con i singoli canali di colore o con la trasparenza."] },
      ],
    },
    {
      type: "section",
      heading: "Copiare e riutilizzare i codici colore",
      blocks: [
        { type: "paragraph", content: ["Dopo aver selezionato un colore, usa il relativo comando di copia per il formato desiderato. Potrai quindi incollare il valore nell'editor di codice, nel software di grafica o nello strumento di progettazione che utilizzi."] },
        { type: "paragraph", content: ["I codici colore possono aiutarti a mantenere coerenti i colori di un sito web, ricreare un elemento di un'interfaccia o riutilizzare una tonalità precisa in un progetto grafico. I valori esatti rendono più semplice ottenere un risultato uniforme."] },
      ],
    },
    {
      type: "section",
      heading: "Usare la cronologia dei colori recenti",
      blocks: [
        { type: "paragraph", content: ["Lo strumento conserva nella cronologia fino a 20 colori selezionati di recente durante la sessione. Il colore più recente viene mostrato per primo."] },
        { type: "paragraph", content: ["Seleziona un colore dalla cronologia per richiamarlo e visualizzarne nuovamente i valori. Puoi anche cancellare la cronologia quando non ti serve più."] },
      ],
    },
    {
      type: "section",
      heading: "Formati di immagine supportati e limiti",
      blocks: [
        { type: "paragraph", content: ["Il selettore di colori supporta i formati PNG, JPG, JPEG e WebP. Per garantire un'elaborazione affidabile nel browser, sono previsti i seguenti limiti:"] },
        { type: "list", items: [["Dimensione massima del file: 50 MB."], ["Lunghezza massima di ciascun lato dell'immagine: 32.767 pixel."], ["Numero massimo di pixel complessivi: 40 milioni."]] },
        { type: "paragraph", content: ["Se un'immagine supera uno di questi limiti, ridimensionala o esportane una versione più piccola e riprova."] },
      ],
    },
    {
      type: "section",
      heading: "È sicuro selezionare i colori da un'immagine online?",
      blocks: [
        { type: "paragraph", content: ["L'elaborazione dell'immagine avviene localmente nel browser. L'immagine selezionata non viene caricata su un server per estrarne i colori."] },
        { type: "paragraph", content: ["Anche l'anteprima viene creata nel browser. Se lavori con immagini riservate, segui le politiche di gestione dei dati della tua organizzazione e assicurati di utilizzare un dispositivo e un browser affidabili."] },
      ],
    },
    {
      type: "section",
      heading: "Seleziona subito i colori dalla tua immagine",
      blocks: [
        { type: "paragraph", content: ["Non serve più indovinare una tonalità: seleziona un pixel, visualizza i relativi valori HEX, RGB e RGBA e copia il codice colore che ti occorre."] },
        { type: "paragraph", content: [{ type: "link", label: "Prova il selettore di colori per immagini gratuito", href: "/tools/image-color-picker/" }, " direttamente nel browser."] },
      ],
    },
  ],
  faqTitle: "Domande frequenti",
  faq: [
    { question: "Posso selezionare il colore in qualsiasi punto dell'immagine?", answer: ["Sì. Fai clic o tocca il punto desiderato nell'anteprima per leggere il colore del pixel corrispondente."] },
    { question: "Quali formati di immagine sono supportati?", answer: ["Sono supportati PNG, JPG, JPEG e WebP."] },
    { question: "Posso copiare i valori HEX e RGB?", answer: ["Sì. Lo strumento mostra i valori HEX, RGB e RGBA e offre un comando di copia per ciascun formato."] },
    { question: "Posso selezionare colori da un'immagine trasparente?", answer: ["Sì. Se il pixel selezionato è trasparente, il valore del colore include le informazioni sulla trasparenza."] },
    { question: "Posso selezionare più colori dalla stessa immagine?", answer: ["Sì. Puoi selezionare diversi colori uno dopo l'altro. La cronologia conserva fino a 20 colori selezionati di recente."] },
    { question: "Devo installare un software?", answer: ["No. Lo strumento funziona direttamente nel browser."] },
    { question: "La mia immagine viene caricata su un server?", answer: ["No. L'elaborazione avviene localmente nel browser e l'immagine non viene caricata su un server."] },
    { question: "Cosa posso fare se l'immagine è troppo grande?", answer: ["Verifica che il file non superi i 50 MB, che nessun lato superi i 32.767 pixel e che l'immagine non contenga più di 40 milioni di pixel complessivi. Se necessario, ridimensionala e riprova."] },
  ],
  relatedTool: { label: "Selettore di colori per immagini", href: "/tools/image-color-picker/" },
};

export default imageColorPickerArticleIt;