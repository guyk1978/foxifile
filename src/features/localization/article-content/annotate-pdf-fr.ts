import type { ArticleContent } from "./types";

const annotatePdfArticleFr: ArticleContent = {
  title: "Comment annoter un PDF : ajouter des surlignages, des notes et des dessins en ligne",
  description: "Découvrez comment annoter un PDF en ligne : surlignez du texte, ajoutez des notes, dessinez des flèches et enregistrez votre document annoté.",
  intro: "Annoter un PDF permet de mettre en évidence des informations importantes, d'ajouter des commentaires et de signaler des éléments directement sur les pages d'un document. Que vous révisiez un rapport, étudiiez un cours ou prépariez un document à partager, les annotations facilitent la lecture et la collaboration. Ce guide explique comment annoter un PDF en ligne à l'aide d'outils de surlignage, de notes et de dessin.",
  readingTime: "8 min de lecture",
  blocks: [
    {
      type: "section",
      heading: "Que signifie annoter un PDF ?",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Annoter un PDF consiste à ajouter des marques visuelles ou des commentaires sur les pages d'un document sans réécrire son contenu d'origine. Vous pouvez surligner des passages, ajouter des notes, tracer des lignes ou entourer des zones qui méritent votre attention."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Les annotations apparaissent par-dessus la page. Elles servent à expliquer, organiser ou mettre en évidence des informations, tout en conservant le contenu original du document."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Pourquoi annoter un PDF ?",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Les annotations rendent les documents plus faciles à comprendre et à consulter. Elles permettent de retrouver rapidement les informations essentielles et de communiquer des remarques sans modifier le texte source."
          ]
        },
        {
          type: "list",
          items: [
            ["Études : ", "surlignez les idées importantes et ajoutez des rappels dans vos supports de cours."],
            ["Travail : ", "signalez les passages à examiner dans des rapports, propositions ou documents de projet."],
            ["Révision : ", "ajoutez des commentaires et des repères visuels pour faciliter la relecture."],
            ["Collaboration : ", "préparez une copie annotée afin de partager vos observations avec d'autres personnes."]
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Comment annoter un PDF en ligne",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Avec un outil d'annotation PDF en ligne, vous pouvez ajouter des marques directement dans votre navigateur. La procédure générale est simple :"
          ]
        },
        {
          type: "list",
          items: [
            ["Ouvrez l'outil : ", { type: "link", label: "utilisez l'outil Annoter un PDF", href: "/tools/annotate-pdf/" }, " pour accéder à l'espace de travail."],
            ["Importez votre document : ", "sélectionnez le fichier PDF que vous souhaitez annoter."],
            ["Choisissez un outil : ", "sélectionnez le surligneur, les notes, le dessin à main levée, les lignes, les flèches ou les rectangles."],
            ["Ajoutez vos annotations : ", "cliquez ou faites glisser le pointeur sur la page pour placer vos marques."],
            ["Vérifiez le résultat : ", "parcourez les pages et vérifiez que vos annotations sont correctement positionnées."],
            ["Exportez le document : ", "téléchargez le PDF annoté lorsque vous avez terminé."]
          ]
        },
        {
          type: "callout",
          title: "Conseil",
          content: [
            "Conservez une copie du PDF original avant de commencer. Vous pourrez ainsi revenir au document non annoté si nécessaire."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Comment surligner du texte dans un PDF",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Le surlignage est utile pour attirer l'attention sur des phrases, des chiffres ou des passages importants. Choisissez l'outil de surlignage, sélectionnez une couleur, puis faites glisser le pointeur sur la zone à mettre en évidence."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Utilisez un nombre limité de couleurs et attribuez-leur une signification cohérente. Par exemple, une couleur peut représenter les idées principales et une autre les éléments à vérifier."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Dans cet outil, le surlignage est dessiné au-dessus de la page. Il ne sélectionne pas ni ne modifie les caractères du texte PDF d'origine."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Comment ajouter des notes et des commentaires",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Les notes permettent d'ajouter une explication, une question ou un rappel à un endroit précis du document. Sélectionnez l'outil de note, cliquez sur la page et saisissez votre texte lorsque cela vous est demandé."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Placez les notes près du passage concerné, sans masquer les informations importantes. Privilégiez des commentaires courts et précis afin que le lecteur comprenne rapidement leur objectif."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Comment dessiner, ajouter des flèches et marquer des zones importantes",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Les outils de dessin sont pratiques lorsque vous devez indiquer une relation, encadrer une zone ou attirer l'attention sur un élément visuel. Selon le besoin, vous pouvez utiliser le dessin à main levée, les lignes, les flèches ou les rectangles."
          ]
        },
        {
          type: "list",
          items: [
            ["Dessin à main levée : ", "entourez un élément ou tracez une marque libre."],
            ["Ligne : ", "séparez visuellement des zones ou soulignez un élément."],
            ["Flèche : ", "indiquez précisément une partie d'un schéma, d'une image ou d'un tableau."],
            ["Rectangle : ", "encadrez une zone pour la rendre plus visible."]
          ]
        },
        {
          type: "paragraph",
          content: [
            "Vous pouvez choisir une couleur et ajuster l'épaisseur du trait. Évitez de multiplier les marques : une annotation claire est généralement plus utile qu'une page surchargée."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Comment annoter plusieurs pages d'un PDF",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Un document PDF peut contenir plusieurs pages, et les annotations peuvent être ajoutées à différents endroits du fichier. Utilisez la navigation entre les pages pour atteindre la page souhaitée, puis choisissez l'outil adapté."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Après avoir annoté une page, passez à la suivante et répétez l'opération. Avant l'exportation, parcourez le document pour vérifier que les marques apparaissent sur les bonnes pages et ne couvrent pas de contenu essentiel."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Comment enregistrer et télécharger un PDF annoté",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Lorsque vos annotations sont terminées, utilisez la fonction d'exportation pour créer et télécharger une nouvelle version du document. L'outil intègre les marques visuelles aux pages du PDF exporté."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Dans cet outil, les annotations exportées sont intégrées sous forme de contenu image dans les pages. Elles ne sont donc pas enregistrées comme des objets d'annotation PDF indépendants et modifiables. Le texte original du document n'est pas réécrit."
          ]
        },
        {
          type: "callout",
          title: "Important",
          content: [
            "Les annotations visuelles ne constituent pas une méthode de masquage sécurisé. Ne les utilisez pas pour cacher des informations confidentielles ou sensibles : le contenu d'origine peut rester présent dans le document."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Avant de partager un PDF annoté",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Avant de partager votre document, parcourez toutes les pages et vérifiez que les annotations sont lisibles, correctement positionnées et associées aux bons passages."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Vérifiez également que le fichier exporté est bien celui que vous souhaitez envoyer. Si le document contient des informations sensibles, utilisez un véritable outil de suppression sécurisée des données plutôt que de simples marques visuelles."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Conseils pour créer des annotations PDF claires et efficaces",
      blocks: [
        {
          type: "list",
          items: [
            ["Restez cohérent : ", "utilisez les mêmes couleurs pour les mêmes types d'informations."],
            ["Soyez précis : ", "placez chaque marque près du passage qu'elle concerne."],
            ["Évitez l'encombrement : ", "ne surlignez que les éléments réellement importants."],
            ["Rédigez des notes courtes : ", "préférez une remarque claire à un long commentaire."],
            ["Vérifiez chaque page : ", "contrôlez le placement des annotations avant de télécharger le fichier."],
            ["Gardez l'original : ", "conservez une copie non annotée pour référence."]
          ]
        },
        {
          type: "paragraph",
          content: [
            "Pour protéger votre confidentialité, vérifiez également les pratiques de traitement des fichiers de l'outil que vous utilisez. Avec FoxiFile, les fichiers sont traités localement dans votre navigateur et ne sont pas téléversés."
          ]
        }
      ]
    }
  ],
  faqTitle: "Questions fréquentes",
  faq: [
    {
      question: "Comment annoter un PDF gratuitement en ligne ?",
      answer: [
        "Ouvrez ",
        { type: "link", label: "l'outil Annoter un PDF", href: "/tools/annotate-pdf/" },
        ", importez votre fichier, choisissez un outil d'annotation et ajoutez vos marques. Vous pouvez ensuite exporter et télécharger le document annoté."
      ]
    },
    {
      question: "Puis-je surligner du texte dans un PDF ?",
      answer: [
        "Oui. Un outil de surlignage permet de mettre en évidence des passages sur les pages. Dans cet outil, le surlignage est une marque visuelle superposée à la page et ne modifie pas le texte d'origine."
      ]
    },
    {
      question: "Puis-je ajouter des notes et des commentaires à un PDF ?",
      answer: [
        "Oui. Sélectionnez l'outil de note, cliquez à l'endroit souhaité et saisissez votre commentaire. Placez vos notes de manière à ne pas masquer le contenu important."
      ]
    },
    {
      question: "Les annotations restent-elles modifiables après l'exportation ?",
      answer: [
        "Avec cet outil, les annotations exportées sont intégrées aux pages sous forme d'images. Elles ne sont pas conservées comme des objets d'annotation PDF indépendants que vous pourriez modifier séparément."
      ]
    },
    {
      question: "Puis-je annoter plusieurs pages d'un même PDF ?",
      answer: [
        "Oui. Vous pouvez naviguer entre les pages, ajouter des annotations à différents endroits, puis exporter le document avec les marques intégrées aux pages correspondantes."
      ]
    },
    {
      question: "Mes fichiers PDF sont-ils téléversés sur un serveur ?",
      answer: [
        "Avec FoxiFile, les fichiers sont traités localement dans votre navigateur et ne sont pas téléversés. Évitez toutefois d'utiliser des annotations visuelles pour masquer de façon sécurisée des informations confidentielles."
      ]
    }
  ],
  relatedTool: {
    label: "Essayer l'outil Annoter un PDF",
    href: "/tools/annotate-pdf/"
  }
};

export default annotatePdfArticleFr;