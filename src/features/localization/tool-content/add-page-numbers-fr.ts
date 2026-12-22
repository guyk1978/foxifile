import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Ajouter des numéros de page à un PDF",
    "intro":  "Ajoutez des numéros de page clairs et cohérents à toutes les pages d’un PDF directement dans votre navigateur. Choisissez leur position, personnalisez leur format et leur apparence, puis vérifiez l’aperçu avant l’enregistrement.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Cet outil ajoute un numéro à chaque page d’un document PDF. Vous pouvez choisir la position, le format, le numéro de départ, la taille de police et la couleur."
                                        ],
                         "heading":  "Que fait l’outil d’ajout de numéros de page ?"
                     },
                     {
                         "paragraphs":  [
                                            "Il est pratique pour préparer des rapports, des supports de cours, des manuels, des propositions, des contrats et d’autres documents dont la consultation est facilitée par la numérotation des pages."
                                        ],
                         "heading":  "À qui s’adresse cet outil ?"
                     },
                     {
                         "heading":  "Comment ajouter des numéros de page ?",
                         "bullets":  [
                                         "Sélectionnez un fichier PDF ou faites-le glisser dans la zone de dépôt.",
                                         "Choisissez l’une des six positions : en haut ou en bas, à gauche, au centre ou à droite.",
                                         "Sélectionnez un format de numérotation et définissez le numéro de départ.",
                                         "Réglez la taille de police et la couleur.",
                                         "Vérifiez l’aperçu et utilisez les commandes de navigation pour examiner d’autres pages.",
                                         "Appliquez la numérotation et enregistrez le nouveau PDF."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Quatre formats sont disponibles : numéro seul (1), Page N, N of total et Page N of total. Le numéro de départ peut être n’importe quel entier supérieur ou égal à 1.",
                                            "La taille de police peut être réglée de 8 à 36 et vous pouvez choisir la couleur des numéros. Les positions disponibles sont en bas à gauche, en bas au centre, en bas à droite, en haut à gauche, en haut au centre et en haut à droite.",
                                            "L’aperçu se met à jour lorsque vous modifiez les réglages. Vous pouvez parcourir les pages pour vérifier le résultat. La numérotation est appliquée à toutes les pages du document ; il n’est pas possible de sélectionner une plage de pages."
                                        ],
                         "heading":  "Formats de numérotation et apparence"
                     },
                     {
                         "paragraphs":  [
                                            "Votre PDF est traité localement dans votre navigateur et n’est pas envoyé à un serveur. Le document numéroté est enregistré dans un nouveau fichier PDF ; le fichier original reste inchangé."
                                        ],
                         "heading":  "Vos fichiers et votre confidentialité"
                     }
                 ]
};

export default content;
