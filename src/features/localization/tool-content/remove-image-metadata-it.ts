import type { ToolContent } from "./types";

const content: ToolContent = {
    "title": "Rimuovi i metadati dalle immagini online",
    "intro": "Rimuovi i metadati incorporati creando nuove copie delle immagini direttamente nel browser. Elabora più immagini e scaricale singolarmente o in un archivio ZIP.",
    "sections": [
        {
            "heading": "Come funziona la rimozione dei metadati",
            "paragraphs": [
                "Lo strumento ridisegna ogni immagine su un nuovo canvas ed esporta un nuovo file. In questo modo vengono rimossi i metadati incorporati che non vengono mantenuti durante l'esportazione, come le comuni informazioni EXIF."
            ]
        },
        {
            "heading": "Aggiungi ed elabora più immagini",
            "bullets": [
                "Aggiungi immagini JPEG, PNG, WebP, HEIC o HEIF.",
                "Elabora le immagini singolarmente oppure più file nella stessa sessione.",
                "Scarica ogni immagine elaborata separatamente o raccogli i risultati in un archivio ZIP."
            ]
        },
        {
            "heading": "Formati di output e qualità",
            "paragraphs": [
                "Le immagini JPEG, PNG e WebP vengono esportate nei rispettivi formati. I file HEIC e HEIF vengono convertiti in PNG. La ricodifica può modificare le dimensioni del file o alcune caratteristiche dell'immagine: conserva quindi gli originali se ti servono copie inalterate."
            ]
        },
        {
            "heading": "Elaborazione privata nel browser",
            "paragraphs": [
                "Le immagini vengono elaborate localmente nel browser e non vengono caricate. Lo strumento crea nuovi file senza inviare le tue foto a un server."
            ]
        }
    ]
};

export default content;