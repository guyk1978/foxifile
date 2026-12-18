import type { ArticleContentDictionary } from "./types";

export const articleContentFr: ArticleContentDictionary = {
  "wifi-qr-code-not-working": {
    title: "Le QR code WiFi ne fonctionne pas ? Voici comment résoudre le problème",
    description:
      "Votre QR code WiFi ne fonctionne pas ? Découvrez comment résoudre les problèmes de lecture, de connexion, de mot de passe, de sécurité et de réseau masqué.",
    intro:
      "Un QR code WiFi devrait simplifier la connexion à un réseau sans fil : il suffit de le scanner pour se connecter sans saisir le mot de passe. Pourtant, il arrive que l'appareil photo du téléphone ne reconnaisse pas le code, que le scan fonctionne mais que la connexion échoue, ou qu'un message indique que le mot de passe est incorrect. Heureusement, la plupart de ces problèmes ont une explication simple. Ce guide présente les causes les plus fréquentes et explique comment les résoudre.",
    readingTime: "8 min de lecture",
    blocks: [
      {
        type: "section",
        heading: "1. L'appareil photo ne parvient pas à scanner le QR code WiFi",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Si l'appareil photo de votre téléphone ne reconnaît pas du tout le QR code, commencez par vérifier la qualité de l'image. Un code trop petit, flou, déformé ou mal éclairé peut être difficile à lire."
            ]
          },
          {
            type: "list",
            items: [
              ["Agrandissez le QR code. S'il est imprimé, essayez une impression plus grande."],
              ["Améliorez le contraste. Un code sombre sur un fond clair est généralement plus facile à scanner."],
              ["Évitez les reflets et l'éblouissement, surtout lorsque le code est affiché sur un écran."],
              ["Assurez-vous que le code entier est visible, y compris la marge blanche qui l'entoure."],
              ["Nettoyez l'objectif de l'appareil photo et tenez le téléphone immobile."],
              ["Essayez l'application appareil photo intégrée ou une autre méthode de lecture compatible avec votre appareil."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Si le QR code est affiché sur le téléphone que vous utilisez pour le scanner, ouvrez l'image sur un autre appareil ou utilisez un lecteur QR permettant d'importer une image."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "2. Le QR code est scanné, mais le téléphone ne se connecte pas",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Un scan réussi ne signifie pas nécessairement que le téléphone est connecté au réseau. Le QR code contient les informations du réseau, mais l'appareil doit encore trouver le bon réseau WiFi et vérifier les identifiants."
            ]
          },
          {
            type: "list",
            items: [
              ["Vérifiez que le routeur est allumé et que le réseau WiFi est disponible."],
              ["Rapprochez-vous du routeur et réessayez."],
              ["Vérifiez que le nom du réseau affiché sur le téléphone correspond bien au réseau souhaité."],
              ["Vérifiez si le routeur a atteint sa limite de connexions ou si des restrictions d'accès sont activées."],
              ["Désactivez puis réactivez le WiFi du téléphone, puis scannez à nouveau le code."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Si d'autres appareils ne parviennent pas non plus à se connecter, le problème vient peut-être du routeur ou du service Internet plutôt que du QR code."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "3. Le QR code WiFi indique que le mot de passe est incorrect",
        blocks: [
          {
            type: "paragraph",
            content: [
              "C'est l'une des raisons les plus fréquentes d'un échec de connexion avec un QR code. Le code peut contenir un ancien mot de passe, une faute de frappe ou les informations d'un autre réseau."
            ]
          },
          {
            type: "list",
            items: [
              ["Vérifiez le mot de passe WiFi actuel dans les paramètres du routeur ou auprès de l'administrateur du réseau."],
              ["Vérifiez les majuscules et les minuscules. Les mots de passe sont sensibles à la casse."],
              ["Faites attention aux caractères faciles à confondre, comme O et 0 ou l et 1."],
              ["Vérifiez si le mot de passe du routeur a été modifié après la création du QR code."],
              ["Si le nom du réseau ou le mot de passe a changé, créez un nouveau QR code."]
            ]
          },
          {
            type: "callout",
            title: "À retenir",
            content: [
              "Un QR code WiFi ne se met pas automatiquement à jour lorsque vous modifiez le mot de passe du routeur. Les personnes qui utilisent un ancien code peuvent toujours essayer de se connecter avec les anciens identifiants."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "4. Les caractères spéciaux dans le mot de passe WiFi",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Les mots de passe WiFi peuvent contenir des signes de ponctuation et des caractères spéciaux, notamment des points-virgules, des virgules, des guillemets, des barres obliques inverses et des deux-points. Ces caractères peuvent nécessiter un traitement particulier lorsqu'un mot de passe est intégré à un QR code."
            ]
          },
          {
            type: "paragraph",
            content: [
              "Si le mot de passe contient des caractères spéciaux et que le QR code a été généré incorrectement, l'appareil peut interpréter une partie du mot de passe comme un élément de formatage plutôt que comme du texte. La connexion peut alors échouer même si le mot de passe semble correct."
            ]
          },
          {
            type: "list",
            items: [
              ["Utilisez un générateur de QR codes qui encode correctement les caractères spéciaux des identifiants WiFi."],
              ["Saisissez soigneusement le mot de passe sans ajouter d'espace au début ou à la fin."],
              ["Évitez de modifier manuellement le texte encodé si vous ne connaissez pas les règles d'échappement nécessaires."],
              ["Générez un nouveau code et testez-le avec le réseau réel."]
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "5. Le réseau WiFi est masqué",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Certains routeurs sont configurés pour ne pas diffuser le nom du réseau, également appelé SSID. Dans ce cas, un appareil peut avoir du mal à rejoindre le réseau masqué si le QR code et le processus de lecture ne prennent pas en charge cette configuration."
            ]
          },
          {
            type: "list",
            items: [
              ["Vérifiez le nom exact du réseau, y compris les majuscules, les minuscules et les espaces."],
              ["Vérifiez si le routeur est configuré pour masquer son SSID."],
              ["Lors de la création du QR code, activez l'option de réseau masqué si le générateur la propose."],
              ["Si la connexion échoue toujours, essayez d'ajouter manuellement le réseau masqué dans les paramètres WiFi de l'appareil."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Masquer le nom du réseau ne remplace pas une bonne sécurité WiFi. Utilisez un mot de passe robuste et les paramètres de sécurité pris en charge par votre routeur et vos appareils."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "6. Vérifiez le type de sécurité WiFi",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Les réseaux WiFi utilisent des paramètres de sécurité qui déterminent la manière dont les appareils s'authentifient. Si le QR code indique un type de sécurité différent de celui du routeur, ou si l'appareil ne prend pas en charge cette configuration, la connexion peut échouer."
            ]
          },
          {
            type: "list",
            items: [
              ["Vérifiez le mode de sécurité configuré sur le routeur."],
              ["Assurez-vous que le QR code a été créé avec l'option de sécurité correspondante."],
              ["Vérifiez que l'appareil qui tente de se connecter prend en charge la configuration de sécurité du routeur."],
              ["Si vous gérez le routeur, consultez sa documentation avant de modifier les paramètres de sécurité."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Ne réduisez pas la sécurité de votre réseau simplement pour connecter un ancien appareil. Vérifiez d'abord si des mises à jour sont disponibles et quels modes de sécurité l'appareil prend en charge."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "7. Le QR code fonctionne sur un appareil, mais pas sur un autre",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Les téléphones et les systèmes d'exploitation peuvent gérer les QR codes WiFi de différentes manières. Un appareil peut reconnaître le code et proposer de rejoindre le réseau, tandis qu'un autre peut uniquement afficher le texte encodé ou ne pas prendre en charge la connexion automatique."
            ]
          },
          {
            type: "list",
            items: [
              ["Mettez à jour le système d'exploitation et l'application appareil photo lorsque cela est possible."],
              ["Essayez l'appareil photo intégré plutôt qu'une application tierce inconnue."],
              ["Si le scan affiche du texte au lieu d'une proposition de connexion, vérifiez si l'appareil prend en charge les actions WiFi via QR code."],
              ["Essayez de vous connecter manuellement avec le même nom de réseau et le même mot de passe."]
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "8. Créez un nouveau QR code WiFi",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Si vous avez vérifié les informations du réseau et que le code existant ne fonctionne toujours pas, créer un nouveau QR code est souvent la solution la plus simple. Veillez à utiliser le nom du réseau, le mot de passe et les paramètres de sécurité actuels."
            ]
          },
          {
            type: "list",
            items: [
              ["Ouvrez le générateur de QR codes WiFi."],
              ["Saisissez le nom exact du réseau (SSID)."],
              ["Sélectionnez le type de sécurité approprié."],
              ["Saisissez le mot de passe WiFi actuel, si le réseau en utilise un."],
              ["Activez l'option de réseau masqué si le nom du réseau n'est pas diffusé."],
              ["Générez le code et enregistrez-le dans un format net et de bonne qualité."]
            ]
          },
          {
            type: "paragraph",
            content: [
              "Vous pouvez créer un nouveau code avec le ",
              {
                type: "link",
                label: "générateur de QR codes de FoxiFile",
                href: "/tools/qr-code-generator/"
              },
              "."
            ]
          },
          {
            type: "callout",
            title: "Rappel concernant la confidentialité",
            content: [
              "Un QR code WiFi contient les informations de connexion, qui peuvent inclure le mot de passe du réseau. Traitez ce code comme un mot de passe et partagez-le uniquement avec des personnes de confiance. L'outil QR de FoxiFile génère le code dans votre navigateur ; le contenu du QR code n'est pas envoyé par le générateur."
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "9. Testez le QR code avant de l'imprimer ou de le partager",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Avant d'afficher un QR code WiFi sur une affiche, un menu, une fiche d'information destinée aux visiteurs ou un panneau, testez-le avec un téléphone qui n'est pas déjà connecté au réseau."
            ]
          },
          {
            type: "list",
            items: [
              ["Scannez le code sur la version imprimée ou sur l'image finale que vous comptez afficher."],
              ["Vérifiez que le nom du réseau est correct."],
              ["Terminez la connexion et vérifiez que l'appareil rejoint bien le réseau prévu."],
              ["Si possible, effectuez un autre test avec un appareil compatible."],
              ["Recommencez le test chaque fois que le mot de passe WiFi ou les paramètres du réseau changent."]
            ]
          }
        ]
      },
      {
        type: "section",
        heading: "10. Partagez l'accès WiFi en toute sécurité",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Toute personne capable de scanner un QR code WiFi peut potentiellement obtenir les informations de connexion qu'il contient. Évitez de publier le code d'un réseau privé dans un endroit accessible à des personnes non autorisées."
            ]
          },
          {
            type: "list",
            items: [
              ["Envisagez de créer un réseau invité distinct pour les visiteurs."],
              ["Utilisez un mot de passe robuste et changez-le s'il a été exposé."],
              ["Partagez les codes imprimés uniquement dans des lieux accessibles aux personnes concernées."],
              ["Vérifiez régulièrement les paramètres du routeur et les autorisations d'accès au réseau invité."]
            ]
          }
        ]
      }
    ],
    faqTitle: "Questions fréquentes",
    faq: [
      {
        question: "Pourquoi mon QR code WiFi est-il scanné, mais ne se connecte-t-il pas ?",
        answer: [
          "Le code peut contenir un nom de réseau incorrect, un ancien mot de passe ou un paramètre de sécurité qui ne correspond pas au routeur. Le réseau peut également être indisponible ou l'appareil peut ne pas prendre en charge la connexion automatique par QR code."
        ]
      },
      {
        question: "Un QR code WiFi cesse-t-il de fonctionner si je change le mot de passe ?",
        answer: [
          "Oui. Le code contient les identifiants saisis au moment de sa création. Si vous modifiez le mot de passe du routeur, créez et partagez un nouveau code."
        ]
      },
      {
        question: "Les caractères spéciaux peuvent-ils empêcher un QR code WiFi de fonctionner ?",
        answer: [
          "Ils peuvent provoquer des problèmes si le générateur ne les encode pas correctement. Utilisez un générateur qui gère les caractères spéciaux et testez le code créé avec votre réseau."
        ]
      },
      {
        question: "Puis-je utiliser un QR code pour un réseau WiFi masqué ?",
        answer: [
          "Souvent, oui, si le générateur prend en charge l'option de réseau masqué et si l'appareil de lecture est compatible avec le processus de connexion. Sur certains appareils, il peut être nécessaire de saisir manuellement les informations du réseau."
        ]
      },
      {
        question: "Pourquoi mon QR code fonctionne-t-il sur Android, mais pas sur iPhone, ou inversement ?",
        answer: [
          "La compatibilité peut varier selon l'appareil et le système d'exploitation. Mettez l'appareil à jour, essayez son appareil photo intégré et vérifiez s'il prend en charge la connexion WiFi automatique par QR code."
        ]
      },
      {
        question: "Est-il prudent de partager un QR code WiFi ?",
        answer: [
          "Un QR code WiFi peut révéler les identifiants du réseau aux personnes qui le scannent. Partagez-le uniquement avec les personnes concernées et envisagez un réseau invité distinct pour les visiteurs."
        ]
      }
    ],
    relatedTool: {
      label: "Créer un QR code WiFi",
      href: "/tools/qr-code-generator/"
    }
  }
};

export default articleContentFr;