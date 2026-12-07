
import type { LegalContentDictionary } from "../types/legal-content";

export const legalContent: LegalContentDictionary = {
  about: {
    title: "À propos de FoxiFile",
    intro: "Des outils simples et pratiques pour travailler avec des fichiers PDF et des images.",
    blocks: [
      {
        type: "section",
        heading: "Qu’est-ce que FoxiFile ?",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile est une collection en ligne d’outils conçus pour faciliter l’accès aux opérations courantes sur les fichiers PDF et les images. L’objectif est d’offrir une expérience simple et claire qui aide chacun à effectuer ses tâches quotidiennes sur des fichiers sans complexité inutile.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Notre approche",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile privilégie les fonctionnalités pratiques, une interface claire et des outils faciles à comprendre. Nous souhaitons rendre les opérations utiles sur les fichiers accessibles grâce à un site web simple.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Qui gère FoxiFile ?",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile est exploité de manière indépendante par Guy Korenhauzer.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Questions ou commentaires",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Si vous avez une question, remarquez un problème ou souhaitez nous faire part de vos commentaires, veuillez consulter notre page ",
              {
                type: "link",
                label: "Contact",
                href: "/contact",
              },
              ".",
            ],
          },
        ],
      },
    ],
  },
  contact: {
    title: "Contact",
    intro: "Vous avez des questions, des commentaires ou besoin d’aide avec FoxiFile ?",
    blocks: [
      {
        type: "section",
        heading: "Nous contacter",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Pour toute question générale, tout problème technique, commentaire ou demande relative à la confidentialité, vous pouvez contacter le responsable du site web par e-mail.",
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Responsable du site web",
        blocks: [
          {
            type: "paragraph",
            content: ["Guy Korenhauzer"],
          },
          {
            type: "paragraph",
            content: ["FoxiFile"],
          },
        ],
      },
      {
        type: "section",
        heading: "Lorsque vous nous contactez",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Veuillez décrire clairement votre question ou votre problème. Si vous signalez un problème technique, indiquez le nom de l’outil et les étapes qui ont conduit au problème. N’envoyez pas de fichiers sensibles ni d’informations personnelles par e-mail, sauf si cela est nécessaire au traitement de votre demande.",
            ],
          },
        ],
      },
    ],
  },
  privacy: {
    title: "Politique de confidentialité",
    intro:
      "Cette politique explique comment FoxiFile peut traiter des informations lorsque vous visitez le site web ou utilisez ses services.",
    blocks: [
      {
        type: "updated",
        label: "Dernière mise à jour :",
        date: "5 novembre 2026",
      },
      {
        type: "section",
        heading: "1. Responsable du site web",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile est exploité par Guy Korenhauzer. Pour toute question concernant cette politique, vous pouvez nous écrire à ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ".",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "2. Champ d’application de cette politique",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Cette politique s’applique au site web FoxiFile et aux outils qu’il propose. Elle décrit les informations susceptibles d’être traitées lorsque vous consultez le site, utilisez ses fonctionnalités ou nous contactez.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "3. Fichiers que vous choisissez de traiter",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile propose des outils permettant de travailler avec des fichiers PDF et des images. Les fichiers que vous sélectionnez sont utilisés pour effectuer l’opération que vous demandez.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Vous ne devez pas supposer que les fichiers sont conservés de manière permanente. Leur traitement dépend de l’outil utilisé et de son mode de fonctionnement. Évitez de téléverser des fichiers contenant des informations sensibles ou confidentielles, sauf si cela est nécessaire et que vous comprenez le fonctionnement de l’outil concerné.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "4. Informations susceptibles d’être collectées",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Selon la manière dont vous utilisez le site, certaines informations peuvent être collectées ou traitées, notamment :",
            ],
          },
          {
            type: "list",
            items: [
              ["Des informations techniques, telles que le type de navigateur, le système d’exploitation, le type d’appareil et les données relatives à la connexion."],
              ["Des données d’utilisation, telles que les pages consultées, les outils utilisés et les interactions avec le site."],
              ["Les informations que vous choisissez de nous communiquer lorsque vous nous contactez, comme votre adresse e-mail et le contenu de votre message."],
              ["Les informations techniques nécessaires pour assurer la sécurité, le fonctionnement et la disponibilité du site."],
            ],
          },
          {
            type: "paragraph",
            content: [
              "Les informations effectivement traitées peuvent varier selon les fonctionnalités que vous utilisez et la configuration des services disponibles.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "5. Utilisation possible des informations",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Les informations peuvent être utilisées pour :",
            ],
          },
          {
            type: "list",
            items: [
              ["Fournir et maintenir les outils et fonctionnalités de FoxiFile."],
              ["Répondre aux questions, aux demandes d’assistance et aux commentaires."],
              ["Détecter les problèmes techniques et améliorer les performances ainsi que l’expérience utilisateur."],
              ["Protéger le site web, prévenir les utilisations abusives et assurer sa sécurité."],
              ["Comprendre comment le site est utilisé et évaluer les améliorations possibles."],
              ["Respecter les obligations légales applicables."],
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "6. Services d’analyse",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile peut intégrer des services d’analyse tiers, tels que Google Analytics, afin de comprendre comment les visiteurs utilisent le site web et d’en améliorer les fonctionnalités.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Ces services peuvent collecter des données d’utilisation et des informations techniques au moyen de cookies ou d’autres technologies similaires. L’utilisation de ces services dépendra de leur mise en place et de leur configuration sur le site.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "7. Services publicitaires",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile peut intégrer des services publicitaires tiers, tels que Google AdSense, afin d’afficher des annonces sur le site web.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Si ces services sont intégrés, les fournisseurs de publicité peuvent utiliser des cookies ou des technologies similaires pour diffuser, mesurer et personnaliser les annonces, conformément à leurs propres politiques et aux paramètres applicables.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "8. Cookies et technologies similaires",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Le site web peut utiliser des cookies et des technologies similaires pour permettre certaines fonctionnalités, mémoriser les préférences, analyser l’utilisation du site et, le cas échéant, fournir des services d’analyse ou de publicité.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Vous pouvez contrôler ou supprimer les cookies dans les paramètres de votre navigateur. La désactivation de certains cookies peut affecter le fonctionnement de certaines fonctionnalités.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Pour en savoir plus, veuillez consulter notre ",
              {
                type: "link",
                label: "Politique relative aux cookies",
                href: "/cookies",
              },
              ".",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "9. Partage des informations et prestataires de services",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile ne vend pas sciemment les informations personnelles. Des informations peuvent être communiquées à des prestataires de services tiers lorsque cela est nécessaire pour héberger, protéger, maintenir ou fournir les fonctionnalités du site web, ainsi que pour proposer des services d’analyse ou de publicité s’ils sont intégrés.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Ces prestataires peuvent traiter les informations conformément à leurs propres conditions et politiques de confidentialité. Des informations peuvent également être divulguées lorsque la loi l’exige ou lorsque cela est nécessaire pour protéger les droits, la sécurité ou le fonctionnement du site web.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "10. Traitement des informations dans d’autres pays",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Les prestataires de services utilisés par le site web peuvent exercer leurs activités dans différents pays. Par conséquent, les informations peuvent être traitées ou stockées en dehors de votre pays de résidence, sous réserve des lois applicables et des garanties pertinentes lorsqu’elles sont nécessaires.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "11. Conservation des informations",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Les informations sont conservées uniquement pendant la durée nécessaire aux finalités décrites dans cette politique, au respect des obligations légales, au règlement des litiges et à l’application des accords concernés.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Les durées de conservation peuvent varier selon le type d’information, la finalité du traitement et les exigences des prestataires de services.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "12. Vos droits en matière de confidentialité",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Selon votre lieu de résidence et la législation applicable, vous pouvez disposer de droits concernant vos données personnelles, notamment le droit d’en demander l’accès, la rectification ou la suppression, de vous opposer à certains traitements ou de retirer votre consentement lorsque le traitement repose sur celui-ci.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Pour toute question ou demande relative à la confidentialité, veuillez nous contacter à l’adresse ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ". Nous pouvons être amenés à vérifier votre identité avant de traiter certaines demandes.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "13. Vie privée des enfants",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile n’est pas destiné aux enfants n’ayant pas atteint l’âge auquel ils peuvent utiliser le service de manière autonome conformément à la législation applicable. Nous ne collectons pas sciemment de données personnelles concernant des enfants sans l’autorisation éventuellement requise par la loi. Si vous pensez qu’un enfant nous a communiqué des informations personnelles, veuillez nous contacter afin que nous puissions examiner la situation.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "14. Sécurité",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Nous prenons des mesures raisonnables pour protéger le site web et les informations traitées par son intermédiaire. Toutefois, aucune méthode de transmission ou de stockage électronique ne peut garantir une sécurité absolue.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Nous vous recommandons de ne pas envoyer d’informations sensibles ou confidentielles par e-mail ni de les inclure dans des fichiers traités, sauf si cela est nécessaire.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "15. Modifications de cette politique",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Nous pouvons mettre à jour cette politique de confidentialité de temps à autre afin de tenir compte des modifications du site web, de ses fonctionnalités ou des exigences légales. La date de la dernière mise à jour sera indiquée au début de cette page.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "16. Contact",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Si vous avez des questions, des commentaires ou des demandes concernant cette politique de confidentialité, vous pouvez nous écrire à ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ".",
            ],
          },
        ],
      },
    ],
  },
  cookies: {
    title: "Politique relative aux cookies",
    intro:
      "Cette page explique comment FoxiFile peut utiliser des cookies et des technologies similaires de stockage dans le navigateur.",
    blocks: [
      {
        type: "updated",
        label: "Dernière mise à jour :",
        date: "5 novembre 2026",
      },
      {
        type: "section",
        heading: "1. Que sont les cookies ?",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Les cookies sont de petits fichiers texte que les sites web peuvent stocker dans votre navigateur. Ils peuvent aider les sites à mémoriser les préférences, à assurer leur fonctionnement, à comprendre comment les visiteurs les utilisent et à prendre en charge la publicité.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Les technologies similaires comprennent le stockage local (local storage), le stockage de session (session storage), les pixels, les balises et d'autres identifiants basés sur le navigateur. Dans cette politique, le terme « cookies » désigne ces technologies de manière générale, sauf indication contraire.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "2. Technologies actuellement identifiées",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Le code du site web examiné pour préparer cette politique utilise le stockage local du navigateur afin de mémoriser le thème d'affichage choisi par le visiteur. Cela permet au site d'afficher le thème sélectionné, clair ou sombre, lors des visites ultérieures.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Le stockage local n'est pas un cookie HTTP traditionnel. Les données sont conservées dans le navigateur et peuvent généralement être supprimées dans ses paramètres.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Aucune intégration de Google Analytics ou de Google AdSense n'a été identifiée dans le code examiné lors de la préparation de cette politique. Toutefois, l'infrastructure d'hébergement, le comportement du navigateur et de futures intégrations peuvent impliquer des technologies supplémentaires. La configuration active du site doit donc être vérifiée avant son lancement et à chaque modification.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "3. Types de technologies susceptibles d'être utilisées",
        blocks: [
          {
            type: "subsection",
            heading: "Technologies essentielles et fonctionnelles",
            blocks: [
              {
                type: "paragraph",
                content: [
                  "Ces technologies peuvent être nécessaires au fonctionnement du site web, contribuer à sa sécurité et mémoriser des choix tels que le thème d'affichage sélectionné.",
                ],
              },
            ],
          },
          {
            type: "subsection",
            heading: "Technologies d'analyse",
            blocks: [
              {
                type: "paragraph",
                content: [
                  "Une éventuelle intégration future de Google Analytics est à l'étude. Si ce service est activé, il pourrait nous aider à comprendre comment les visiteurs utilisent le site, quelles pages et quels outils ils consultent, ainsi que les performances du site.",
                ],
              },
            ],
          },
          {
            type: "subsection",
            heading: "Technologies publicitaires",
            blocks: [
              {
                type: "paragraph",
                content: [
                  "Google AdSense pourrait être intégré à l'avenir. Si ce service est activé, il pourrait utiliser des technologies pour afficher des publicités, mesurer leurs performances, limiter la répétition des annonces et personnaliser la publicité lorsque cela est autorisé et conformément aux exigences de consentement applicables.",
                ],
              },
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "4. Vos choix",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Vous pouvez généralement contrôler ou supprimer les cookies et les données du stockage local dans les paramètres de votre navigateur. Le blocage ou la suppression de ces technologies peut affecter les préférences enregistrées ou certaines fonctionnalités du site.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Si des technologies d'analyse ou de publicité non essentielles sont introduites, FoxiFile mettra à disposition un mécanisme de consentement approprié lorsque la législation applicable ou les politiques des services l'exigent. Les informations relatives aux choix disponibles et au retrait du consentement seront communiquées lorsque ces mécanismes seront mis en place.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "5. Technologies de tiers",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Si Google Analytics ou Google AdSense est activé, ces fournisseurs peuvent utiliser leurs propres cookies ou des technologies similaires et traiter des informations conformément à leurs politiques et conditions respectives.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Les fournisseurs concernés, les finalités, les technologies et les paramètres seront décrits plus précisément lorsque ces services seront configurés.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "6. Mises à jour de cette politique",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Cette politique peut être mise à jour lorsque le site web commence à utiliser des cookies ou des technologies similaires supplémentaires, ou lorsque sa configuration change. Les visiteurs sont invités à consulter régulièrement cette page.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "7. Contact",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Pour toute question concernant cette politique relative aux cookies, vous pouvez contacter l'exploitant du site web : ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ".",
            ],
          },
          {
            type: "paragraph",
            content: ["Guy Korenhauzer — FoxiFile"],
          },
        ],
      },
    ],
  },
  terms: {
    title: "Conditions d’utilisation",
    intro: "Veuillez lire ces conditions avant d’utiliser FoxiFile.",
    blocks: [
      {
        type: "updated",
        label: "Dernière mise à jour :",
        date: "5 novembre 2026",
      },
      {
        type: "section",
        heading: "1. À propos de ces conditions",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Les présentes conditions d’utilisation régissent votre accès au site FoxiFile et à ses outils, ainsi que leur utilisation. Le site est exploité de manière indépendante par Guy Korenhauzer. En accédant à FoxiFile ou en l’utilisant, vous acceptez ces conditions. Si vous ne les acceptez pas, veuillez ne pas utiliser le site.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "2. Utilisation autorisée",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Vous pouvez utiliser FoxiFile à des fins licites et conformément aux présentes conditions. Il vous incombe de veiller à ce que votre utilisation du site respecte la législation applicable et ne porte pas atteinte aux droits d’autrui.",
            ],
          },
          {
            type: "paragraph",
            content: ["Vous ne devez pas :"],
          },
          {
            type: "list",
            items: [
              ["Utiliser le site à des fins illégales, frauduleuses ou nuisibles."],
              ["Tenter de perturber le fonctionnement du site ou sa sécurité."],
              ["Tenter d’obtenir un accès non autorisé à des systèmes ou à des données."],
              ["Utiliser des moyens automatisés pour perturber le site, le surcharger ou y accéder de manière abusive."],
              ["Téléverser, traiter ou distribuer des contenus que vous n’avez pas le droit d’utiliser."],
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "3. Vos fichiers et contenus",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Vous restez responsable des fichiers et contenus que vous choisissez d’utiliser avec FoxiFile. Vous devez disposer de tous les droits et autorisations nécessaires pour traiter ces fichiers. Il vous appartient de conserver vos propres copies des fichiers originaux et de vérifier les résultats produits par les outils.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "4. Outils et résultats",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile propose des outils permettant d’effectuer des opérations courantes sur les fichiers. Les résultats peuvent varier selon le format et l’état du fichier, les capacités du navigateur et d’autres facteurs techniques. Nous ne garantissons pas que chaque outil fonctionnera avec tous les fichiers ni qu’il produira des résultats répondant à toutes les exigences des utilisateurs.",
            ],
          },
          {
            type: "paragraph",
            content: [
              "Vous devriez vérifier le résultat avant de vous y fier, de le partager ou de supprimer le fichier original.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "5. Disponibilité et modifications",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Nous pouvons mettre à jour, modifier, suspendre ou interrompre toute partie de FoxiFile à tout moment. Nous ne garantissons ni une disponibilité ininterrompue ni l’absence permanente d’erreurs sur le site.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "6. Propriété intellectuelle",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Le nom FoxiFile, son identité visuelle, la conception du site et les contenus originaux du site sont protégés par les lois applicables en matière de propriété intellectuelle. Les présentes conditions ne vous accordent aucun droit de propriété sur ces éléments. Vous ne pouvez pas copier ni exploiter commercialement les contenus du site, sauf dans les cas autorisés par la loi ou avec une autorisation préalable.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "7. Services et liens de tiers",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Le site peut contenir des liens vers des services tiers ou proposer des intégrations avec ceux-ci. Ces services sont régis par leurs propres conditions et politiques. Nous ne sommes pas responsables des sites web, services ou contenus de tiers.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "8. Exclusion et limitation de responsabilité",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Dans la mesure permise par la législation applicable, FoxiFile est fourni « en l’état » et « selon disponibilité », sans garanties qui ne peuvent être légalement exclues. Aucune disposition des présentes conditions n’exclut ni ne limite les droits ou responsabilités qui ne peuvent être exclus ou limités en vertu de la législation applicable.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "9. Modifications des présentes conditions",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Les présentes conditions peuvent être mises à jour périodiquement. La dernière version sera publiée sur cette page avec sa date de mise à jour. Si vous continuez à utiliser FoxiFile après une mise à jour, vous reconnaissez les conditions révisées, dans la mesure permise par la législation applicable.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "10. Contact",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Vous pouvez envoyer vos questions concernant ces conditions à l’adresse ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ".",
            ],
          },
        ],
      },
    ],
  },
  disclaimer: {
    title: "Avis de non-responsabilité",
    intro: "Informations importantes concernant l’utilisation de FoxiFile et de ses outils.",
    blocks: [
      {
        type: "section",
        heading: "Informations générales",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile propose des outils en ligne permettant de travailler avec des fichiers PDF et des images. Le site web et ses outils sont fournis à des fins générales d’information et d’utilisation pratique. Ils ne remplacent pas les conseils d’un professionnel lorsqu’un tel conseil est nécessaire.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Exactitude des résultats",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Bien que nous nous efforcions de proposer des outils utiles et fiables, nous ne pouvons garantir que chaque opération produira un résultat complet, exact ou adapté à chaque fichier ou situation. Vérifiez toujours les fichiers traités avant de vous y fier.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Conservation des fichiers originaux",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Il vous incombe de conserver des copies de sauvegarde de vos fichiers originaux. Ne supprimez pas un fichier original et ne considérez pas un fichier de sortie comme votre seule copie avant d’avoir vérifié que le résultat est correct et utilisable.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Votre responsabilité",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Vous êtes responsable des fichiers que vous choisissez de traiter, des droits dont vous disposez sur ces fichiers, ainsi que de l’utilisation ou de la distribution des résultats obtenus. Veillez à ce que votre utilisation respecte la législation applicable et toutes les obligations relatives à votre contenu.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Services tiers",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Les références ou les liens vers des produits et services tiers sont fournis par commodité. Ils ne constituent pas nécessairement une approbation ou une recommandation, et leur disponibilité ainsi que leurs conditions peuvent changer.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Absence de conseils professionnels",
        blocks: [
          {
            type: "paragraph",
            content: [
              "FoxiFile ne fournit aucun conseil juridique, financier, médical ni aucun autre conseil professionnel réglementé. Consultez un professionnel qualifié lorsque vous avez besoin de conseils adaptés à votre situation.",
            ],
          },
        ],
      },
      {
        type: "section",
        heading: "Contact",
        blocks: [
          {
            type: "paragraph",
            content: [
              "Si vous avez des questions concernant cet avis de non-responsabilité, vous pouvez nous contacter à l’adresse ",
              {
                type: "link",
                label: "dgartists@gmail.com",
                href: "mailto:dgartists@gmail.com",
              },
              ".",
            ],
          },
        ],
      },
    ],
  },
};
