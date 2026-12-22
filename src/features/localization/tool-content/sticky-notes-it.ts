import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Note adesive",
  intro: "Crea, modifica e organizza note direttamente nel browser. Aggiungi immagini ed etichette, scegli colori e direzione del testo e riordina le note trascinandole.",
  sections: [
    {
      heading: "Creare e modificare note",
      paragraphs: [
        "Crea note con un titolo e del testo. Apri una nota per aggiornarne il contenuto, il titolo e gli altri dettagli.",
        "Ogni nota mostra la data di creazione e può essere modificata o eliminata."
      ]
    },
    {
      heading: "Organizzare e personalizzare",
      bullets: [
        "Scegli tra otto colori per le note.",
        "Aggiungi etichette separate da virgole per raggruppare le note correlate.",
        "Assegna un numero alla nota e cambia la direzione del testo.",
        "Trascina le note per modificarne l'ordine."
      ]
    },
    {
      heading: "Lavorare con il contenuto",
      paragraphs: [
        "Allega un'immagine a una nota oppure rimuovi quella esistente. Copia il titolo e il contenuto di una nota negli appunti."
      ]
    },
    {
      heading: "Privacy e archiviazione locale",
      paragraphs: [
        "Le note e le immagini allegate vengono salvate localmente nel browser tramite IndexedDB. Questo strumento non carica le note su un server.",
        "La cancellazione dei dati del browser o dell'archiviazione del sito può eliminare definitivamente le note salvate."
      ]
    }
  ]
};

export default content;