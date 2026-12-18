import type { ArticleContentDictionary } from "./types";

export const articleContentIt: ArticleContentDictionary = {
  "wifi-qr-code-not-working": {
    title: "Il codice QR WiFi non funziona? Ecco come risolvere",
    description:
      "Il tuo codice QR WiFi non funziona? Scopri come risolvere i problemi di scansione, connessione, password, sicurezza e reti nascoste.",
    intro:
      "Un codice QR WiFi dovrebbe rendere più semplice la connessione a una rete wireless: basta scansionarlo per collegarsi senza digitare la password. A volte, però, la fotocamera del telefono non riconosce il codice, la scansione riesce ma la connessione non parte, oppure compare un messaggio che segnala una password errata. La maggior parte di questi problemi ha una causa semplice. In questa guida scoprirai quali sono i motivi più comuni e come risolverli.",
    readingTime: "8 min di lettura",
    blocks: [
      {
        type: "section",
        heading: "1. La fotocamera non riesce a scansionare il codice QR WiFi",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Se la fotocamera del telefono non riconosce affatto il codice QR, controlla prima la qualità dell'immagine. Un codice troppo piccolo, sfocato, deformato o poco illuminato può essere difficile da leggere."
            ]
          },
          {
            type: "list",
            items: [
              ["Ingrandisci il codice QR. Se è stampato, prova a realizzare una stampa più grande."],
              ["Migliora il contrasto. In genere, un codice scuro su uno sfondo chiaro è più facile da scansionare."],
              ["Evita riflessi e abbagliamenti, soprattutto quando il codice viene mostrato su uno schermo."],
              ["Assicurati che il codice sia interamente visibile, compreso il margine bianco intorno."],
              ["Pulisci l'obiettivo della fotocamera e tieni fermo il telefono."],
              ["Prova l'app Fotocamera integrata o un altro metodo di scansione QR supportato dal dispositivo."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Se il codice QR è visualizzato sullo stesso telefono che stai usando per scansionarlo, apri l'immagine su un altro dispositivo oppure usa un lettore QR che consenta di importare un'immagine."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "2. Il codice QR viene scansionato, ma il telefono non si connette",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Una scansione riuscita non significa necessariamente che il telefono sia connesso alla rete. Il codice QR contiene le informazioni della rete, ma il dispositivo deve comunque trovare la rete WiFi corretta e verificare le credenziali."
            ]
          },
          {
            type: "list",
            items: [
              ["Controlla che il router sia acceso e che la rete WiFi sia disponibile."],
              ["Avvicinati al router e prova di nuovo."],
              ["Verifica che il nome della rete mostrato sul telefono corrisponda alla rete a cui vuoi collegarti."],
              ["Controlla se il router ha raggiunto il limite di connessioni o se sono attive restrizioni di accesso."],
              ["Disattiva e riattiva il WiFi sul telefono, quindi scansiona nuovamente il codice."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Se anche altri dispositivi non riescono a connettersi, il problema potrebbe dipendere dal router o dal servizio Internet, anziché dal codice QR."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "3. Il codice QR WiFi segnala una password errata",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Questa è una delle cause più comuni dei problemi di connessione tramite codice QR WiFi. Il codice potrebbe contenere una vecchia password, un errore di digitazione oppure le credenziali di un'altra rete."
            ]
          },
          {
            type: "list",
            items: [
              ["Controlla la password WiFi attuale nelle impostazioni del router oppure chiedila all'amministratore della rete."],
              ["Verifica le lettere maiuscole e minuscole. Le password distinguono tra maiuscole e minuscole."],
              ["Fai attenzione ai caratteri che si possono confondere facilmente, come O e 0 oppure l e 1."],
              ["Controlla se la password del router è stata modificata dopo la creazione del codice QR."],
              ["Se il nome della rete o la password sono cambiati, crea un nuovo codice QR."]
            ]
          },
          {
            type: "callout",
            title: "Da ricordare",
            content: [
              "Un codice QR WiFi non si aggiorna automaticamente quando cambi la password del router. Chi utilizza un vecchio codice potrebbe continuare a tentare la connessione con le credenziali precedenti."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "4. Caratteri speciali nella password WiFi",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Le password WiFi possono contenere segni di punteggiatura e caratteri speciali, come punti e virgola, virgole, virgolette, barre inverse e due punti. Quando una password viene inserita in un codice QR, questi caratteri potrebbero richiedere una gestione specifica."
            ]
          },
          {
            type: "paragraph",
            content: [
              "Se la password contiene caratteri speciali e il codice QR è stato generato in modo errato, il dispositivo potrebbe interpretare una parte della password come un elemento di formattazione anziché come testo. Di conseguenza, la connessione potrebbe non riuscire anche se la password sembra corretta."
            ]
          },
          {
            type: "list",
            items: [
              ["Usa un generatore di codici QR che codifichi correttamente i caratteri speciali delle credenziali WiFi."],
              ["Inserisci con attenzione la password, senza aggiungere spazi all'inizio o alla fine."],
              ["Evita di modificare manualmente il testo codificato se non conosci le regole di escape necessarie."],
              ["Genera un nuovo codice e provalo con la rete effettiva."]
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "5. La rete WiFi è nascosta",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Alcuni router sono configurati per non trasmettere il nome della rete, chiamato anche SSID. In questo caso, un dispositivo potrebbe avere difficoltà a collegarsi alla rete nascosta se il codice QR e la procedura di scansione non supportano questa configurazione."
            ]
          },
          {
            type: "list",
            items: [
              ["Controlla il nome esatto della rete, comprese lettere maiuscole, minuscole e spazi."],
              ["Verifica se il router è configurato per nascondere il proprio SSID."],
              ["Quando crei il codice QR, attiva l'opzione per la rete nascosta, se il generatore la offre."],
              ["Se la connessione continua a non funzionare, prova ad aggiungere manualmente la rete nascosta nelle impostazioni WiFi del dispositivo."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Nascondere il nome della rete non sostituisce una corretta protezione WiFi. Usa una password robusta e le impostazioni di sicurezza supportate dal router e dai dispositivi."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "6. Controlla il tipo di sicurezza WiFi",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Le reti WiFi utilizzano impostazioni di sicurezza che determinano il modo in cui i dispositivi si autenticano. Se il codice QR indica un tipo di sicurezza diverso da quello configurato sul router, oppure il dispositivo non supporta quella configurazione, la connessione potrebbe non riuscire."
            ]
          },
          {
            type: "list",
            items: [
              ["Controlla la modalità di sicurezza configurata sul router."],
              ["Assicurati che il codice QR sia stato creato selezionando l'opzione di sicurezza corrispondente."],
              ["Verifica che il dispositivo che tenta di connettersi supporti le impostazioni di sicurezza del router."],
              ["Se gestisci il router, consulta la documentazione prima di modificare le impostazioni di sicurezza."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Non ridurre la sicurezza della rete soltanto per collegare un dispositivo più vecchio. Controlla prima se sono disponibili aggiornamenti e quali modalità di sicurezza supporta il dispositivo."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "7. Il codice QR funziona su un dispositivo, ma non su un altro",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Telefoni e sistemi operativi possono gestire i codici QR WiFi in modi diversi. Un dispositivo può riconoscere il codice e proporre la connessione, mentre un altro potrebbe mostrare soltanto il testo codificato o non supportare la connessione automatica."
            ]
          },
          {
            type: "list",
            items: [
              ["Aggiorna il sistema operativo e l'app Fotocamera, quando possibile."],
              ["Prova la fotocamera integrata invece di un'app di terze parti sconosciuta."],
              ["Se la scansione mostra del testo anziché proporre la connessione, verifica se il dispositivo supporta le operazioni WiFi tramite codice QR."],
              ["Prova a connetterti manualmente utilizzando lo stesso nome della rete e la stessa password."]
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "8. Crea un nuovo codice QR WiFi",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Se hai verificato le informazioni della rete e il codice esistente continua a non funzionare, creare un nuovo codice QR è spesso la soluzione più semplice. Assicurati di utilizzare il nome della rete, la password e le impostazioni di sicurezza attuali."
            ]
          },
          {
            type: "list",
            items: [
              ["Apri un generatore di codici QR WiFi."],
              ["Inserisci il nome esatto della rete (SSID)."],
              ["Seleziona il tipo di sicurezza corretto."],
              ["Inserisci la password WiFi attuale, se la rete ne utilizza una."],
              ["Attiva l'opzione per la rete nascosta se il nome della rete non viene trasmesso."],
              ["Genera il codice e salvalo in un formato nitido e di buona qualità."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Puoi creare un nuovo codice utilizzando il ",
              {
                type: "link",
                label: "generatore di codici QR di FoxiFile",
                href: "/tools/qr-code-generator/"
              },
              "."
            ]
          },
          {
            type: "callout",
            title: "Nota sulla privacy",
            content: [
              "Un codice QR WiFi contiene le informazioni necessarie per la connessione e può includere la password della rete. Tratta il codice come una password e condividilo soltanto con persone fidate. Lo strumento QR di FoxiFile genera il codice direttamente nel browser; il contenuto del codice QR non viene caricato dal generatore."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "9. Prova il codice QR prima di stamparlo o condividerlo",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Prima di esporre un codice QR WiFi su un poster, un menu, un foglio informativo per gli ospiti o un cartello, provalo con un telefono che non sia già connesso alla rete."
            ]
          },
          {
            type: "list",
            items: [
              ["Scansiona il codice sulla stampa o sull'immagine finale che intendi utilizzare."],
              ["Verifica che venga mostrato il nome corretto della rete."],
              ["Completa la connessione e controlla che il dispositivo si colleghi davvero alla rete prevista."],
              ["Se possibile, ripeti la prova con un altro dispositivo compatibile."],
              ["Esegui nuovamente il test ogni volta che cambia la password WiFi o la configurazione della rete."]
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "10. Condividi l'accesso WiFi in modo sicuro",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Chiunque possa scansionare un codice QR WiFi potrebbe ottenere le informazioni di accesso contenute al suo interno. Evita quindi di pubblicare il codice di una rete privata in un luogo accessibile a persone non autorizzate."
            ]
          },
          {
            type: "list",
            items: [
              ["Valuta la possibilità di creare una rete ospiti separata per i visitatori."],
              ["Usa una password robusta e cambiala se è stata esposta."],
              ["Condividi i codici stampati soltanto in luoghi accessibili alle persone autorizzate."],
              ["Controlla regolarmente le impostazioni del router e i permessi di accesso alla rete ospiti."]
            ]
          }
        ]
      }
    ],
    faqTitle: "Domande frequenti",
    faq: [
      {
        question: "Perché il mio codice QR WiFi viene scansionato ma non si connette?",
        answer: [
          "Il codice potrebbe contenere un nome di rete errato, una vecchia password o un'impostazione di sicurezza diversa da quella del router. La rete potrebbe anche non essere disponibile oppure il dispositivo potrebbe non supportare la connessione automatica tramite codice QR."
        ]
      },
      {
        question: "Un codice QR WiFi smette di funzionare se cambio la password?",
        answer: [
          "Sì. Il codice contiene le credenziali inserite al momento della creazione. Se cambi la password del router, crea e condividi un nuovo codice."
        ]
      },
      {
        question: "I caratteri speciali possono impedire il funzionamento di un codice QR WiFi?",
        answer: [
          "Possono causare problemi se il generatore non li codifica correttamente. Usa un generatore che gestisca i caratteri speciali e prova il codice creato con la tua rete."
        ]
      },
      {
        question: "Posso usare un codice QR per una rete WiFi nascosta?",
        answer: [
          "Spesso sì, se il generatore supporta l'opzione per le reti nascoste e il dispositivo di scansione è compatibile con la procedura di connessione. Su alcuni dispositivi potrebbe essere necessario inserire manualmente le informazioni della rete."
        ]
      },
      {
        question: "Perché il codice QR funziona su Android ma non su iPhone, o viceversa?",
        answer: [
          "La compatibilità può variare in base al dispositivo e al sistema operativo. Aggiorna il dispositivo, prova la fotocamera integrata e verifica se supporta la connessione WiFi automatica tramite codice QR."
        ]
      },
      {
        question: "È sicuro condividere un codice QR WiFi?",
        answer: [
          "Un codice QR WiFi può rivelare le credenziali della rete a chiunque lo scansioni. Condividilo soltanto con le persone interessate e valuta l'utilizzo di una rete ospiti separata per i visitatori."
        ]
      }
    ],
    relatedTool: {
      label: "Crea un codice QR WiFi",
      href: "/tools/qr-code-generator/"
    }
  }
};

export default articleContentIt;