import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Déverrouiller un PDF protégé par mot de passe",
    "intro":  "Supprimez la protection par mot de passe d’un PDF si vous connaissez son mot de passe, puis téléchargez une copie déverrouillée. Le fichier d’origine n’est pas remplacé.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Déverrouille un PDF protégé à l’aide du mot de passe fourni.",
                                            "Crée une copie PDF distincte à télécharger, avec la marque FoxiFile ajoutée."
                                        ],
                         "heading":  "Fonctionnement de l’outil"
                     },
                     {
                         "paragraphs":  [
                                            "Ajoutez un ou plusieurs fichiers PDF.",
                                            "Saisissez le bon mot de passe pour chaque fichier. Ils sont traités séparément.",
                                            "Choisissez Déverrouiller le PDF, puis téléchargez la copie une fois le traitement terminé."
                                        ],
                         "heading":  "Comment déverrouiller un PDF"
                     },
                     {
                         "paragraphs":  [
                                            "Utile si vous êtes autorisé à accéder au PDF et que vous connaissez déjà son mot de passe."
                                        ],
                         "heading":  "À qui s’adresse cet outil"
                     },
                     {
                         "paragraphs":  [
                                            "Entrée : fichiers PDF (.pdf).",
                                            "Sortie : une copie PDF déverrouillée. La marque FoxiFile est ajoutée au document téléchargé."
                                        ],
                         "heading":  "Format pris en charge"
                     },
                     {
                         "paragraphs":  [
                                            "Vos fichiers sont traités localement dans votre navigateur et ne sont pas téléversés.",
                                            "Le fichier d’origine n’est pas écrasé ; une copie distincte est créée pour le téléchargement."
                                        ],
                         "heading":  "Confidentialité"
                     }
                 ]
};

export default content;
