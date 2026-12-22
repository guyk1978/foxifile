import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertire immagini in PDF",
  intro: "Trasforma immagini JPG, JPEG e PNG in file PDF direttamente nel browser. Unisci più immagini in un unico PDF oppure scarica un PDF separato per ogni immagine.",
  sections: [
    {
      heading: "Cosa fa questo strumento?",
      paragraphs: [
        "Images to PDF converte le immagini supportate in documenti PDF. Ogni immagine viene inserita in una pagina A4 verticale separata, centrata e ridimensionata per adattarsi alla pagina mantenendo le proporzioni originali."
      ]
    },
    {
      heading: "A chi è rivolto?",
      paragraphs: [
        "È utile quando vuoi condividere foto, scansioni, schermate o altre immagini JPG e PNG come documenti PDF, oppure riunire più immagini in un unico file."
      ]
    },
    {
      heading: "Come si usa?",
      bullets: [
        "Seleziona o trascina una o più immagini JPG, JPEG o PNG.",
        "Controlla le anteprime e modifica l'ordine con i controlli per spostare le immagini in alto o in basso.",
        "Rimuovi le immagini che non vuoi includere.",
        "Scarica un PDF separato per una singola immagine oppure converti tutte le immagini selezionate in un unico PDF."
      ]
    },
    {
      heading: "Formati e limitazioni",
      paragraphs: [
        "Input: JPG, JPEG e PNG. Output: PDF. Ogni immagine diventa una pagina separata di un documento A4 verticale. Le immagini vengono centrate e adattate alla pagina mantenendo le proporzioni. Dimensioni della pagina, orientamento e margini sono fissi; non sono disponibili impostazioni di qualità, compressione o layout della pagina. Gli altri formati di immagine, inclusi HEIC e WebP, non sono supportati."
      ]
    },
    {
      heading: "File e privacy",
      paragraphs: [
        "Le immagini vengono elaborate localmente nel browser e non vengono caricate sui server di FoxiFile."
      ]
    }
  ]
};

export default content;