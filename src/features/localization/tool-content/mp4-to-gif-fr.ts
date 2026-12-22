import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertir MP4 en GIF",
    "intro":  "Créez des GIF animés à partir de vidéos MP4 directement dans votre navigateur. Choisissez l’extrait, la fréquence d’images et la largeur de sortie.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Le convertisseur utilise FFmpeg WebAssembly dans votre navigateur. Il crée d’abord une palette de couleurs optimisée, puis l’utilise pour encoder le GIF."
                                        ],
                         "heading":  "Fonctionnement"
                     },
                     {
                         "heading":  "Personnaliser votre GIF",
                         "bullets":  [
                                         "Choisissez le début et la durée de l’extrait.",
                                         "Sélectionnez 10, 15 ou 20 images par seconde.",
                                         "Choisissez une largeur de sortie de 320, 480 ou 640 pixels."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Vous pouvez ajouter plusieurs vidéos. Elles sont traitées l’une après l’autre et les GIF créés avec succès sont regroupés dans un fichier ZIP."
                                        ],
                         "heading":  "Plusieurs fichiers"
                     },
                     {
                         "paragraphs":  [
                                            "Les fichiers sont traités localement dans votre navigateur et ne sont pas envoyés. Chaque fichier peut peser jusqu’à 250 MB. Le navigateur doit prendre en charge Web Workers et WebAssembly."
                                        ],
                         "heading":  "Confidentialité et prérequis"
                     }
                 ]
};

export default content;
