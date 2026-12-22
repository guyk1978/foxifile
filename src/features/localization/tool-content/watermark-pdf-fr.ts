import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Ajouter un filigrane aux fichiers PDF",
    "intro":  "Ajoutez un filigrane textuel à un ou plusieurs fichiers PDF. Personnalisez le texte, l’apparence et la position, choisissez les pages concernées, puis téléchargez les documents traités.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Ajoute un filigrane textuel aux pages sélectionnées de vos fichiers PDF.",
                                            "Choisissez un modèle CONFIDENTIAL, DRAFT ou APPROVED, ou saisissez votre propre texte. Le filigrane est rendu sous forme d’image puis intégré aux pages du PDF."
                                        ],
                         "heading":  "Fonctionnement de l’outil"
                     },
                     {
                         "paragraphs":  [
                                            "Ajoutez un ou plusieurs fichiers PDF. Vous pouvez déverrouiller les fichiers protégés en saisissant leur mot de passe.",
                                            "Utilisez les mêmes paramètres pour tous les fichiers ou configurez chaque fichier individuellement. Réglez le texte, la position, les coordonnées horizontale et verticale, la taille de police, l’opacité, la couleur et la rotation.",
                                            "Choisissez les pages à marquer : toutes les pages, une plage, des numéros précis, les pages paires ou impaires. Consultez l’aperçu, puis appliquez le filigrane à tous les fichiers ou uniquement au fichier actif.",
                                            "Téléchargez chaque PDF traité séparément ou regroupez les résultats dans une archive ZIP."
                                        ],
                         "heading":  "Comment ajouter un filigrane"
                     },
                     {
                         "paragraphs":  [
                                            "Utile pour identifier des documents comme confidentiels, brouillons ou approuvés, ou pour ajouter une mention personnalisée.",
                                            "L’aperçu permet de vérifier le positionnement avant le traitement. Vérifiez le PDF obtenu afin de vous assurer que le filigrane ne masque pas d’informations importantes."
                                        ],
                         "heading":  "À qui s’adresse cet outil"
                     },
                     {
                         "paragraphs":  [
                                            "Entrée : fichiers PDF, y compris les PDF protégés par mot de passe si vous fournissez le bon mot de passe.",
                                            "Sortie : fichiers PDF filigranés. Plusieurs fichiers traités peuvent également être téléchargés ensemble dans une archive ZIP."
                                        ],
                         "heading":  "Format pris en charge"
                     },
                     {
                         "paragraphs":  [
                                            "Vos fichiers sont traités localement dans votre navigateur et ne sont pas envoyés sur un serveur.",
                                            "Les fichiers originaux ne sont pas remplacés. L’outil crée de nouveaux fichiers PDF à télécharger."
                                        ],
                         "heading":  "Confidentialité"
                     }
                 ]
};

export default content;
