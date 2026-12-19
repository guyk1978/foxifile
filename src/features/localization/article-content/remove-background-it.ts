import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const removeBackgroundArticleIt: ArticleContent = {
  title: "Rimuovi lo sfondo di un'immagine online – Strumento AI gratuito",
  description: "Rimuovi gli sfondi delle immagini online con l'IA. Crea immagini PNG trasparenti, elabora più foto e scarica i risultati direttamente nel browser.",
  intro: "Ti serve un'immagine trasparente per una scheda prodotto, una presentazione o un progetto grafico? FoxiFile ti aiuta a rimuovere lo sfondo delle immagini online tramite un processo basato sull'IA che viene eseguito nel browser. Aggiungi una o più immagini, elaborale singolarmente, visualizza il risultato e scarica un PNG trasparente.",
  readingTime: "8 min di lettura",
  blocks: [
    s("1. Rimuovi lo sfondo di un'immagine online con l'IA",
      p("Rimuovere lo sfondo di un'immagine può rendere più semplice utilizzare il soggetto in schede prodotto, presentazioni, grafiche e materiali di marketing. FoxiFile utilizza un modello di segmentazione delle immagini basato sull'IA per identificare il primo piano e creare uno sfondo trasparente."),
      p("Puoi visualizzare in anteprima l'immagine originale e il risultato prima di scaricarlo. L'immagine esportata è un PNG con trasparenza e mantiene la larghezza e l'altezza originali.")
    ),
    s("2. Come rimuovere lo sfondo da un'immagine",
      p("Usa lo ", a("strumento FoxiFile per rimuovere lo sfondo", "/tools/remove-background/"), " ed elabora un'immagine in pochi passaggi."),
      l(
        ["**Apri lo strumento:** Visita la pagina FoxiFile per la rimozione dello sfondo."],
        ["**Aggiungi le immagini:** Seleziona uno o più file immagine supportati."],
        ["**Seleziona un'immagine:** Scegli un'immagine dalla galleria dell'area di lavoro."],
        ["**Rimuovi lo sfondo:** Avvia l'elaborazione AI per quell'immagine."],
        ["**Visualizza il risultato:** Confronta l'originale con la versione senza sfondo."],
        ["**Scarica il PNG:** Salva l'immagine trasparente sul tuo dispositivo."]
      ),
      p("Ogni immagine viene elaborata singolarmente. Puoi controllare il risultato prima di decidere quali file scaricare.")
    ),
    s("3. Come funziona la rimozione dello sfondo con IA nel browser",
      p("FoxiFile utilizza il modello di segmentazione delle immagini BiRefNet-lite tramite ONNX Runtime Web. L'immagine viene preparata come input del modello a 512 × 512 pixel e il modello genera una maschera del primo piano. FoxiFile ridimensiona questa maschera alle dimensioni originali dell'immagine e la applica come trasparenza."),
      p("Il PNG risultante mantiene la larghezza e l'altezza originali. Il modello identifica automaticamente il soggetto, ma la qualità del risultato dipende dall'immagine e da quanto chiaramente il soggetto si distingue dallo sfondo.")
    ),
    s("4. Rendi trasparente lo sfondo di un'immagine",
      p("Il risultato è un'immagine PNG con un canale alfa. In questo modo, le aree trasparenti rimangono trasparenti quando posizioni l'immagine sopra un altro sfondo."),
      l(
        ["**Immagini di prodotti:** Posiziona un prodotto su uno sfondo pulito per un catalogo online."],
        ["**Presentazioni:** Aggiungi una persona o un oggetto a una diapositiva senza l'ambiente originale."],
        ["**Progetti grafici:** Combina un soggetto ritagliato con un nuovo sfondo."],
        ["**Social media e marketing:** Prepara immagini per layout, banner e grafiche promozionali."]
      ),
      p("La trasparenza viene mantenuta nel PNG scaricato. Se converti il risultato in un formato che non supporta la trasparenza, le aree trasparenti potrebbero essere riempite con un colore uniforme.")
    ),
    s("5. Rimuovi lo sfondo da più immagini",
      p("Se devi preparare diverse foto, puoi aggiungere più immagini allo stesso spazio di lavoro FoxiFile. Seleziona ogni immagine e avvia la rimozione dello sfondo singolarmente."),
      p("I risultati completati possono essere scaricati uno alla volta. Puoi anche raccogliere i risultati elaborati correttamente in un archivio ZIP, invece di scaricare ogni PNG separatamente."),
      p("Questo flusso di lavoro può essere utile quando prepari un gruppo di foto di prodotti o altre immagini. Il tempo di elaborazione dipende dal dispositivo, dal browser e dalle dimensioni delle immagini.")
    ),
    s("6. Le tue immagini vengono elaborate localmente",
      p("Il processo di rimozione dello sfondo viene eseguito nel browser. I file immagine selezionati vengono elaborati localmente sul tuo dispositivo e non vengono caricati su un servizio remoto di rimozione dello sfondo."),
      p("Il browser scarica comunque il modello e le risorse di runtime necessarie per utilizzare questa funzione. Queste risorse sono separate dai tuoi file immagine personali. Quando le risorse necessarie sono disponibili, l'elaborazione delle immagini avviene nel browser.")
    ),
    s("7. Compatibilità del browser e requisiti WebGPU",
      p("Lo strumento di rimozione dello sfondo utilizza ONNX Runtime Web con il provider di esecuzione WebGPU. Per utilizzare questa funzione, il browser e il dispositivo devono supportare WebGPU."),
      p("Se WebGPU non è disponibile, lo strumento non può avviare la rimozione dello sfondo. Questa implementazione non offre un'alternativa WASM o CPU per questa funzione. Usa un browser aggiornato su un dispositivo compatibile con WebGPU. La velocità di elaborazione può variare in base all'hardware e alle dimensioni dell'immagine.")
    ),
    s("8. Quali tipi di immagini offrono i risultati migliori?",
      p("In genere, la rimozione dello sfondo è più semplice quando il soggetto ha contorni ben definiti e un buon contrasto rispetto all'ambiente circostante. Le immagini ben illuminate con un soggetto distinto spesso forniscono al modello informazioni visive più utili."),
      l(
        ["**Contorni chiari del soggetto:** Gli oggetti facili da distinguere dallo sfondo possono essere segmentati più facilmente."],
        ["**Buona illuminazione:** Una luce uniforme può aiutare a preservare i dettagli visibili."],
        ["**Qualità dell'immagine adeguata:** Le immagini nitide possono offrire contorni più chiari rispetto a foto sfocate o fortemente compresse."]
      ),
      p("Capelli sottili, oggetti trasparenti, sfocatura da movimento, ombre morbide, contorni complessi e scene con poco contrasto possono essere difficili da elaborare. I risultati dell'IA non sono garantiti come perfetti: visualizza l'anteprima prima di utilizzare l'immagine in un progetto o una pubblicazione definitiva.")
    ),
    s("9. Perché scegliere FoxiFile come strumento online per rimuovere lo sfondo?",
      p("FoxiFile offre un flusso di lavoro nel browser per rimuovere gli sfondi delle immagini e scaricare risultati trasparenti."),
      l(
        ["**Segmentazione basata sull'IA:** Identifica il soggetto e crea una maschera dello sfondo."],
        ["**Elaborazione locale delle immagini:** I file vengono elaborati nel browser invece di essere caricati su un servizio di rimozione dello sfondo."],
        ["**Output PNG trasparente:** Scarica immagini con canale alfa."],
        ["**Dimensioni originali:** L'immagine esportata mantiene la larghezza e l'altezza originali."],
        ["**Area di lavoro per più immagini:** Aggiungi diverse foto ed elaborale singolarmente."],
        ["**Download ZIP:** Raccogli i risultati completati in un unico archivio."],
        ["**Nessuna installazione desktop:** Usa lo strumento tramite un browser compatibile con WebGPU."]
      )
    ),
    s("10. Rimuovi gli sfondi delle immagini con FoxiFile",
      p("Che tu stia preparando foto di prodotti, creando grafiche per presentazioni o preparando un soggetto per un nuovo progetto, FoxiFile offre un modo semplice per creare immagini PNG trasparenti direttamente nel browser."),
      p("Aggiungi le immagini, elaborale una alla volta, controlla i risultati e scarica i file PNG che ti servono."),
      p("Inizia con lo ", a("strumento FoxiFile per rimuovere lo sfondo", "/tools/remove-background/"), ".")
    )
  ],
  faqTitle: "Domande frequenti",
  faq: [
    {
      question: "Posso rimuovere lo sfondo di un'immagine senza caricarla online?",
      answer: ["Sì. L'elaborazione dell'immagine avviene localmente nel browser e il file selezionato non viene caricato su un servizio remoto di rimozione dello sfondo. Il browser scarica comunque il modello e le risorse di runtime richieste dallo strumento."]
    },
    {
      question: "Lo strumento crea uno sfondo trasparente?",
      answer: ["Sì. Il risultato viene esportato come PNG con un canale alfa, quindi le aree trasparenti rimangono tali nelle applicazioni e nei formati che supportano la trasparenza PNG."]
    },
    {
      question: "Posso rimuovere lo sfondo da più immagini?",
      answer: ["Sì. Puoi aggiungere più immagini all'area di lavoro ed elaborarle singolarmente. I risultati completati possono essere scaricati separatamente o raccolti in un archivio ZIP."]
    },
    {
      question: "Il risultato mantiene le dimensioni originali dell'immagine?",
      answer: ["Sì. La maschera del primo piano viene ridimensionata alle dimensioni originali dell'immagine e applicata all'immagine stessa. Il PNG esportato mantiene la larghezza e l'altezza originali."]
    },
    {
      question: "Perché lo strumento di rimozione dello sfondo non si avvia nel mio browser?",
      answer: ["Lo strumento richiede WebGPU tramite ONNX Runtime Web. Se il browser o il dispositivo non supporta WebGPU, la rimozione dello sfondo non può iniziare. Attualmente questa funzione non offre un'alternativa WASM o CPU."]
    },
    {
      question: "L'IA rimuove perfettamente qualsiasi sfondo?",
      answer: ["No. I risultati dipendono dall'immagine. Contorni del soggetto ben definiti e una buona illuminazione possono aiutare, mentre capelli sottili, oggetti trasparenti, sfocatura, ombre e scene con poco contrasto possono essere più difficili. Controlla il risultato prima di utilizzarlo."]
    }
  ],
  relatedTool: {
    label: "Rimuovi sfondo",
    href: "/tools/remove-background/"
  }
};

export default removeBackgroundArticleIt;