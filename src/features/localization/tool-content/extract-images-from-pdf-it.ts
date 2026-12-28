import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Estrarre immagini da PDF",
  intro: "Estrai gli oggetti immagine incorporati in un PDF, visualizza un’anteprima dei risultati, seleziona le immagini desiderate e scaricale come file PNG o come archivio ZIP.",
  sections: [
    {
      heading: "Estrazione delle immagini incorporate",
      paragraphs: [
        "Questo strumento cerca gli oggetti immagine incorporati in un documento PDF. Non converte intere pagine PDF in immagini.",
        "Le immagini estratte vengono ricostruite ed esportate come file PNG. Il PNG esportato può differire dalla codifica o dal formato originale dell’immagine."
      ]
    },
    {
      heading: "Anteprima e download",
      bullets: [
        "Visualizza un’anteprima delle immagini trovate nel PDF.",
        "Seleziona singole immagini oppure tutti i risultati disponibili.",
        "Scarica un’immagine come file PNG oppure raccogli le immagini selezionate in un archivio ZIP."
      ]
    },
    {
      heading: "Contenuti che potrebbero non essere estratti",
      paragraphs: [
        "Alcune rappresentazioni delle immagini nei PDF non sono supportate. Immagini in linea, maschere immagine, operatori immagine ripetuti e alcuni formati potrebbero non essere disponibili per l’estrazione.",
        "Il numero di immagini trovate può essere diverso dal numero di immagini visibili nel PDF. Alcuni contenuti visibili possono essere disegnati tramite grafica vettoriale o altri elementi PDF anziché come oggetti immagine separati."
      ]
    },
    {
      heading: "Elaborazione locale e privata",
      paragraphs: [
        "Il PDF viene elaborato localmente nel browser. Il file non viene caricato su FoxiFile."
      ]
    }
  ]
};

export default content;
