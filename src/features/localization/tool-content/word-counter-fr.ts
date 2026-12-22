import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Compteur de mots",
    "intro":  "Analysez vos textes avec le comptage des mots et caractères, les statistiques des phrases et paragraphes et les estimations du temps de lecture et de parole.",
    "sections":  [
                     {
                         "heading":  "Ce que vous pouvez mesurer",
                         "bullets":  [
                                         "Mots et caractères, avec et sans espaces.",
                                         "Phrases, paragraphes et lignes.",
                                         "Temps estimé de lecture et de parole.",
                                         "Moyenne de mots par phrase et longueur moyenne des mots."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Saisissez ou collez votre texte dans l\u0027éditeur. Les statistiques se mettent à jour automatiquement.",
                                            "Utilisez Coller pour ajouter le texte du presse-papiers, Copier pour copier le texte actuel ou Effacer pour vider l\u0027éditeur."
                                        ],
                         "heading":  "Comment utiliser l\u0027outil"
                     },
                     {
                         "paragraphs":  [
                                            "Les durées sont estimées selon la longueur du texte et des vitesses moyennes configurées. La durée réelle varie selon chaque personne."
                                        ],
                         "heading":  "Comprendre les estimations"
                     },
                     {
                         "paragraphs":  [
                                            "L\u0027analyse est effectuée dans votre navigateur. Le texte n\u0027est pas envoyé à un serveur."
                                        ],
                         "heading":  "Confidentialité"
                     }
                 ]
};

export default content;
