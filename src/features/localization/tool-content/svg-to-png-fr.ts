import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertisseur SVG en PNG",
    "intro":  "Convertissez un ou plusieurs fichiers vectoriels SVG en images PNG directement dans votre navigateur. Conservez les dimensions d’origine ou définissez une taille personnalisée, choisissez un arrière-plan transparent ou uni, prévisualisez le résultat et téléchargez les images séparément ou dans une archive ZIP.",
    "sections":  [
                     {
                         "bullets":  [
                                         "Le format d’entrée pris en charge est SVG.",
                                         "Les dimensions sont détectées à partir de width, height ou viewBox. Si elles sont indisponibles, la taille par défaut est de 512 × 512 pixels."
                                     ],
                         "paragraphs":  [
                                            "Importez ou déposez un ou plusieurs fichiers SVG. Les fichiers jusqu’à 10 Mo chacun sont acceptés et chaque fichier produit une image PNG distincte."
                                        ],
                         "heading":  "Ajouter des fichiers SVG"
                     },
                     {
                         "bullets":  [
                                         "Définissez séparément la largeur et la hauteur.",
                                         "Chaque côté peut atteindre 32 767 pixels.",
                                         "La surface maximale de sortie est de 100 millions de pixels."
                                     ],
                         "paragraphs":  [
                                            "Par défaut, chaque PNG utilise les dimensions détectées dans le SVG d’origine. Activez la taille personnalisée pour définir la largeur et la hauteur."
                                        ],
                         "heading":  "Choisir les dimensions de sortie"
                     },
                     {
                         "paragraphs":  [
                                            "Choisissez un arrière-plan transparent pour conserver la transparence, ou désactivez cette option et sélectionnez une couleur unie."
                                        ],
                         "heading":  "Définir l’arrière-plan"
                     },
                     {
                         "bullets":  [
                                         "Les téléchargements individuels conservent le nom d’origine avec l’extension .png.",
                                         "Téléchargez tous les résultats dans une archive svg-to-png.zip."
                                     ],
                         "paragraphs":  [
                                            "Le convertisseur génère des aperçus PNG et affiche les dimensions de sortie. Téléchargez chaque image séparément ou toutes les images converties ensemble."
                                        ],
                         "heading":  "Aperçu et téléchargement"
                     },
                     {
                         "bullets":  [
                                         "Vos fichiers sont traités localement dans votre navigateur et ne sont pas téléversés.",
                                         "Les très grandes dimensions peuvent dépasser les limites de taille ou de nombre de pixels."
                                     ],
                         "paragraphs":  [
                                            "Le contenu SVG est nettoyé avant le rendu. Les éléments non pris en charge, les gestionnaires d’événements, les styles et les références externes non sûres sont supprimés. Certaines fonctions SVG avancées peuvent donc apparaître différemment dans le PNG."
                                        ],
                         "heading":  "Traitement SVG et confidentialité"
                     }
                 ]
};

export default content;
