import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertir des images en ligne",
    "intro":  "Convertissez des images entre WebP, JPEG et PNG directement dans votre navigateur. Ajoutez plusieurs images et téléchargez les résultats individuellement ou dans une archive ZIP.",
    "sections":  [
                     {
                         "heading":  "Comment convertir des images",
                         "bullets":  [
                                         "Importez des images JPG, JPEG, JFIF, PNG, WebP, HEIC ou HEIF.",
                                         "Choisissez WebP, JPEG ou PNG comme format de sortie.",
                                         "Réglez la qualité pour WebP et JPEG, puis convertissez une image ou tout le lot.",
                                         "Téléchargez chaque résultat ou enregistrez toutes les images dans un fichier ZIP."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "La qualité peut être réglée pour WebP et JPEG. Le format PNG est exporté sans réglage de qualité. En JPEG, les zones transparentes sont remplacées par un fond blanc."
                                        ],
                         "heading":  "Formats et qualité"
                     },
                     {
                         "paragraphs":  [
                                            "Les images conservent leurs dimensions d\u0027origine. Chaque côté peut mesurer jusqu\u0027à 32 767 pixels, avec un maximum de 100 millions de pixels au total. Les fichiers sont traités localement et ne sont pas envoyés."
                                        ],
                         "heading":  "Dimensions et confidentialité"
                     }
                 ]
};

export default content;
