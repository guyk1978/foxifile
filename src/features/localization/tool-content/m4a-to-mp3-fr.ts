import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertir M4A en MP3",
    "intro":  "Convertissez des fichiers audio M4A en MP3 directement dans votre navigateur. Écoutez l’audio original et le résultat converti avant le téléchargement.",
    "sections":  [
                     {
                         "heading":  "Comment fonctionne la conversion M4A en MP3",
                         "paragraphs":  [
                                            "Le convertisseur utilise FFmpeg WebAssembly et l’encodeur MP3 pour traiter l’audio dans votre navigateur. Ajoutez un fichier M4A, lancez la conversion et téléchargez le MP3 obtenu."
                                        ]
                     },
                     {
                         "heading":  "Convertir un ou plusieurs fichiers",
                         "bullets":  [
                                         "Convertissez les fichiers M4A individuellement et téléchargez chaque MP3 séparément.",
                                         "Les fichiers sont traités successivement et les résultats réussis sont regroupés dans une archive ZIP.",
                                         "Écoutez l’audio original et le MP3 converti."
                                     ]
                     },
                     {
                         "heading":  "Taille maximale et compatibilité du navigateur",
                         "bullets":  [
                                         "Chaque fichier source peut atteindre 250 Mo.",
                                         "Votre navigateur doit prendre en charge Web Workers et WebAssembly.",
                                         "La durée de conversion dépend de la taille du fichier, de la durée audio et des performances de l’appareil."
                                     ]
                     },
                     {
                         "heading":  "Confidentialité et traitement local",
                         "paragraphs":  [
                                            "Vos fichiers audio sont traités localement dans votre navigateur et ne sont pas envoyés à un serveur. La conversion s’effectue sur votre appareil."
                                        ]
                     }
                 ]
};

export default content;
