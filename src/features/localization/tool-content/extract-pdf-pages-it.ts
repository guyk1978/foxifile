import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Estrarre pagine PDF online",
  intro: "Seleziona le pagine che ti servono da un PDF e crea un nuovo documento che contenga solo quelle pagine. Esporta la selezione in un unico PDF oppure in file PDF separati raccolti in un archivio ZIP.",
  sections: [
    {
      heading: "Cosa fa lo strumento per estrarre pagine PDF?",
      paragraphs: [
        "Questo strumento consente di selezionare pagine specifiche di un documento PDF e creare nuovi file PDF a partire dalla selezione. Puoi conservare solo le pagine che ti servono senza modificare il documento originale.",
        "Per impostazione predefinita, tutte le pagine sono selezionate. Puoi modificare la selezione pagina per pagina oppure inserire numeri e intervalli di pagine."
      ]
    },
    {
      heading: "A chi è destinato questo strumento?",
      paragraphs: [
        "È utile quando ti serve solo una parte di un documento PDF e non l'intero file."
      ],
      bullets: [
        "Studenti che raccolgono pagine specifiche dai materiali di studio.",
        "Professionisti che preparano sezioni specifiche di rapporti o documenti.",
        "Chiunque abbia bisogno di separare, condividere o organizzare pagine selezionate."
      ]
    },
    {
      heading: "Come estrarre pagine da un PDF",
      paragraphs: [
        "Aggiungi un PDF, scegli le pagine da conservare e seleziona come salvare i risultati."
      ],
      bullets: [
        "Seleziona o deseleziona singole pagine nella griglia dei numeri di pagina.",
        "Usa Select All o Deselect All per modificare rapidamente la selezione.",
        "Inserisci numeri o intervalli di pagine, ad esempio: 1, 3, 5-8, 12.",
        "Scegli un unico PDF combinato oppure file PDF separati raccolti in un archivio ZIP.",
        "Scarica il file o l'archivio generato."
      ]
    },
    {
      heading: "File supportati e opzioni di esportazione",
      paragraphs: [
        "Lo strumento accetta un documento PDF alla volta. Puoi selezionare singole pagine o intervalli crescenti all'interno del documento.",
        "Esporta tutte le pagine selezionate in un unico PDF oppure crea un PDF per ogni pagina selezionata e scaricali insieme in un archivio ZIP. Le pagine mantengono il loro ordine crescente originale."
      ]
    },
    {
      heading: "La tua privacy prima di tutto",
      paragraphs: [
        "Il PDF viene letto ed elaborato localmente nel browser. Il documento non viene caricato sul server FoxiFile per estrarre le pagine.",
        "Lo strumento crea nuovi file di output e non modifica il PDF originale. Scarica i risultati per salvarli sul tuo dispositivo."
      ]
    }
  ],
  articleLink: {
    label: "Scopri di più su come estrarre pagine da un PDF",
    href: "/articles/extract-pdf-pages-online/"
  }
};

export default content;