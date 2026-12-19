import type { ArticleContent } from "./types";

const passwordGeneratorArticleFR: ArticleContent = {
    "title":  "Générateur de mots de passe privé – Créez des mots de passe forts dans votre navigateur",
    "description":  "Créez des mots de passe aléatoires et robustes avec un générateur privé. Choisissez de 8 à 64 caractères et générez vos mots de passe localement dans le navigateur.",
    "intro":  "Créer un mot de passe fort et unique est l\u0027un des moyens les plus simples d\u0027améliorer la sécurité de vos comptes en ligne. Un mot de passe doit être difficile à deviner, suffisamment long et différent de ceux que vous utilisez ailleurs. Le générateur privé de mots de passe FoxiFile crée des mots de passe aléatoires directement dans votre navigateur. Vous choisissez la longueur et les types de caractères. Le mot de passe est généré localement et n\u0027est jamais envoyé à un serveur.",
    "readingTime":  "8 min read",
    "blocks":  [
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Un générateur privé crée des mots de passe aléatoires tout en conservant le processus sur votre appareil. Au lieu de choisir vous-même un mot de passe ou de réutiliser une combinaison connue, vous pouvez produire une suite de caractères plus difficile à prévoir. Le générateur FoxiFile fonctionne dans votre navigateur et n\u0027envoie pas le mot de passe à un serveur."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "1. Qu\u0027est-ce qu\u0027un générateur de mots de passe privé ?",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Les noms, dates de naissance, mots courants et suites de chiffres prévisibles peuvent être faciles à deviner. Réutiliser un mot de passe sur plusieurs sites expose aussi vos autres comptes si l\u0027un d\u0027eux est compromis. Utilisez un mot de passe différent pour chaque compte, privilégiez une longueur importante, combinez plusieurs types de caractères, évitez les informations personnelles et utilisez un gestionnaire de mots de passe fiable."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "2. Pourquoi utiliser un mot de passe aléatoire et fort ?",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Pour créer un mot de passe avec FoxiFile, ouvrez l\u0027outil, choisissez la longueur avec le curseur, sélectionnez les types de caractères, activez éventuellement l\u0027exclusion des caractères confus, puis cliquez sur Generate Password. Vous pouvez ensuite copier le résultat et l\u0027utiliser pour votre compte. L\u0027outil affiche également le nombre de caractères et une estimation de robustesse."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "3. Comment générer un mot de passe en ligne",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "La longueur joue un rôle important dans la sécurité. Un mot de passe aléatoire plus long offre généralement davantage de combinaisons possibles et est donc plus difficile à deviner. FoxiFile permet de choisir entre 8 et 64 caractères. Adaptez la longueur aux exigences du service et privilégiez un mot de passe plus long lorsque cela est possible."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "4. Choisir la longueur du mot de passe",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Vous pouvez choisir les groupes inclus : lettres majuscules A–Z, lettres minuscules a–z, chiffres 0–9 et symboles spéciaux, notamment des signes de ponctuation. Combinez ces groupes selon les exigences du site. Au moins un groupe doit être sélectionné et le générateur garantit la présence d\u0027au moins un caractère de chaque groupe choisi."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "5. Personnaliser les types de caractères",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Certains caractères se ressemblent, notamment avec certaines polices ou sur de petits écrans. La lettre O majuscule peut être confondue avec le zéro, et le l minuscule avec le chiffre 1. FoxiFile permet d\u0027exclure O, 0, l et 1. Cette option modifie l\u0027ensemble des caractères disponibles et facilite éventuellement la lecture et la saisie manuelle."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "6. Exclure les caractères confus",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "FoxiFile utilise l\u0027API du navigateur crypto.getRandomValues() plutôt que la fonction ordinaire Math.random(). Cette API fournit des valeurs aléatoires cryptographiquement sûres. Le générateur utilise également Rejection Sampling pour éviter les biais de sélection, puis mélange les caractères de manière sécurisée. La sécurité de votre compte dépend aussi du stockage et de l\u0027utilisation du mot de passe : privilégiez des mots de passe uniques et un gestionnaire fiable."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "7. Quel est le niveau de sécurité de la génération ?",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "FoxiFile affiche l\u0027un des quatre niveaux estimés : faible, moyen, fort ou très fort. L\u0027estimation dépend de la longueur et de la taille de l\u0027ensemble de caractères disponible. Une longueur et un ensemble plus importants augmentent le nombre de combinaisons possibles. L\u0027outil calcule une estimation d\u0027entropie en bits. Il s\u0027agit d\u0027une mesure mathématique de l\u0027espace de recherche, pas d\u0027une garantie contre toutes les attaques ni d\u0027une vérification des fuites de données."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "8. Comprendre l\u0027estimation de robustesse",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "FoxiFile génère les mots de passe localement dans votre navigateur à l\u0027aide de son générateur aléatoire cryptographique. Le mot de passe n\u0027est jamais envoyé à un serveur. Le processus ne nécessite ni téléversement de fichier, ni création de compte, ni informations personnelles. Vous pouvez copier le résultat depuis le champ prévu. La copie place toutefois le mot de passe dans le presse-papiers de votre appareil : soyez prudent sur les appareils partagés et évitez les applications ou sites non fiables."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "9. Générer des mots de passe sans les envoyer à un serveur",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Un mot de passe fort est particulièrement utile lorsqu\u0027il est unique au compte qu\u0027il protège. Ne réutilisez pas le même mot de passe sur plusieurs services : une fuite sur un site peut mettre d\u0027autres comptes en danger. Générez un mot de passe distinct pour chaque compte, choisissez une longueur acceptée, combinez les types de caractères autorisés et enregistrez-le dans un gestionnaire fiable. Ne partagez jamais vos mots de passe dans des messages non sécurisés."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "10. Créer un mot de passe unique pour chaque compte",
                       "type":  "section"
                   }
               ],
    "faqTitle":  "Questions fréquentes",
    "faq":  [
                {
                    "question":  "Le générateur de mots de passe FoxiFile est-il gratuit ?",
                    "answer":  [
                                   "Oui. Vous pouvez créer des mots de passe aléatoires dans votre navigateur sans créer de compte."
                               ]
                },
                {
                    "question":  "Les mots de passe générés sont-ils envoyés à un serveur ?",
                    "answer":  [
                                   "Non. Les mots de passe sont générés localement dans votre navigateur et ne sont jamais envoyés à un serveur."
                               ]
                },
                {
                    "question":  "Quelle longueur peut avoir un mot de passe généré ?",
                    "answer":  [
                                   "Vous pouvez choisir une longueur de 8 à 64 caractères avec le curseur."
                               ]
                },
                {
                    "question":  "Puis-je inclure des chiffres et des symboles ?",
                    "answer":  [
                                   "Oui. Vous pouvez sélectionner les majuscules, les minuscules, les chiffres et les symboles spéciaux, seuls ou combinés."
                               ]
                },
                {
                    "question":  "À quoi sert l\u0027option d\u0027exclusion des caractères confus ?",
                    "answer":  [
                                   "Elle retire O, le zéro, le l minuscule et le chiffre 1 de l\u0027ensemble de caractères disponible."
                               ]
                },
                {
                    "question":  "Comment fonctionne l\u0027estimation de robustesse ?",
                    "answer":  [
                                   "L\u0027estimation repose sur la longueur et le nombre de caractères disponibles. Elle calcule une entropie approximative et ne vérifie pas les mots de passe dans des bases de données de fuites."
                               ]
                }
            ],
    "relatedTool":  {
                        "href":  "/tools/password-generator/",
                        "label":  "Password Generator"
                    }
};

export default passwordGeneratorArticleFR;
