import type { ArticleContent } from "./types";

const passwordGeneratorArticleIT: ArticleContent = {
    "title":  "Generatore di password privato – Crea password sicure nel tuo browser",
    "description":  "Crea password casuali e robuste con un generatore privato. Scegli da 8 a 64 caratteri e genera password localmente nel browser.",
    "intro":  "Creare una password forte e unica è uno dei modi più semplici per migliorare la sicurezza dei propri account online. Una password dovrebbe essere difficile da indovinare, abbastanza lunga e diversa dalle altre password utilizzate. Il generatore privato di password di FoxiFile crea password casuali direttamente nel browser, consentendo di scegliere lunghezza e tipi di caratteri. La password viene generata localmente e non viene mai inviata a un server.",
    "readingTime":  "8 min read",
    "blocks":  [
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Un generatore di password privato crea password casuali mantenendo il processo sul dispositivo. Invece di scegliere una password autonomamente o riutilizzare una combinazione conosciuta, puoi generare una sequenza di caratteri più difficile da prevedere. Il generatore FoxiFile funziona direttamente nel browser e non invia la password a un server."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "1. Che cos\u0027è un generatore di password privato?",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Nomi, date di nascita, parole comuni e sequenze numeriche prevedibili possono essere facili da indovinare. Riutilizzare la stessa password su più siti mette a rischio anche gli altri account se uno viene compromesso. Usa una password diversa per ogni account, preferisci password più lunghe, combina diversi tipi di caratteri, evita informazioni personali e conserva le password in un gestore affidabile."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "2. Perché usare una password casuale e robusta?",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Creare una password con FoxiFile è semplice: apri lo strumento, scegli la lunghezza con il cursore, seleziona i tipi di caratteri, attiva se necessario l\u0027esclusione dei caratteri confondibili e premi Generate Password. Puoi quindi copiare la password e utilizzarla per il tuo account. Lo strumento mostra anche il numero di caratteri e un livello di robustezza stimato."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "3. Come generare una password online",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "La lunghezza è un fattore importante per la sicurezza. Una password casuale più lunga offre generalmente più combinazioni possibili ed è quindi più difficile da indovinare. FoxiFile consente di scegliere una lunghezza da 8 a 64 caratteri. Adatta la lunghezza ai requisiti del servizio e, quando possibile, preferisci una password più lunga."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "4. Scegliere la lunghezza della password",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Puoi scegliere i gruppi di caratteri inclusi: lettere maiuscole A–Z, lettere minuscole a–z, numeri 0–9 e simboli speciali, inclusi segni di punteggiatura e altri simboli. Puoi combinare i gruppi secondo i requisiti del sito. È necessario selezionare almeno un gruppo e il generatore garantisce almeno un carattere da ogni gruppo selezionato."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "5. Personalizzare i tipi di caratteri",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Alcuni caratteri si assomigliano, soprattutto con determinati caratteri tipografici o su schermi piccoli. La O maiuscola può essere confusa con lo zero, mentre la l minuscola può sembrare il numero 1. FoxiFile permette di escludere O, 0, l e 1. Questa opzione modifica l\u0027insieme di caratteri disponibile e può rendere la password più facile da leggere e inserire manualmente."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "6. Escludere i caratteri confondibili",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "FoxiFile utilizza l\u0027API del browser crypto.getRandomValues() invece della normale funzione Math.random(). Questa API fornisce valori casuali crittograficamente sicuri. Il generatore utilizza anche Rejection Sampling per evitare distorsioni nella selezione dei caratteri e successivamente li mescola in modo sicuro. La sicurezza dell\u0027account dipende anche da come conservi e utilizzi la password: usa password uniche e un gestore affidabile."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "7. Quanto è sicura la generazione delle password?",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "FoxiFile mostra uno dei quattro livelli stimati: debole, discreto, forte o molto forte. La stima dipende dalla lunghezza della password e dalla dimensione dell\u0027insieme di caratteri disponibile. Una password più lunga e un insieme più ampio aumentano le combinazioni possibili. Lo strumento calcola una stima dell\u0027entropia in bit. È una valutazione matematica dello spazio di ricerca, non una garanzia contro ogni attacco né un controllo delle password compromesse."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "8. Capire la stima della robustezza",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "FoxiFile genera le password localmente nel browser utilizzando il generatore casuale crittografico del browser. La password non viene mai inviata a un server. Il processo non richiede il caricamento di file, la creazione di un account o la fornitura di informazioni personali. Puoi copiare la password dal campo di output. Ricorda che la copia la inserisce negli appunti del dispositivo: fai attenzione sui dispositivi condivisi ed evita di incollarla in applicazioni o siti non affidabili."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "9. Generare password senza caricarle su un server",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Una password forte è particolarmente utile quando è unica per l\u0027account che protegge. Non riutilizzare la stessa password per più servizi: una violazione su un sito potrebbe mettere a rischio altri account. Genera una password casuale separata per ogni account, scegli una lunghezza supportata, combina diversi tipi di caratteri quando consentito e salvala in un gestore affidabile. Non condividere mai password tramite messaggi non protetti."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "10. Creare una password unica per ogni account",
                       "type":  "section"
                   }
               ],
    "faqTitle":  "Domande frequenti",
    "faq":  [
                {
                    "question":  "Il generatore di password FoxiFile è gratuito?",
                    "answer":  [
                                   "Sì. Puoi creare password casuali nel browser senza creare un account."
                               ]
                },
                {
                    "question":  "Le password generate vengono caricate su un server?",
                    "answer":  [
                                   "No. Le password vengono generate localmente nel browser e non vengono mai inviate a un server."
                               ]
                },
                {
                    "question":  "Quanto può essere lunga una password generata?",
                    "answer":  [
                                   "Puoi scegliere una lunghezza compresa tra 8 e 64 caratteri usando il cursore."
                               ]
                },
                {
                    "question":  "Posso generare una password con numeri e simboli?",
                    "answer":  [
                                   "Sì. Puoi selezionare lettere maiuscole, minuscole, numeri e simboli speciali, singolarmente o combinati."
                               ]
                },
                {
                    "question":  "A cosa serve l\u0027opzione per escludere i caratteri confondibili?",
                    "answer":  [
                                   "Rimuove O, zero, l minuscola e il numero 1 dall\u0027insieme di caratteri disponibile."
                               ]
                },
                {
                    "question":  "Come funziona la stima della robustezza?",
                    "answer":  [
                                   "La stima si basa sulla lunghezza e sul numero di caratteri disponibili. Calcola un valore di entropia approssimativo e non controlla le password nei database delle password violate."
                               ]
                }
            ],
    "relatedTool":  {
                        "href":  "/tools/password-generator/",
                        "label":  "Password Generator"
                    }
};

export default passwordGeneratorArticleIT;
