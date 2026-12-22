import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertir Excel en CSV",
    "intro":  "Convertissez des feuilles de calcul Excel en fichiers CSV directement dans votre navigateur. Choisissez une feuille, consultez un aperçu et téléchargez un ou plusieurs fichiers.",
    "sections":  [
                     {
                         "heading":  "Comment convertir Excel en CSV",
                         "bullets":  [
                                         "Importez un ou plusieurs classeurs XLSX ou XLS.",
                                         "Sélectionnez la feuille de calcul à convertir.",
                                         "Consultez l\u0027aperçu, qui affiche jusqu\u0027à 25 lignes et 15 colonnes.",
                                         "Convertissez la feuille sélectionnée et téléchargez le fichier CSV obtenu."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Vous pouvez traiter plusieurs fichiers Excel au cours d\u0027une même session. Lorsque plusieurs fichiers sont convertis, FoxiFile peut regrouper les fichiers CSV obtenus dans une archive ZIP. Vous pouvez également télécharger tous les fichiers terminés ensemble."
                                        ],
                         "heading":  "Convertir plusieurs fichiers"
                     },
                     {
                         "paragraphs":  [
                                            "Le convertisseur crée des fichiers CSV avec des valeurs séparées par des virgules et ajoute un BOM UTF-8 pour aider les tableurs à reconnaître l\u0027encodage du texte. Chaque feuille sélectionnée est exportée dans son propre fichier CSV."
                                        ],
                         "heading":  "Format CSV et compatibilité"
                     },
                     {
                         "paragraphs":  [
                                            "Cet outil est pratique pour transférer des données vers des bases de données, des outils de reporting, des processus de traitement de données ou des applications compatibles avec le format CSV."
                                        ],
                         "heading":  "À qui s\u0027adresse cet outil ?"
                     },
                     {
                         "heading":  "Limites et confidentialité",
                         "bullets":  [
                                         "Formats pris en charge : XLSX et XLS.",
                                         "Taille maximale : 100 Mo par fichier.",
                                         "Les fichiers sont traités localement dans votre navigateur et ne sont pas envoyés à un serveur."
                                     ]
                     }
                 ]
};

export default content;
