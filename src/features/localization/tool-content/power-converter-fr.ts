import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertisseur de puissance",
    "intro":  "Convertissez entre watts, kilowatts, mégawatts, chevaux-vapeur, BTU par heure et kilovoltampères.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Convertissez entre W, kW, MW, hp, BTU/h et kVA. Les unités sont classées en catégories Métrique et SI, Impériale et États-Unis, et Électrique."
                                        ],
                         "heading":  "Unités prises en charge"
                     },
                     {
                         "paragraphs":  [
                                            "Saisissez une valeur non négative et choisissez les unités source et cible. Recherchez une unité ou filtrez par catégorie. Le résultat se met à jour pendant la saisie. Inversez les unités ou copiez le résultat ou l’expression complète."
                                        ],
                         "heading":  "Comment convertir une puissance"
                     },
                     {
                         "paragraphs":  [
                                            "Le kVA mesure la puissance apparente, tandis que le kW mesure la puissance active. La conversion entre kVA et les unités de puissance active nécessite un facteur de puissance compris entre 0,01 et 1,00. Les conversions sans kVA utilisent les facteurs standards."
                                        ],
                         "heading":  "kVA et facteur de puissance"
                     },
                     {
                         "paragraphs":  [
                                            "Enregistrez une conversion avec un nom et une couleur personnalisés. Vous pouvez la renommer, modifier sa couleur, la supprimer ou recharger des conversions récentes."
                                        ],
                         "heading":  "Conversions enregistrées et historique"
                     },
                     {
                         "paragraphs":  [
                                            "Les calculs sont effectués dans votre navigateur. Les conversions et l’historique sont stockés localement avec IndexedDB et ne sont pas envoyés à FoxiFile."
                                        ],
                         "heading":  "Confidentialité et stockage local"
                     }
                 ]
};

export default content;
