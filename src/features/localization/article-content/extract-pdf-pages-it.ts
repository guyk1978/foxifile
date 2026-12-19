import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const extractPdfPagesArticleIt: ArticleContent = {
  title: "Estrarre pagine PDF online – Seleziona e salva le pagine",
  description: "Estrai pagine PDF online gratuitamente. Seleziona singole pagine o intervalli e salvale in un unico PDF oppure come file separati in un archivio ZIP, direttamente nel browser.",
  intro: "Hai bisogno solo di alcune pagine di un documento PDF molto lungo? Con FoxiFile puoi selezionare singole pagine o intervalli e salvare soltanto quelle che ti servono. Puoi unire la selezione in un nuovo PDF oppure esportare ogni pagina selezionata come PDF separato all'interno di un archivio ZIP. L'elaborazione avviene direttamente nel browser.",
  readingTime: "8 min di lettura",
  blocks: [
    s("1. Estrarre pagine PDF online",
      p("Quando ti servono solo alcune pagine di un PDF lungo, condividere o conservare l'intero documento può essere inutile. Estrarre le pagine selezionate permette di creare un file separato con le sole informazioni che desideri conservare o condividere."),
      p("Con lo ", a("strumento FoxiFile per estrarre le pagine PDF", "/tools/extract-pdf-pages/"), " puoi selezionare singole pagine oppure inserire intervalli. Salva la selezione in un unico PDF oppure crea un PDF separato per ogni pagina selezionata e scarica tutti i file insieme in un archivio ZIP.")
    ),
    s("2. Cosa significa estrarre pagine da un PDF?",
      p("Estrarre pagine significa creare un nuovo documento PDF utilizzando alcune pagine selezionate da un PDF esistente. Il documento originale non viene sostituito né modificato durante questa operazione."),
      p("Ad esempio, se un documento contiene 30 pagine e ti servono le pagine 2, 5 e dalla 10 alla 12, puoi selezionarle e creare un nuovo PDF che contiene soltanto quelle pagine. Puoi anche esportare ogni pagina selezionata come file PDF separato.")
    ),
    s("3. Perché estrarre pagine specifiche da un PDF?",
      p("Ci sono molti motivi per creare un PDF più piccolo invece di inviare o conservare un documento completo."),
      l(
        ["**Condividere le informazioni pertinenti:** Invia soltanto le pagine che contengono i dettagli necessari."],
        ["**Separare le sezioni di un documento:** Crea un file mirato con capitoli, moduli o pagine di un rapporto selezionati."],
        ["**Preparare documenti da presentare:** Salva soltanto le pagine richieste per una domanda o una verifica."],
        ["**Organizzare i file:** Raccogli le pagine correlate in un documento separato."],
        ["**Evitare le pagine non necessarie:** Crea un PDF più breve, più semplice da consultare e condividere."]
      )
    ),
    s("4. Come estrarre pagine PDF con FoxiFile",
      p("Usa lo ", a("strumento FoxiFile per estrarre le pagine PDF", "/tools/extract-pdf-pages/"), " per creare un nuovo PDF con le pagine che scegli."),
      l(
        ["**Apri lo strumento:** Visita la pagina dedicata all'estrazione delle pagine PDF."],
        ["**Seleziona un PDF:** Scegli un file PDF dal tuo dispositivo."],
        ["**Controlla le pagine:** L'area di lavoro mostra un pulsante numerato per ogni pagina."],
        ["**Scegli le pagine:** Seleziona le pagine singolarmente oppure inserisci numeri e intervalli."],
        ["**Scegli la modalità di esportazione:** Unisci le pagine selezionate in un unico PDF oppure crea file PDF separati."],
        ["**Estrai e scarica:** Avvia l'elaborazione e salva il PDF o l'archivio ZIP risultante."]
      ),
      p("Quando viene caricato un PDF, tutte le pagine sono selezionate per impostazione predefinita. Puoi modificare la selezione prima di avviare l'estrazione.")
    ),
    s("5. Selezionare singole pagine o intervalli",
      p("Puoi scegliere le pagine direttamente nella griglia di selezione. Seleziona una pagina per includerla oppure selezionala di nuovo per rimuoverla dalla scelta."),
      p("In alternativa, puoi inserire numeri di pagina e intervalli in ordine crescente nel campo di selezione. Separa le voci con le virgole. Ad esempio:"),
      p("1, 3, 5-8, 12"),
      p("Questo esempio seleziona le pagine 1, 3, 5, 6, 7, 8 e 12. La numerazione delle pagine inizia da 1 e ogni numero deve rientrare nel totale delle pagine del documento. Le selezioni duplicate vengono eliminate automaticamente."),
      p("Lo strumento include anche i comandi Seleziona tutto e Deseleziona tutto. Le pagine selezionate vengono ordinate in ordine crescente, mantenendo la sequenza originale del documento.")
    ),
    s("6. Scegliere come salvare le pagine estratte",
      p("FoxiFile offre due modalità per esportare le pagine selezionate."),
      p("**Opzione 1: Salvare le pagine selezionate in un unico PDF**"),
      p("Questa opzione unisce tutte le pagine selezionate in un nuovo file PDF. È utile quando desideri creare un documento più breve che contenga diverse pagine dell'originale."),
      p("**Opzione 2: Salvare ogni pagina selezionata separatamente**"),
      p("Questa opzione crea un file PDF per ogni pagina selezionata e raccoglie i file in un archivio ZIP. Ad esempio, selezionando le pagine 2, 5 e 8, otterrai tre file PDF separati all'interno dello ZIP."),
      p("Scegli la modalità di esportazione più adatta a come intendi organizzare, condividere o utilizzare il contenuto estratto.")
    ),
    s("7. Estrarre pagine PDF senza caricare i file",
      p("FoxiFile elabora il PDF selezionato direttamente nel browser. Lo strumento legge il file dal tuo dispositivo e utilizza un'elaborazione PDF eseguita nel browser per creare i nuovi documenti. Il PDF non viene caricato su un server FoxiFile per l'estrazione."),
      p("Il PDF o l'archivio ZIP risultante viene preparato nel browser e scaricato sul tuo dispositivo. In questo modo puoi estrarre le pagine senza inviare il documento a un servizio remoto di elaborazione PDF.")
    ),
    s("8. Quando è utile estrarre pagine da un PDF?",
      p("Estrarre le pagine selezionate può essere utile in molte attività quotidiane e professionali che riguardano i documenti."),
      l(
        ["**Rapporti di lavoro:** Condividi soltanto le pagine pertinenti a un progetto o a una discussione."],
        ["**Studio e formazione:** Salva esercizi, materiali di lettura o capitoli specifici."],
        ["**Fatture e documenti:** Crea un file separato con le pagine necessarie per una determinata attività."],
        ["**Domande e moduli:** Estrai le pagine richieste per una presentazione o una richiesta."],
        ["**Contratti e accordi:** Prepara alcune pagine da esaminare o consultare."],
        ["**Documenti personali:** Raccogli le pagine importanti senza duplicare l'intero documento."]
      )
    ),
    s("9. Consigli per estrarre correttamente le pagine PDF",
      p("Controllare rapidamente la selezione può aiutarti a verificare che il nuovo file contenga tutte le pagine necessarie."),
      l(
        ["**Controlla i numeri di pagina:** La numerazione inizia da 1 e segue l'ordine delle pagine nel PDF."],
        ["**Usa gli intervalli per le pagine consecutive:** Inserisci 4-9 invece di selezionare ogni pagina singolarmente."],
        ["**Combina selezioni diverse:** Usa le virgole per inserire valori come 1, 4-6, 10."],
        ["**Verifica la modalità di esportazione:** Scegli un unico PDF oppure file separati in un archivio ZIP."],
        ["**Conserva il PDF originale:** L'estrazione crea nuovi file e non sostituisce il documento di origine."],
        ["**Controlla le pagine selezionate:** Lo strumento esporta le pagine nell'ordine originale crescente."]
      ),
      p("La griglia di selezione mostra i numeri delle pagine, non le anteprime delle pagine renderizzate. Quando scegli le pagine, fai quindi riferimento alla numerazione del documento originale.")
    ),
    s("10. Estrai soltanto le pagine PDF che ti servono",
      p("Non hai bisogno di un editor PDF desktop completo soltanto per salvare alcune pagine di un documento. FoxiFile offre un modo semplice per selezionare singole pagine, inserire intervalli ed esportare il risultato."),
      p("Crea un unico PDF quando desideri un documento più breve oppure scegli l'esportazione di pagine separate quando ti servono file individuali in un archivio ZIP. Il PDF originale rimane invariato."),
      p("Inizia con lo ", a("strumento FoxiFile per estrarre le pagine PDF", "/tools/extract-pdf-pages/"), " e salva esattamente le pagine di cui hai bisogno.")
    )
  ],
  faqTitle: "Domande frequenti",
  faq: [
    {
      question: "Posso estrarre pagine specifiche da un PDF?",
      answer: ["Sì. Seleziona singole pagine nella griglia oppure inserisci numeri e intervalli, ad esempio 2, 4-7, 10. Lo strumento crea un nuovo file contenente la selezione."]
    },
    {
      question: "Posso estrarre più pagine non consecutive?",
      answer: ["Sì. Inserisci più numeri di pagina separati da virgole. Ad esempio, 1, 5, 9-11 seleziona le pagine 1, 5, 9, 10 e 11."]
    },
    {
      question: "Posso salvare le pagine estratte come file PDF separati?",
      answer: ["Sì. Scegli la modalità di esportazione delle pagine separate. FoxiFile crea un PDF per ogni pagina selezionata e raccoglie i file in un archivio ZIP."]
    },
    {
      question: "Posso unire le pagine selezionate in un unico PDF?",
      answer: ["Sì. Scegli la modalità di esportazione in un unico PDF per unire tutte le pagine selezionate in un nuovo documento."]
    },
    {
      question: "L'estrazione delle pagine modifica il PDF originale?",
      answer: ["No. Lo strumento crea nuovi file PDF a partire dalla selezione. Non sostituisce né modifica il file originale sul tuo dispositivo."]
    },
    {
      question: "I miei file PDF vengono caricati su un server?",
      answer: ["No. L'estrazione avviene nel browser. Il PDF viene letto dal tuo dispositivo e non viene caricato su un server FoxiFile per estrarre le pagine."]
    }
  ],
  relatedTool: {
    label: "Estrarre pagine PDF",
    href: "/tools/extract-pdf-pages/"
  }
};

export default extractPdfPagesArticleIt;