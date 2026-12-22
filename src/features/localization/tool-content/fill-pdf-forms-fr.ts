import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Comment remplir des formulaires PDF",
    "intro":  "Remplissez des formulaires PDF interactifs directement dans votre navigateur. L’outil détecte les champs compatibles, permet de saisir des informations avec un aperçu en direct et crée un PDF rempli à télécharger.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "L’outil détecte les champs interactifs d’un formulaire PDF et les affiche dans un panneau modifiable à côté de l’aperçu du document.",
                                            "Vous pouvez remplir les champs pris en charge sans imprimer le formulaire ni utiliser une autre application PDF sur ordinateur."
                                        ],
                         "heading":  "Fonctionnement de l’outil"
                     },
                     {
                         "paragraphs":  [
                                            "Remplissez des champs de texte sur une ou plusieurs lignes, des cases à cocher, des listes déroulantes, des listes à sélection multiple et des groupes de boutons radio.",
                                            "Les champs obligatoires sont signalés, tandis que les champs en lecture seule ne peuvent pas être modifiés."
                                        ],
                         "heading":  "Champs pris en charge"
                     },
                     {
                         "paragraphs":  [
                                            "L’aperçu du document se met à jour lorsque vous modifiez les valeurs. Vous pouvez parcourir les pages du PDF pour vérifier le formulaire.",
                                            "Avant de créer le fichier, l’outil vérifie que les champs obligatoires sont remplis."
                                        ],
                         "heading":  "Aperçu et validation"
                     },
                     {
                         "paragraphs":  [
                                            "Choisissez Remplir et télécharger le PDF pour créer une copie complétée. Les valeurs du formulaire sont aplaties dans le document afin de rester visibles dans les lecteurs PDF courants.",
                                            "Le fichier d’origine n’est pas remplacé. Le PDF rempli est téléchargé dans un fichier séparé."
                                        ],
                         "heading":  "Télécharger le PDF rempli"
                     },
                     {
                         "paragraphs":  [
                                            "Votre PDF est traité localement dans votre navigateur et n’est pas envoyé à un serveur.",
                                            "L’outil nécessite un PDF contenant des champs de formulaire interactifs compatibles. Un PDF ordinaire contenant uniquement des lignes imprimées ou des espaces vides n’est pas un formulaire interactif et ses champs ne peuvent pas être détectés pour le remplissage."
                                        ],
                         "heading":  "Confidentialité et limites"
                     }
                 ]
};

export default content;
