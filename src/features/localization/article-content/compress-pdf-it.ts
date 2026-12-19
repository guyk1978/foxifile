import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const compressPdfArticleIt: ArticleContent = {
  title: "Comprimere PDF senza caricare i file",
  description: "Scopri come comprimere file PDF online senza caricarli su un server. Scegli un livello di compressione, elabora più PDF e scarica i risultati.",
  intro: "I file PDF di grandi dimensioni possono rendere più difficili l’invio tramite e-mail, la condivisione e l’archiviazione. FoxiFile ti permette di comprimere i documenti PDF direttamente nel browser, senza caricarli su un server FoxiFile. Aggiungi uno o più file, scegli un livello di compressione e scarica i risultati singolarmente oppure insieme in un archivio ZIP.",
  readingTime: "8 min di lettura",
  blocks: [
    s("1. Cosa significa comprimere un PDF senza caricarlo?",
      p("Molti servizi PDF online richiedono di inviare il documento a un server remoto per elaborarlo. FoxiFile adotta un approccio diverso: la compressione avviene localmente nel browser e i tuoi file non vengono caricati su un server FoxiFile."),
      p("Questo può essere utile quando lavori con documenti personali, file aziendali, report, fatture o altri PDF che preferisci conservare sul tuo dispositivo.")
    ),
    s("2. Come comprimere un PDF online con FoxiFile",
      p("Puoi utilizzare lo ", a("strumento Compress PDF di FoxiFile", "/tools/compress-pdf/"), " seguendo pochi semplici passaggi."),
      l(
        ["**Apri lo strumento:** visita la pagina Compress PDF di FoxiFile."],
        ["**Aggiungi i file:** seleziona uno o più documenti PDF oppure trascinali nell’area di caricamento."],
        ["**Scegli il livello di compressione:** seleziona Light, Recommended o Strong."],
        ["**Avvia la compressione:** elabora i documenti nell’area di lavoro."],
        ["**Scarica i risultati:** salva i PDF singolarmente oppure raccogli i risultati elaborati correttamente in un archivio ZIP."]
      ),
      p("Lo strumento mostra la dimensione del file finale, così puoi confrontarla con quella dell’originale.")
    ),
    s("3. Scegli il livello di compressione PDF più adatto",
      p("I documenti possono reagire in modo diverso alla compressione. FoxiFile offre tre livelli per consentirti di scegliere l’approccio più adatto alle tue esigenze."),
      l(
        ["**Light:** un profilo di compressione più moderato e prudente."],
        ["**Recommended:** l’opzione predefinita e un punto di partenza equilibrato per i documenti di uso quotidiano."],
        ["**Strong:** un profilo più aggressivo quando ridurre le dimensioni del file è la tua priorità."]
      ),
      p("Se non sai quale livello scegliere, inizia con Recommended. Se necessario, puoi cambiare livello ed elaborare nuovamente il file.")
    ),
    s("4. Comprimi più file PDF in un unico processo",
      p("Non devi elaborare ogni PDF separatamente. FoxiFile ti permette di aggiungere più documenti alla stessa area di lavoro e di elaborarli in batch."),
      p("Puoi scegliere un livello di compressione per ciascun file. Al termine, scarica ogni risultato separatamente oppure raccogli i file elaborati correttamente in un unico archivio ZIP."),
      p("La compressione in batch è utile quando devi preparare più documenti da inviare via e-mail, condividere o archiviare.")
    ),
    s("5. Riduci le dimensioni di un PDF per e-mail e condivisione",
      p("I servizi e-mail e le piattaforme online possono imporre limiti alle dimensioni degli allegati. Comprimere un PDF prima di inviarlo può rendere più semplice la condivisione del documento."),
      l(
        ["**Allegati e-mail:** prova a ridurre un PDF di grandi dimensioni prima di allegarlo a un messaggio."],
        ["**Invii online:** prepara i documenti per siti web e moduli."],
        ["**App di messaggistica:** rendi i file PDF più comodi da condividere."],
        ["**Archiviazione:** riduci lo spazio occupato dai documenti quando la compressione lo consente."]
      ),
      p("Il risultato dipende dal PDF originale. Alcuni documenti possono ridursi in modo significativo, mentre altri mostrano una diminuzione limitata.")
    ),
    s("6. I tuoi file PDF restano sul tuo dispositivo",
      p("La privacy è una parte importante dell’esperienza FoxiFile. I tuoi file PDF vengono elaborati localmente nel browser e non vengono caricati su un server. La compressione avviene sul tuo dispositivo, senza dipendere da un servizio remoto di elaborazione dei file."),
      p("In questo modo mantieni un maggiore controllo sui tuoi documenti quando lavori con informazioni private o riservate.")
    ),
    s("7. Cosa succede al PDF dopo la compressione?",
      p("Dopo la compressione, FoxiFile prepara il PDF risultante per il download. Come parte dell’esperienza FoxiFile, ogni pagina del PDF generato include il testo **Created with FoxiFile · foxifile.com**, insieme a un link cliccabile a ", a("foxifile.com", "https://foxifile.com/"), "."),
      p("Il link offre a chi consulta il documento un modo semplice per tornare su FoxiFile e continuare a utilizzare gli strumenti online. Questa attribuzione è inclusa intenzionalmente nel file e va considerata prima di distribuire documenti in ambito professionale.")
    ),
    s("8. La compressione riduce sempre le dimensioni di un PDF?",
      p("No. La compressione non garantisce che ogni PDF diventi più piccolo. Il risultato dipende da come è stato creato il documento originale, dai contenuti che include e dalle possibilità di ottimizzazione."),
      l(
        ["Un PDF con immagini di grandi dimensioni può offrire maggiori possibilità di riduzione."],
        ["Un documento già ottimizzato può mostrare una differenza minima."],
        ["Alcuni PDF possono diventare leggermente più grandi dopo l’elaborazione."]
      ),
      p("FoxiFile confronta la dimensione del risultato con quella del file originale e indica se il documento è diventato più piccolo, più grande o è rimasto pressoché invariato.")
    ),
    s("9. Perché scegliere FoxiFile per comprimere i PDF?",
      p("FoxiFile combina funzioni pratiche di compressione PDF con un flusso di lavoro direttamente nel browser."),
      l(
        ["**Nessun caricamento su un server:** i PDF vengono elaborati localmente nel browser."],
        ["**Tre livelli di compressione:** scegli Light, Recommended o Strong."],
        ["**Supporto per più file:** aggiungi ed elabora diversi documenti PDF in un unico batch."],
        ["**Download ZIP:** raccogli più risultati completati correttamente in un solo archivio."],
        ["**Confronto delle dimensioni:** verifica il risultato rispetto al documento originale."],
        ["**Nessuna installazione:** lavora direttamente dal browser."]
      )
    ),
    s("10. Inizia a comprimere i tuoi file PDF",
      p("Che tu debba preparare un documento per l’invio tramite e-mail, ridurre lo spazio di archiviazione o elaborare più PDF contemporaneamente, FoxiFile rende il processo semplice."),
      p("Seleziona i file, scegli un livello di compressione e scarica i risultati direttamente sul tuo dispositivo."),
      p("Inizia con lo ", a("strumento Compress PDF di FoxiFile", "/tools/compress-pdf/"), ".")
    )
  ],
  faqTitle: "Domande frequenti",
  faq: [
    {
      question: "Posso comprimere un PDF senza caricarlo?",
      answer: ["Sì. FoxiFile elabora i file PDF localmente nel browser. I tuoi documenti non vengono caricati su un server FoxiFile."]
    },
    {
      question: "Lo strumento Compress PDF di FoxiFile è gratuito?",
      answer: ["Sì. Puoi utilizzare online lo strumento Compress PDF di FoxiFile senza installare un programma desktop."]
    },
    {
      question: "Posso comprimere più file PDF contemporaneamente?",
      answer: ["Sì. Aggiungi più file PDF, scegli un livello di compressione per ciascuno ed elaborali in batch. Puoi scaricare i risultati singolarmente oppure insieme in un archivio ZIP."]
    },
    {
      question: "Quale livello di compressione dovrei scegliere?",
      answer: ["Recommended è un buon punto di partenza per i documenti di uso quotidiano. Scegli Light per un approccio più prudente oppure Strong se vuoi provare un profilo di compressione più aggressivo."]
    },
    {
      question: "La compressione ridurrà sempre le dimensioni del mio PDF?",
      answer: ["No. Alcuni PDF diventano più piccoli, mentre altri possono mantenere dimensioni simili o aumentare leggermente. FoxiFile mostra il confronto effettivo delle dimensioni dopo l’elaborazione."]
    },
    {
      question: "FoxiFile aggiunge una filigrana ai PDF compressi?",
      answer: ["Ogni pagina del PDF risultante include il testo Created with FoxiFile · foxifile.com e un link cliccabile a foxifile.com. Questa attribuzione è inclusa intenzionalmente nel risultato."]
    }
  ],
  relatedTool: {
    label: "Comprimi PDF",
    href: "/tools/compress-pdf/"
  }
};

export default compressPdfArticleIt;