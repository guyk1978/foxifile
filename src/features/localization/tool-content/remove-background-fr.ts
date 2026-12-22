import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Suppression d\u0027arrière-plan par IA",
    "intro":  "Supprimez l\u0027arrière-plan de vos images avec un outil d\u0027intelligence artificielle qui fonctionne dans votre navigateur. Comparez l\u0027image originale au résultat transparent, puis téléchargez le PNG final.",
    "sections":  [
                     {
                         "heading":  "À quoi sert cet outil ?",
                         "paragraphs":  [
                                            "L\u0027outil utilise un modèle d\u0027IA pour identifier le sujet principal d\u0027une image et créer un arrière-plan transparent autour de celui-ci. Le résultat est une image PNG avec transparence qui conserve les dimensions originales."
                                        ]
                     },
                     {
                         "heading":  "À qui s\u0027adresse-t-il ?",
                         "paragraphs":  [
                                            "Il est utile pour préparer des photos de produits, des portraits, des illustrations et d\u0027autres images destinées à des présentations, des sites web, des boutiques en ligne, des documents et des projets créatifs nécessitant un fond transparent."
                                        ]
                     },
                     {
                         "heading":  "Comment l\u0027utiliser ?",
                         "bullets":  [
                                         "Sélectionnez ou faites glisser une ou plusieurs images dans la zone de dépôt.",
                                         "Choisissez une image dans la galerie pour la traiter.",
                                         "Cliquez sur Supprimer l\u0027arrière-plan pour lancer le traitement IA de cette image.",
                                         "Comparez l\u0027image originale au résultat avec fond transparent.",
                                         "Téléchargez le PNG final ou toutes les images terminées dans une archive ZIP."
                                     ]
                     },
                     {
                         "heading":  "Quels formats et options sont pris en charge ?",
                         "bullets":  [
                                         "Entrée : formats d\u0027image que votre navigateur peut décoder. La zone de dépôt accepte les fichiers image ainsi que les extensions HEIC/HEIF, mais le décodage dépend du navigateur.",
                                         "Sortie : PNG avec arrière-plan transparent.",
                                         "Le résultat conserve les dimensions originales de l\u0027image.",
                                         "Plusieurs images peuvent être ajoutées à la galerie, mais la suppression de l\u0027arrière-plan est lancée séparément pour chaque image.",
                                         "Les images terminées peuvent être téléchargées individuellement ou ensemble dans une archive ZIP.",
                                         "Le modèle d\u0027IA nécessite la prise en charge de WebGPU par le navigateur. Aucun basculement automatique vers WASM n\u0027est prévu."
                                     ]
                     },
                     {
                         "heading":  "Que deviennent vos fichiers ?",
                         "paragraphs":  [
                                            "Le traitement des images s\u0027effectue localement dans votre navigateur à l\u0027aide d\u0027un modèle d\u0027IA et de WebGPU. Vos images ne sont pas envoyées sur notre serveur. Le modèle analyse une représentation de 512 × 512, puis applique son masque de transparence estimé aux dimensions originales de l\u0027image. Les résultats peuvent varier selon l\u0027image."
                                        ]
                     }
                 ],
    "articleLink":  {
                        "label":  "Lire le guide : Supprimer l\u0027arrière-plan d\u0027une image en ligne",
                        "href":  "/articles/remove-image-background-online/"
                    }
};

export default content;
