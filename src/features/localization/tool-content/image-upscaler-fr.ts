import type { ToolContent } from "./types";

export default {
    "title":  "À propos de l’agrandisseur d’images",
    "intro":  "Agrandissez vos images jusqu’à 4 fois grâce à un modèle d’IA exécuté directement dans votre navigateur. Le traitement est local et vous pouvez choisir le format de sortie.",
    "articleLink":  {
                        "href":  "/articles/how-to-upscale-an-image/",
                        "label":  "Lire le guide complet sur l’agrandissement d’images"
                    },
    "sections":  [
                     {
                         "paragraphs":  [
                                            "L’outil multiplie par quatre la largeur et la hauteur d’une image à l’aide d’un modèle d’intelligence artificielle. L’image est traitée par petites zones afin de gérer des dimensions plus importantes."
                                        ],
                         "heading":  "Que fait cet outil ?"
                     },
                     {
                         "paragraphs":  [
                                            "Il est utile lorsque vous avez besoin d’une version plus grande d’une photo, d’un visuel ou d’une autre image pour un projet, une présentation, un site web ou un usage personnel. Le résultat dépend de l’image d’origine et du modèle ; l’agrandissement ne garantit pas la récupération de détails absents de l’original."
                                        ],
                         "heading":  "À qui s’adresse cet outil ?"
                     },
                     {
                         "heading":  "Comment agrandir une image",
                         "bullets":  [
                                         "Sélectionnez ou faites glisser une ou plusieurs images dans la zone d’importation.",
                                         "Choisissez PNG, WebP ou JPEG pour chaque résultat.",
                                         "Lancez le traitement et suivez sa progression.",
                                         "Prévisualisez le résultat et téléchargez les images séparément ou tout le lot dans une archive ZIP."
                                     ]
                     },
                     {
                         "heading":  "Formats et options",
                         "bullets":  [
                                         "Entrée : formats d’image pris en charge par le navigateur, ainsi que HEIC et HEIF, convertis en PNG avant le traitement.",
                                         "Sortie : PNG, WebP ou JPEG. PNG et WebP conservent la transparence ; les zones transparentes du JPEG deviennent blanches.",
                                         "Le facteur d’agrandissement est fixe : 4×.",
                                         "L’image générée est limitée à 24 millions de pixels et à 32 767 pixels par dimension."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Les images sont traitées localement dans votre navigateur et ne sont pas envoyées à nos serveurs. Le modèle d’IA et les ressources nécessaires sont chargés depuis FoxiFile dans le navigateur. Les fichiers originaux restent sur votre appareil."
                                        ],
                         "heading":  "Votre confidentialité avant tout"
                     }
                 ]
} satisfies ToolContent;