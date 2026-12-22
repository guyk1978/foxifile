import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Ridimensionare immagini online",
    "intro":  "Ridimensiona una o più immagini direttamente nel browser. Imposta dimensioni esatte in pixel oppure una percentuale, scegli il formato di output e scarica le immagini.",
    "sections":  [
                     {
                         "heading":  "Come ridimensionare",
                         "bullets":  [
                                         "Aggiungi una o più immagini all’area di lavoro.",
                                         "Imposta larghezza e altezza in pixel oppure scegli una percentuale.",
                                         "Mantieni le proporzioni originali per evitare distorsioni.",
                                         "Scegli WebP, JPEG o PNG e regola la qualità per WebP o JPEG.",
                                         "Scarica i risultati singolarmente o insieme in un archivio ZIP."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "WebP e JPEG consentono di regolare la qualità. PNG viene esportato senza un’impostazione di qualità. Quando converti un’immagine trasparente in JPEG, le aree trasparenti diventano bianche."
                                        ],
                         "heading":  "Formati e qualità"
                     },
                     {
                         "paragraphs":  [
                                            "Ogni dimensione deve essere compresa tra 1 e 32.767 pixel e l’immagine non può superare 100 milioni di pixel. Il supporto HEIC e HEIF dipende dal browser. Le immagini vengono elaborate localmente nel browser e non vengono caricate."
                                        ],
                         "heading":  "Limiti e privacy"
                     }
                 ]
};

export default content;
