import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Redimensionner des images en ligne",
    "intro":  "Redimensionnez une image ou plusieurs images directement dans votre navigateur. Définissez des dimensions exactes en pixels ou un pourcentage, choisissez un format de sortie et téléchargez les fichiers.",
    "sections":  [
                     {
                         "heading":  "Comment redimensionner",
                         "bullets":  [
                                         "Ajoutez une ou plusieurs images à l’espace de travail.",
                                         "Définissez la largeur et la hauteur en pixels ou choisissez un pourcentage.",
                                         "Conservez les proportions pour éviter de déformer l’image.",
                                         "Choisissez WebP, JPEG ou PNG et réglez la qualité pour WebP ou JPEG.",
                                         "Téléchargez les résultats individuellement ou dans une archive ZIP."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "WebP et JPEG proposent un réglage de qualité. Le format PNG est exporté sans réglage de qualité. Lors d’une conversion en JPEG, les zones transparentes sont remplies en blanc."
                                        ],
                         "heading":  "Formats et qualité"
                     },
                     {
                         "paragraphs":  [
                                            "Chaque dimension doit être comprise entre 1 et 32 767 pixels et l’image ne peut pas dépasser 100 millions de pixels. La prise en charge de HEIC et HEIF dépend du navigateur. Les images sont traitées localement dans votre navigateur et ne sont pas envoyées."
                                        ],
                         "heading":  "Limites et confidentialité"
                     }
                 ]
};

export default content;
