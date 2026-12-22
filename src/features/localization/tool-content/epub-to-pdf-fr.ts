import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertisseur EPUB en PDF",
    "intro":  "Convertissez des livres numériques EPUB en fichiers PDF téléchargeables directement dans votre navigateur. Ajoutez plusieurs livres, convertissez-les séparément ou tous ensemble, puis téléchargez des PDF individuels ou une seule archive ZIP.",
    "sections":  [
                     {
                         "bullets":  [
                                         "Convertissez plusieurs livres EPUB au cours d\u0027une même session.",
                                         "Téléchargez chaque PDF séparément ou regroupez tous les livres convertis dans une archive ZIP.",
                                         "Prise en charge des textes hébreux et latins."
                                     ],
                         "paragraphs":  [
                                            "Le convertisseur respecte l\u0027ordre de lecture des chapitres et reconstitue leur contenu lisible au format PDF. Il prend en charge le texte, les titres, les paragraphes, les citations, les listes numérotées et à puces, ainsi que de nombreuses images intégrées. Les titres servent également à créer des signets PDF pour faciliter la navigation."
                                        ],
                         "heading":  "Fonctionnement de cet outil"
                     },
                     {
                         "heading":  "Comment convertir un EPUB en PDF",
                         "bullets":  [
                                         "Sélectionnez ou déposez un ou plusieurs fichiers EPUB dans la zone d\u0027importation.",
                                         "Convertissez un seul livre ou lancez la conversion de tous les livres de la liste.",
                                         "Téléchargez chaque PDF terminé ou récupérez tous les résultats dans une archive ZIP."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Chaque fichier EPUB doit faire 50 Mo maximum. Une limite de contenu est également appliquée afin de maîtriser le traitement. Les mises en page complexes et les ressources non prises en charge peuvent être simplifiées ou ignorées. La mise en page du PDF est reconstruite et peut donc différer de l\u0027apparence originale de l\u0027EPUB."
                                        ],
                         "heading":  "Limites des fichiers et mise en page"
                     },
                     {
                         "paragraphs":  [
                                            "Vos fichiers sont traités localement dans votre navigateur et ne sont pas envoyés vers un serveur. Sélectionnez les fichiers EPUB à convertir, puis téléchargez les PDF obtenus sur votre appareil."
                                        ],
                         "heading":  "Confidentialité"
                     }
                 ]
};

export default content;
