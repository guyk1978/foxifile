import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertisseur PNG en ICO",
    "intro":  "Convertissez une ou plusieurs images PNG en fichiers d’icône ICO directement dans votre navigateur. Chaque fichier ICO contient quatre tailles : 16 × 16, 32 × 32, 48 × 48 et 256 × 256 pixels. Prévisualisez les images et téléchargez les icônes séparément ou ensemble dans une archive ZIP.",
    "sections":  [
                     {
                         "bullets":  [
                                         "Le seul format d’entrée pris en charge est PNG.",
                                         "Chaque fichier peut atteindre 50 Mo.",
                                         "Les images ne doivent pas dépasser 32 767 pixels par côté ni 100 millions de pixels au total."
                                     ],
                         "paragraphs":  [
                                            "Importez ou déposez une ou plusieurs images PNG. Chaque image est convertie en un fichier ICO distinct."
                                        ],
                         "heading":  "Ajouter des images PNG"
                     },
                     {
                         "bullets":  [
                                         "Les quatre tailles sont générées automatiquement.",
                                         "Les proportions d’origine sont conservées et l’image est centrée sur un canevas carré transparent.",
                                         "Le redimensionnement utilise un lissage d’image de haute qualité."
                                     ],
                         "paragraphs":  [
                                            "Chaque fichier ICO contient quatre images PNG intégrées de 16 × 16, 32 × 32, 48 × 48 et 256 × 256 pixels. Ces tailles couvrent les usages courants, notamment les icônes d’applications et de raccourcis Windows."
                                        ],
                         "heading":  "Créer des icônes ICO en plusieurs tailles"
                     },
                     {
                         "bullets":  [
                                         "Téléchargez chaque fichier ICO séparément.",
                                         "Téléchargez toutes les icônes converties dans une archive png-to-ico.zip.",
                                         "Les fichiers ICO générés conservent les noms des fichiers PNG d’origine."
                                     ],
                         "paragraphs":  [
                                            "Vérifiez chaque image importée et ses dimensions d’origine avant de télécharger l’icône générée."
                                        ],
                         "heading":  "Aperçu et téléchargement"
                     },
                     {
                         "bullets":  [
                                         "Seules les images PNG sont acceptées.",
                                         "L’outil crée des fichiers ICO ; il ne reconvertit pas les fichiers ICO en PNG."
                                     ],
                         "paragraphs":  [
                                            "Les images sont décodées et converties à l’aide des fonctions d’image et de canevas du navigateur. Vos fichiers sont traités localement dans votre navigateur et ne sont pas téléversés."
                                        ],
                         "heading":  "Confidentialité et traitement local"
                     }
                 ]
};

export default content;
