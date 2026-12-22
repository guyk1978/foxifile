import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertir MP4 en MP3 en ligne",
    "intro":  "Extrayez l\u0027audio de vidéos MP4 et enregistrez-le au format MP3. Convertissez une vidéo à la fois ou traitez plusieurs fichiers directement dans votre navigateur.",
    "sections":  [
                     {
                         "heading":  "Extraire l\u0027audio des vidéos MP4",
                         "paragraphs":  [
                                            "Le convertisseur utilise FFmpeg WebAssembly pour extraire la première piste audio d\u0027une vidéo MP4 et l\u0027encoder en MP3. Les vidéos sans piste audio compatible ne peuvent pas être converties."
                                        ]
                     },
                     {
                         "heading":  "Comment convertir MP4 en MP3",
                         "bullets":  [
                                         "Importez une ou plusieurs vidéos MP4.",
                                         "Prévisualisez la vidéo sélectionnée si nécessaire.",
                                         "Convertissez une vidéo individuellement ou choisissez de toutes les convertir.",
                                         "Téléchargez chaque fichier MP3 ou une archive ZIP pour plusieurs vidéos converties ensemble."
                                     ]
                     },
                     {
                         "heading":  "Qualité audio et limites",
                         "paragraphs":  [
                                            "L\u0027encodage MP3 utilise le réglage de qualité du convertisseur. Chaque fichier MP4 peut peser jusqu\u0027à 250 Mo. La conversion nécessite un navigateur compatible avec Web Workers et WebAssembly."
                                        ]
                     },
                     {
                         "heading":  "Conversion par lots",
                         "paragraphs":  [
                                            "Plusieurs vidéos sont converties successivement. Lorsque plusieurs vidéos sont traitées ensemble, les fichiers MP3 réussis sont regroupés dans une archive ZIP. Les erreurs sont signalées pour chaque fichier."
                                        ]
                     },
                     {
                         "heading":  "Confidentialité",
                         "paragraphs":  [
                                            "Vos fichiers sont traités localement dans votre navigateur et ne sont pas téléversés. Le moteur de conversion fonctionne dans le navigateur grâce à WebAssembly."
                                        ]
                     }
                 ]
};

export default content;
