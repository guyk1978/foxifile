import type { ToolContent } from "./types";

const content: ToolContent = {
    "title": "Supprimer les métadonnées des images en ligne",
    "intro": "Supprimez les métadonnées intégrées en créant de nouvelles copies de vos images dans le navigateur. Traitez plusieurs images et téléchargez-les individuellement ou dans une archive ZIP.",
    "sections": [
        {
            "heading": "Fonctionnement de la suppression des métadonnées",
            "paragraphs": [
                "L’outil redessine chaque image sur un nouveau canevas et exporte un nouveau fichier. Les métadonnées qui ne sont pas conservées lors de l’exportation sont ainsi supprimées, notamment les informations EXIF courantes."
            ]
        },
        {
            "heading": "Ajouter et traiter plusieurs images",
            "bullets": [
                "Ajoutez des images JPEG, PNG, WebP, HEIC ou HEIF.",
                "Traitez les images individuellement ou plusieurs fichiers au cours d’une même session.",
                "Téléchargez chaque image traitée séparément ou regroupez les résultats dans une archive ZIP."
            ]
        },
        {
            "heading": "Formats de sortie et qualité d’image",
            "paragraphs": [
                "Les images JPEG, PNG et WebP sont exportées dans leur format respectif. Les fichiers HEIC et HEIF sont convertis en PNG. Le réencodage peut modifier la taille du fichier ou certaines caractéristiques de l’image. Conservez donc les originaux si vous avez besoin de copies intactes."
            ]
        },
        {
            "heading": "Traitement privé dans votre navigateur",
            "paragraphs": [
                "Vos images sont traitées localement dans votre navigateur et ne sont pas envoyées sur un serveur. L’outil crée de nouveaux fichiers sans transmettre vos photos."
            ]
        }
    ]
};

export default content;