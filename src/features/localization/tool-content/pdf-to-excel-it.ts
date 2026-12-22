import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertire tabelle PDF in Excel",
  intro: "Estrai il testo selezionabile da un PDF e organizza le righe rilevate in una cartella di lavoro Excel. Ogni pagina con righe rilevate diventa un foglio separato.",
  sections: [
    { heading: "Cosa fa questo strumento?", paragraphs: ["Legge la posizione del testo su ogni pagina del PDF, raggruppa gli elementi vicini in righe ed esporta i dati in un file XLSX."] },
    { heading: "A chi è rivolto?", paragraphs: ["È utile quando un PDF contiene testo selezionabile disposto in righe o tabelle semplici che vuoi continuare a modificare in Excel."] },
    { heading: "Come si usa?", bullets: ["Carica un singolo file PDF.", "Controlla le pagine in cui sono state rilevate righe e apri un'anteprima se necessario.", "Esporta i dati estratti in una cartella di lavoro Excel."] },
    { heading: "Formati e limitazioni", paragraphs: ["Input: PDF. Output: XLSX. Ogni pagina con righe rilevate diventa un foglio separato. Il rilevamento si basa sulla posizione del testo, quindi i layout complessi potrebbero non essere ricostruiti con precisione. I PDF scansionati senza testo selezionabile e i PDF protetti da password non sono supportati."] },
    { heading: "File e privacy", paragraphs: ["Il PDF viene elaborato localmente nel browser e non viene caricato sui server FoxiFile."] }
  ]
};

export default content;