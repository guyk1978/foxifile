import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Retourner des images horizontalement ou verticalement",
    "intro":  "Retournez vos images horizontalement, verticalement ou dans les deux sens. Prévisualisez le résultat, choisissez PNG ou JPEG et téléchargez les images séparément ou dans une archive ZIP.",
    "sections":  [
                     {
                         "heading":  "Choisir le sens du retournement",
                         "bullets":  [
                                         "Retournez horizontalement pour créer une image miroir de gauche à droite.",
                                         "Retournez verticalement pour inverser l’image de haut en bas.",
                                         "Retournez dans les deux sens pour appliquer les deux transformations simultanément."
                                     ]
                     },
                     {
                         "heading":  "Prévisualiser et exporter vos images",
                         "paragraphs":  [
                                            "Ajoutez une ou plusieurs images et sélectionnez celle que vous souhaitez modifier. Choisissez un sens de retournement et consultez le résultat dans l’aperçu. Vous pouvez modifier ce choix avant l’exportation.",
                                            "Exportez le résultat au format PNG ou JPEG. Pour le JPEG, vous pouvez régler la qualité. Téléchargez chaque image individuellement ou regroupez plusieurs résultats dans une archive ZIP."
                                        ]
                     },
                     {
                         "heading":  "Traitement privé dans votre navigateur",
                         "paragraphs":  [
                                            "Vos images sont traitées localement dans votre navigateur et ne sont pas envoyées sur un serveur. Vous pouvez ajouter plusieurs images, y compris les fichiers HEIC et HEIF compatibles."
                                        ]
                     }
                 ]
};

export default content;
