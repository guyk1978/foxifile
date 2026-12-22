import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertisseur de casse",
    "intro":  "Convertissez du texte entre les styles de casse courants et les formats de nommage utilisés en programmation. Choisissez un style pour actualiser automatiquement le résultat.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "L’outil prend en charge les majuscules, les minuscules, le Title Case, le Sentence case, le camelCase, le PascalCase, le snake_case, le kebab-case et le CONSTANT_CASE."
                                        ],
                         "heading":  "Formats disponibles"
                     },
                     {
                         "heading":  "Comment utiliser le convertisseur",
                         "bullets":  [
                                         "Saisissez ou collez votre texte dans la zone de saisie.",
                                         "Choisissez le format souhaité dans la liste.",
                                         "Consultez le résultat dans la zone de sortie.",
                                         "Copiez le résultat ou effacez le texte pour recommencer."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Les conversions de casse modifient les majuscules et les minuscules tout en préservant la structure du texte lorsque cela s’applique. Les formats de nommage découpent le texte en mots et les assemblent avec la capitalisation ou les séparateurs appropriés."
                                        ],
                         "heading":  "Fonctionnement des conversions"
                     },
                     {
                         "paragraphs":  [
                                            "Votre texte est traité localement dans votre navigateur et n’est pas envoyé à un serveur."
                                        ],
                         "heading":  "Confidentialité"
                     }
                 ]
};

export default content;
