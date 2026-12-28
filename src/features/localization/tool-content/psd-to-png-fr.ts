import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertisseur PSD en PNG",
    "intro":  "Convertissez des fichiers PSD et PSB compatibles en images PNG dans votre navigateur. Le traitement s\u0027effectue localement sur votre appareil. L\u0027outil exporte l\u0027image aplatie, et non les calques Photoshop modifiables.",
    "sections":  [
                     {
                         "bullets":  [
                                         "Importez un fichier PSD ou PSB.",
                                         "Convertissez les données d\u0027image aplatie prises en charge.",
                                         "Téléchargez le fichier PNG."
                                     ],
                         "paragraphs":  [
                                            "Sélectionnez un fichier PSD ou PSB, lancez la conversion et téléchargez l\u0027image PNG obtenue."
                                        ],
                         "heading":  "Comment convertir un PSD en PNG"
                     },
                     {
                         "bullets":  [
                                         "Formats : PSD et PSB.",
                                         "Mode colorimétrique : RVB uniquement.",
                                         "Profondeur : 8 bits par canal.",
                                         "Taille maximale du fichier : 50 Mo.",
                                         "Taille maximale de l\u0027image : 12 millions de pixels."
                                     ],
                         "paragraphs":  [
                                            "La conversion prend en charge les fichiers RGB de 8 bits par canal, jusqu\u0027à 50 Mo, et les images jusqu\u0027à 12 millions de pixels. Certains fichiers peuvent contenir des données ou fonctions qui ne peuvent pas être converties."
                                        ],
                         "heading":  "Fichiers pris en charge et limites"
                     },
                     {
                         "paragraphs":  [
                                            "Le PNG est créé à partir des données d\u0027image aplatie disponibles. Les calques ne sont pas conservés comme calques modifiables et l\u0027outil n\u0027offre pas une compatibilité complète avec Photoshop. La transparence est conservée lorsqu\u0027elle est présente dans l\u0027image prise en charge."
                                        ],
                         "heading":  "Contenu de la conversion"
                     }
                 ]
};

export default content;
