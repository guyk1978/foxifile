
import type { LegalContentDictionary } from "../types/legal-content";

export const legalContent: LegalContentDictionary = {
  about: {
    title: "Informazioni su FoxiFile",
    intro: "Strumenti semplici e pratici per lavorare con file PDF e immagini.",
    blocks: [
      {
        type: "section",
        heading: "Che cos’è FoxiFile?",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile è una raccolta online di strumenti progettati per rendere più semplice l’accesso e l’utilizzo delle operazioni più comuni con file PDF e immagini. L’obiettivo è offrire un’esperienza semplice e intuitiva che aiuti le persone a svolgere le attività quotidiane sui file senza inutili complicazioni.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Il nostro approccio",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile si concentra su funzionalità pratiche, un’interfaccia chiara e strumenti facili da comprendere. Il nostro obiettivo è rendere accessibili le operazioni utili sui file attraverso un sito web semplice.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Chi gestisce FoxiFile?",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile è gestito in modo indipendente da Guy Korenhauzer.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Domande o commenti",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Se hai una domanda, noti un problema o desideri condividere un commento, visita la nostra pagina ",
              {
                type: "link",
                label: "Contatti",
                href: "/contact",
              },
              ".",
            ],
          },
        ],
      },
    ],
  },
  contact: {
    title: "Contatti",
    intro: "Hai domande, commenti o bisogno di aiuto con FoxiFile?",
    blocks: [
      {
        type: "section",
        heading: "Mettiti in contatto",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Per domande generali, problemi tecnici, commenti o richieste relative alla privacy, puoi contattare via e-mail il responsabile del sito web.",
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Responsabile del sito web",
        blocks: [
          {
            type: "paragraph",
            content: ["Guy Korenhauzer"],
          },
          {
            type: "paragraph",
            content: ["FoxiFile"],
          },
        ],
      },
      {
        type: "section",
        heading: "Quando ci contatti",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Descrivi chiaramente la tua domanda o il problema riscontrato. Se segnali un problema tecnico, includi il nome dello strumento e i passaggi che hanno portato al problema. Non inviare via e-mail file sensibili o informazioni personali, a meno che non sia necessario per gestire la tua richiesta.",
            ],
          },
        ],
      },
    ],
  },
  privacy: {
    title: "Informativa sulla privacy",
    intro:
      "Questa informativa spiega come FoxiFile può trattare le informazioni quando visiti il sito web o utilizzi i suoi servizi.",
    blocks: [
      {
        type: "updated",
        label: "Ultimo aggiornamento:",
        date: "5 novembre 2026",
      },
      {
        type: "section",
        heading: "1. Gestore del sito web",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile è gestito da Guy Korenhauzer. Per qualsiasi domanda relativa a questa informativa, puoi scriverci all’indirizzo ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ".",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "2. Ambito di applicazione di questa informativa",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Questa informativa si applica al sito web FoxiFile e agli strumenti che offre. Descrive quali informazioni possono essere trattate quando visiti il sito, utilizzi le sue funzionalità o ci contatti.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "3. File che scegli di elaborare",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile offre strumenti per lavorare con file PDF e immagini. I file che selezioni vengono utilizzati per eseguire l’operazione che richiedi.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Non devi presumere che i file vengano conservati in modo permanente. Il trattamento dipende dallo strumento e dal modo in cui viene eseguito. Evita di caricare file contenenti informazioni sensibili o riservate, a meno che non sia necessario e tu abbia compreso il funzionamento dello strumento interessato.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "4. Informazioni che possono essere raccolte",
        blocks: [
          {
            type: "paragraph",
            content: [
              "A seconda di come utilizzi il sito, possono essere raccolte o trattate informazioni quali:",
            ],
          },
          {
            type: "list",
            items: [
              ["Informazioni tecniche, come il tipo di browser, il sistema operativo, il tipo di dispositivo e i dati relativi alla connessione."],
              ["Dati di utilizzo, come le pagine visitate, gli strumenti utilizzati e le interazioni con il sito."],
              ["Informazioni che scegli di fornirci quando ci contatti, come il tuo indirizzo e-mail e il contenuto del messaggio."],
              ["Informazioni tecniche necessarie per garantire la sicurezza, il funzionamento e la disponibilità del sito."],
            ],
          },
          {
            type: "paragraph",
            content: [
              "Le informazioni effettivamente trattate possono variare in base alle funzionalità utilizzate e alla configurazione dei servizi disponibili.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "5. Come possono essere utilizzate le informazioni",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Le informazioni possono essere utilizzate per:",
            ],
          },
          {
            type: "list",
            items: [
              ["Fornire e mantenere gli strumenti e le funzionalità di FoxiFile."],
              ["Rispondere a domande, richieste di assistenza e commenti."],
              ["Individuare problemi tecnici e migliorare le prestazioni e l’esperienza d’uso."],
              ["Proteggere il sito web, prevenire gli usi impropri e garantirne la sicurezza."],
              ["Comprendere come viene utilizzato il sito e valutare possibili miglioramenti."],
              ["Adempiere agli obblighi di legge applicabili."],
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "6. Servizi di analisi",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile può integrare servizi di analisi di terze parti, come Google Analytics, per comprendere meglio come i visitatori utilizzano il sito web e migliorarne le funzionalità.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Questi servizi potrebbero raccogliere dati di utilizzo e informazioni tecniche tramite cookie o tecnologie simili. L'effettivo utilizzo di tali servizi dipenderà dalla loro implementazione e configurazione sul sito.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "7. Servizi pubblicitari",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile può integrare servizi pubblicitari di terze parti, come Google AdSense, per mostrare annunci sul sito web.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Se questi servizi vengono integrati, i fornitori pubblicitari potrebbero utilizzare cookie o tecnologie simili per fornire, misurare e personalizzare gli annunci, in conformità con le proprie informative e le impostazioni applicabili.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "8. Cookie e tecnologie simili",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Il sito web può utilizzare cookie e tecnologie simili per consentire determinate funzionalità, ricordare le preferenze, analizzare l'utilizzo del sito e, se implementati, fornire servizi di analisi o pubblicitari.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Puoi controllare o eliminare i cookie tramite le impostazioni del browser. La disattivazione di determinati cookie potrebbe influire sul funzionamento di alcune funzionalità.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Per ulteriori informazioni, consulta la nostra ",
              {
                type: "link",
                label: "Informativa sui cookie",
                href: "/cookies",
              },
              ".",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "9. Condivisione delle informazioni e fornitori di servizi",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile non vende consapevolmente informazioni personali. Le informazioni possono essere condivise con fornitori di servizi esterni quando ciò è necessario per ospitare, proteggere, mantenere o fornire le funzionalità del sito web, nonché per offrire servizi di analisi o pubblicitari, se integrati.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Questi fornitori possono trattare le informazioni secondo i propri termini e le proprie informative sulla privacy. Le informazioni possono inoltre essere divulgate quando richiesto dalla legge o quando necessario per proteggere i diritti, la sicurezza o il funzionamento del sito web.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "10. Trattamento delle informazioni in altri Paesi",
        blocks: [
          {
            type: "paragraph",
            content: [
              "I fornitori di servizi utilizzati dal sito web possono operare in Paesi diversi. Di conseguenza, le informazioni potrebbero essere trattate o conservate al di fuori del tuo Paese di residenza, nel rispetto delle leggi applicabili e delle garanzie pertinenti, ove necessarie.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "11. Conservazione delle informazioni",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Le informazioni vengono conservate solo per il tempo necessario agli scopi descritti in questa informativa, per adempiere agli obblighi di legge, risolvere controversie e far rispettare gli accordi applicabili.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "I periodi di conservazione possono variare in base al tipo di informazione, allo scopo del trattamento e ai requisiti dei fornitori di servizi.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "12. I tuoi diritti in materia di privacy",
        blocks: [
          {
            type: "paragraph",
            content: [
              "A seconda del tuo luogo di residenza e della normativa applicabile, potresti avere diritti relativi ai tuoi dati personali, come richiederne l'accesso, la rettifica o la cancellazione, opporti a determinati trattamenti o revocare il consenso quando il trattamento si basa su di esso.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Per domande o richieste relative alla privacy, contattaci all'indirizzo ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ". Prima di elaborare determinate richieste, potremmo dover verificare la tua identità.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "13. Privacy dei minori",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile non è destinato a minori che non abbiano raggiunto l'età prevista dalla normativa applicabile per utilizzare il servizio autonomamente. Non raccogliamo consapevolmente dati personali di minori senza l'autorizzazione eventualmente richiesta dalla legge. Se ritieni che un minore ci abbia fornito informazioni personali, contattaci affinché possiamo verificare la situazione.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "14. Sicurezza",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Adottiamo misure ragionevoli per proteggere il sito web e le informazioni trattate tramite esso. Tuttavia, nessun metodo di trasmissione o archiviazione elettronica può garantire una sicurezza assoluta.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Ti consigliamo di non inviare informazioni sensibili o riservate tramite e-mail e di non includerle nei file elaborati, a meno che non sia necessario.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "15. Modifiche a questa informativa",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Potremmo aggiornare periodicamente questa informativa sulla privacy per riflettere modifiche al sito web, alle sue funzionalità o ai requisiti di legge. La data dell'ultimo aggiornamento sarà indicata all'inizio di questa pagina.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "16. Contatti",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Se hai domande, commenti o richieste relative a questa informativa sulla privacy, puoi scriverci all'indirizzo ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ".",
            ],
          },
        ],
      },
    ],
  },
  cookies: {
    title: "Informativa sui cookie",
    intro:
      "Questa pagina spiega come FoxiFile può utilizzare cookie e tecnologie simili di archiviazione nel browser.",
    blocks: [
      {
        type: "updated",
        label: "Ultimo aggiornamento:",
        date: "5 novembre 2026",
      },
      {
        type: "section",
        heading: "1. Cosa sono i cookie?",
        blocks: [
          {
            type: "paragraph",
            content: [
              "I cookie sono piccoli file di testo che i siti web possono memorizzare nel browser. Possono aiutare i siti a ricordare le preferenze, mantenere le funzionalità, comprendere come vengono utilizzati e supportare la pubblicità.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Le tecnologie simili includono l'archiviazione locale (local storage), l'archiviazione di sessione (session storage), pixel, tag e altri identificatori basati sul browser. In questa informativa, il termine «cookie» viene utilizzato in senso generale anche per queste tecnologie, salvo diversa indicazione.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "2. Tecnologie attualmente individuate",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Il codice del sito web esaminato per la preparazione di questa informativa utilizza l'archiviazione locale del browser per ricordare il tema di visualizzazione scelto dal visitatore. Ciò consente al sito di mostrare il tema selezionato, chiaro o scuro, anche nelle visite successive.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "L'archiviazione locale non è un cookie HTTP tradizionale. I dati vengono conservati nel browser e, in genere, possono essere eliminati tramite le relative impostazioni.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Nel codice esaminato durante la preparazione di questa informativa non è stata individuata alcuna integrazione di Google Analytics o Google AdSense. Tuttavia, l'infrastruttura di hosting, il comportamento del browser e le future integrazioni potrebbero comportare l'utilizzo di ulteriori tecnologie. La configurazione effettiva del sito dovrebbe quindi essere verificata prima del lancio e ogni volta che viene modificata.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "3. Tipologie di tecnologie che potrebbero essere utilizzate",
        blocks: [
          {
            type: "subsection",
            heading: "Tecnologie essenziali e funzionali",
            blocks: [
              {
                type: "paragraph",
                content: [
                  "Queste tecnologie possono essere necessarie per il funzionamento del sito, contribuire alla sicurezza e ricordare preferenze come il tema di visualizzazione selezionato.",
                ],
              },
            ],
          },
          {
            type: "subsection",
            heading: "Tecnologie di analisi",
            blocks: [
              {
                type: "paragraph",
                content: [
                  "È prevista la possibilità di integrare Google Analytics in futuro. Se il servizio verrà attivato, potrebbe aiutarci a comprendere come i visitatori utilizzano il sito, quali pagine e strumenti consultano e quali sono le prestazioni del sito.",
                ],
              },
            ],
          },
          {
            type: "subsection",
            heading: "Tecnologie pubblicitarie",
            blocks: [
              {
                type: "paragraph",
                content: [
                  "Google AdSense potrebbe essere introdotto in futuro. Se il servizio verrà attivato, potrebbero essere utilizzate tecnologie per mostrare annunci pubblicitari, misurarne le prestazioni, limitare la ripetizione degli annunci e personalizzare la pubblicità, ove consentito e nel rispetto dei requisiti di consenso applicabili.",
                ],
              },
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "4. Le tue scelte",
        blocks: [
          {
            type: "paragraph",
            content: [
              "In genere puoi gestire o eliminare i cookie e i dati dell'archiviazione locale tramite le impostazioni del browser. Il blocco o l'eliminazione di queste tecnologie potrebbe influire sulle preferenze salvate o su alcune funzionalità del sito.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Se in futuro verranno introdotte tecnologie di analisi o pubblicitarie non essenziali, FoxiFile metterà a disposizione un meccanismo di consenso adeguato, quando richiesto dalla legge applicabile o dalle policy dei servizi interessati. Le informazioni sulle opzioni disponibili e sulla revoca del consenso saranno comunicate quando tali meccanismi verranno implementati.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "5. Tecnologie di terze parti",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Se Google Analytics o Google AdSense verranno attivati, questi fornitori potrebbero utilizzare propri cookie o tecnologie simili e trattare le informazioni in conformità alle rispettive informative e condizioni.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "I fornitori effettivi, le finalità, le tecnologie e le impostazioni saranno descritti più dettagliatamente quando tali servizi verranno configurati.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "6. Aggiornamenti di questa informativa",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Questa informativa potrà essere aggiornata qualora il sito inizi a utilizzare ulteriori cookie o tecnologie simili, oppure in caso di modifiche alla sua configurazione. Invitiamo i visitatori a consultare periodicamente questa pagina.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "7. Contatti",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Per qualsiasi domanda relativa a questa informativa sui cookie, puoi contattare il gestore del sito: ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ".",
            ],
          },
          {
            type: "paragraph",
            content: ["Guy Korenhauzer — FoxiFile"],
          },
        ],
      },
    ],
  },
  terms: {
    title: "Termini di utilizzo",
    intro: "Leggi questi termini prima di utilizzare FoxiFile.",
    blocks: [
      {
        type: "updated",
        label: "Ultimo aggiornamento:",
        date: "5 novembre 2026",
      },
      {
        type: "section",
        heading: "1. Informazioni su questi termini",
        blocks: [
          {
            type: "paragraph",
            content: [
              "I presenti Termini di utilizzo disciplinano l'accesso al sito web FoxiFile e ai relativi strumenti, nonché il loro utilizzo. Il sito è gestito in modo indipendente da Guy Korenhauzer. Accedendo a FoxiFile o utilizzandolo, accetti questi termini. Se non li accetti, ti preghiamo di non utilizzare il sito.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "2. Uso consentito",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Puoi utilizzare FoxiFile per scopi leciti e nel rispetto dei presenti termini. Sei responsabile di assicurarti che il tuo utilizzo del sito sia conforme alle leggi applicabili e non violi i diritti altrui.",
            ],
          },
          {
            type: "paragraph",
            content: ["Non devi:"],
          },
          {
            type: "list",
            items: [
              ["Utilizzare il sito per scopi illegali, fraudolenti o dannosi."],
              ["Tentare di interferire con il funzionamento o la sicurezza del sito."],
              ["Tentare di ottenere accesso non autorizzato a sistemi o dati."],
              ["Utilizzare mezzi automatizzati per interrompere, sovraccaricare o accedere impropriamente al sito."],
              ["Caricare, elaborare o distribuire contenuti che non hai il diritto di utilizzare."],
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "3. I tuoi file e contenuti",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Rimani responsabile dei file e dei contenuti che scegli di utilizzare con FoxiFile. Devi disporre di tutti i diritti e le autorizzazioni necessari per elaborare tali file. Sei responsabile della conservazione di copie personali dei file originali e della verifica dei risultati prodotti dagli strumenti.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "4. Strumenti e risultati",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile offre strumenti per le operazioni più comuni sui file. I risultati possono variare in base al formato e alle condizioni del file, alle funzionalità del browser e ad altri fattori tecnici. Non garantiamo che ogni strumento funzioni con tutti i file o produca risultati conformi a tutte le esigenze degli utenti.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Dovresti verificare il risultato prima di farvi affidamento, condividerlo o eliminare il file originale.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "5. Disponibilità e modifiche",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Possiamo aggiornare, modificare, sospendere o interrompere qualsiasi parte di FoxiFile in qualsiasi momento. Non garantiamo la disponibilità ininterrotta del sito né che sia sempre privo di errori.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "6. Proprietà intellettuale",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Il nome FoxiFile, il marchio, il design del sito e i materiali originali del sito sono protetti dalle leggi applicabili in materia di proprietà intellettuale. I presenti termini non ti concedono alcun diritto di proprietà su tali materiali. Non puoi copiare né sfruttare commercialmente i materiali del sito, salvo nei casi consentiti dalla legge o previa autorizzazione.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "7. Servizi e link di terze parti",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Il sito può contenere link a servizi di terze parti o integrazioni con tali servizi. Questi servizi sono disciplinati dai rispettivi termini e dalle rispettive informative. Non siamo responsabili dei siti web, dei servizi o dei contenuti di terze parti.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "8. Esclusione e limitazione di responsabilità",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Nella misura consentita dalla legge applicabile, FoxiFile viene fornito «così com'è» e «secondo disponibilità», senza garanzie che possano essere legalmente escluse. Nulla nei presenti termini esclude o limita diritti o responsabilità che non possono essere esclusi o limitati ai sensi della legge applicabile.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "9. Modifiche ai presenti termini",
        blocks: [
          {
            type: "paragraph",
            content: [
              "I presenti termini possono essere aggiornati periodicamente. La versione più recente sarà pubblicata su questa pagina con la relativa data di aggiornamento. Continuando a utilizzare FoxiFile dopo un aggiornamento, riconosci i termini modificati, nella misura consentita dalla legge applicabile.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "10. Contatti",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Per domande relative a questi termini, puoi scrivere a ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ".",
            ],
          },
        ],
      },
    ],
  },
  disclaimer: {
    title: "Esclusione di responsabilità",
    intro: "Informazioni importanti sull’utilizzo di FoxiFile e dei suoi strumenti.",
    blocks: [
      {
        type: "section",
        heading: "Informazioni generali",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile mette a disposizione strumenti online per lavorare con file PDF e immagini. Il sito web e i suoi strumenti sono forniti per finalità informative e pratiche di carattere generale. Non sostituiscono la consulenza professionale nei casi in cui tale consulenza sia necessaria.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Accuratezza dei risultati",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Sebbene ci impegniamo a offrire strumenti utili e affidabili, non possiamo garantire che ogni operazione produca un risultato completo, accurato o adatto a ogni file o situazione. Verificate sempre i file elaborati prima di farvi affidamento.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Conservazione dei file originali",
        blocks: [
          {
            type: "paragraph",
            content: [
              "È vostra responsabilità conservare copie di backup dei file originali. Non eliminate un file originale e non considerate un file risultante come unica copia finché non avete verificato che il risultato sia corretto e utilizzabile.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "La vostra responsabilità",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Siete responsabili dei file che scegliete di elaborare, dei diritti che detenete su tali file e del modo in cui utilizzate o distribuite i risultati ottenuti. Assicuratevi che il vostro utilizzo sia conforme alle leggi applicabili e a tutti gli obblighi relativi ai vostri contenuti.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Servizi di terze parti",
        blocks: [
          {
            type: "paragraph",
            content: [
              "I riferimenti o i collegamenti a prodotti e servizi di terze parti sono forniti per comodità. Non implicano necessariamente un'approvazione o una raccomandazione e la loro disponibilità e le relative condizioni possono cambiare.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Nessuna consulenza professionale",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile non fornisce consulenza legale, finanziaria, medica o altri tipi di consulenza professionale regolamentata. Rivolgetevi a un professionista qualificato quando avete bisogno di una consulenza specifica per la vostra situazione.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Contatti",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Per domande relative alla presente esclusione di responsabilità, potete contattarci all'indirizzo ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ".",
            ],
          },
        ],
      },
    ],
  },
};
