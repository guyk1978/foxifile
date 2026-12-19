import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const extractPdfPagesArticleFr: ArticleContent = {
  title: "Extraire des pages PDF en ligne – Sélectionner et enregistrer",
  description: "Extrayez gratuitement des pages PDF. Sélectionnez des pages individuelles ou des plages de pages, puis enregistrez-les dans un seul PDF ou dans des fichiers séparés au format ZIP, directement dans votre navigateur.",
  intro: "Vous avez besoin de quelques pages seulement dans un long document PDF ? FoxiFile vous permet de sélectionner des pages individuelles ou des plages de pages et d'enregistrer uniquement celles dont vous avez besoin. Vous pouvez réunir votre sélection dans un nouveau PDF ou exporter chaque page sélectionnée dans un fichier PDF distinct, regroupé dans une archive ZIP. L'extraction s'effectue directement dans votre navigateur.",
  readingTime: "8 min de lecture",
  blocks: [
    s("1. Extraire des pages PDF en ligne",
      p("Lorsque vous n'avez besoin que de quelques pages d'un long PDF, il n'est pas toujours nécessaire de partager ou de conserver le document entier. L'extraction des pages sélectionnées permet de créer un fichier distinct contenant uniquement les informations que vous souhaitez garder ou partager."),
      p("Avec l'", a("outil FoxiFile pour extraire des pages PDF", "/tools/extract-pdf-pages/"), ", vous pouvez sélectionner des pages individuelles ou saisir des plages de pages. Enregistrez votre sélection dans un seul PDF regroupé ou créez un PDF distinct pour chaque page sélectionnée, puis téléchargez tous les fichiers dans une archive ZIP.")
    ),
    s("2. Que signifie extraire des pages d'un PDF ?",
      p("Extraire des pages consiste à créer un nouveau document PDF à partir de pages sélectionnées dans un PDF existant. Cette opération ne remplace pas et ne modifie pas le document d'origine."),
      p("Par exemple, si un document contient 30 pages et que vous avez besoin des pages 2 et 5, ainsi que des pages 10 à 12, vous pouvez les sélectionner pour créer un nouveau PDF contenant uniquement ces pages. Vous pouvez également exporter chaque page sélectionnée dans son propre fichier PDF.")
    ),
    s("3. Pourquoi extraire certaines pages d'un PDF ?",
      p("Il existe de nombreuses raisons de créer un PDF plus court plutôt que d'envoyer ou de conserver un document entier."),
      l(
        ["**Partager les informations utiles :** Envoyez uniquement les pages qui contiennent les informations dont votre destinataire a besoin."],
        ["**Séparer des parties d'un document :** Créez un fichier ciblé à partir de chapitres, de formulaires ou de pages d'un rapport."],
        ["**Préparer des documents à soumettre :** Enregistrez uniquement les pages requises pour une demande ou un examen."],
        ["**Organiser vos fichiers :** Regroupez les pages associées dans un document distinct."],
        ["**Éviter les pages inutiles :** Créez un PDF plus court, plus facile à consulter et à partager."]
      )
    ),
    s("4. Comment extraire des pages PDF avec FoxiFile",
      p("Utilisez l'", a("outil FoxiFile pour extraire des pages PDF", "/tools/extract-pdf-pages/"), " afin de créer un nouveau PDF à partir des pages de votre choix."),
      l(
        ["**Ouvrez l'outil :** Accédez à la page d'extraction de pages PDF."],
        ["**Sélectionnez un PDF :** Choisissez un fichier PDF sur votre appareil."],
        ["**Examinez les pages :** L'espace de travail affiche un bouton numéroté pour chaque page."],
        ["**Choisissez les pages :** Sélectionnez les pages une par une ou saisissez des numéros et des plages."],
        ["**Choisissez le mode d'exportation :** Regroupez les pages sélectionnées dans un seul PDF ou créez des fichiers PDF séparés."],
        ["**Extrayez et téléchargez :** Lancez le processus et enregistrez le PDF obtenu ou l'archive ZIP."]
      ),
      p("Lorsqu'un PDF est chargé, toutes les pages sont sélectionnées par défaut. Vous pouvez modifier cette sélection avant de lancer l'extraction.")
    ),
    s("5. Sélectionner des pages individuelles ou des plages",
      p("Vous pouvez choisir les pages directement dans la grille de sélection. Sélectionnez une page pour l'inclure, ou sélectionnez-la à nouveau pour la retirer de votre sélection."),
      p("Vous pouvez également saisir des numéros de page et des plages croissantes dans le champ prévu à cet effet. Séparez les entrées par des virgules. Par exemple :"),
      p("1, 3, 5-8, 12"),
      p("Cet exemple sélectionne les pages 1, 3, 5, 6, 7, 8 et 12. La numérotation commence à 1 et chaque numéro doit correspondre à une page du document. Les doublons sont automatiquement supprimés."),
      p("L'outil propose également des commandes pour sélectionner toutes les pages ou désélectionner l'ensemble. Les pages sélectionnées sont classées par ordre croissant, conformément à leur ordre d'origine dans le document.")
    ),
    s("6. Choisir comment enregistrer les pages extraites",
      p("FoxiFile propose deux façons d'exporter les pages que vous avez sélectionnées."),
      p("**Option 1 : Enregistrer les pages sélectionnées dans un seul PDF**"),
      p("Cette option regroupe toutes les pages sélectionnées dans un nouveau fichier PDF. Elle est utile lorsque vous souhaitez obtenir un document plus court contenant plusieurs pages du fichier d'origine."),
      p("**Option 2 : Enregistrer chaque page sélectionnée séparément**"),
      p("Cette option crée un fichier PDF pour chaque page sélectionnée et regroupe les fichiers dans une archive ZIP. Par exemple, la sélection des pages 2, 5 et 8 crée trois fichiers PDF distincts dans l'archive ZIP."),
      p("Choisissez le mode d'exportation qui correspond le mieux à la manière dont vous souhaitez organiser, partager ou utiliser le contenu extrait.")
    ),
    s("7. Extraire des pages PDF sans téléverser le fichier",
      p("FoxiFile traite le PDF directement dans votre navigateur. L'outil lit le fichier depuis votre appareil et utilise le traitement PDF dans le navigateur pour créer les documents extraits. Votre PDF n'est pas envoyé à un serveur FoxiFile pour effectuer l'extraction."),
      p("Le PDF ou l'archive ZIP obtenue est préparé dans le navigateur, puis téléchargé sur votre appareil. Vous pouvez ainsi extraire des pages sans envoyer votre document à un service distant de traitement PDF.")
    ),
    s("8. Dans quels cas l'extraction de pages PDF est-elle utile ?",
      p("L'extraction de pages sélectionnées peut faciliter de nombreuses tâches documentaires du quotidien et professionnelles."),
      l(
        ["**Rapports professionnels :** Partagez uniquement les pages utiles à un projet ou à une discussion."],
        ["**Études :** Enregistrez des exercices, des supports de lecture ou des chapitres précis."],
        ["**Factures et dossiers :** Créez un fichier distinct contenant les pages nécessaires à une tâche donnée."],
        ["**Demandes et formulaires :** Extrayez les pages requises pour un dossier."],
        ["**Contrats et accords :** Préparez certaines pages pour les examiner ou les consulter."],
        ["**Documents personnels :** Conservez les pages importantes ensemble sans dupliquer le document entier."]
      )
    ),
    s("9. Conseils pour extraire correctement des pages PDF",
      p("Une vérification rapide de votre sélection permet de vous assurer que le nouveau fichier contient toutes les pages dont vous avez besoin."),
      l(
        ["**Vérifiez les numéros de page :** La numérotation commence à 1 et suit l'ordre des pages dans le PDF."],
        ["**Utilisez des plages pour les pages consécutives :** Saisissez 4-9 au lieu de sélectionner chaque page séparément."],
        ["**Combinez plusieurs sélections :** Utilisez des virgules pour saisir des valeurs comme 1, 4-6, 10."],
        ["**Vérifiez le mode d'exportation :** Choisissez entre un PDF regroupé et des fichiers individuels dans une archive ZIP."],
        ["**Conservez le PDF d'origine :** L'extraction crée de nouveaux fichiers et ne remplace pas le fichier source."],
        ["**Vérifiez les pages sélectionnées :** L'outil exporte les pages dans leur ordre croissant d'origine."]
      ),
      p("La grille de sélection affiche les numéros des pages et non des aperçus des pages. Vérifiez la numérotation dans votre document d'origine lorsque vous choisissez les pages.")
    ),
    s("10. Extrayez uniquement les pages PDF dont vous avez besoin",
      p("Vous n'avez pas besoin d'un logiciel PDF complet pour ordinateur simplement pour enregistrer quelques pages d'un document. FoxiFile propose une méthode simple pour sélectionner des pages individuelles, saisir des plages et exporter le résultat."),
      p("Créez un PDF regroupé lorsque vous souhaitez obtenir un document plus court, ou choisissez l'exportation en pages séparées si vous avez besoin de fichiers individuels dans une archive ZIP. Le PDF d'origine reste inchangé."),
      p("Commencez avec l'", a("outil FoxiFile pour extraire des pages PDF", "/tools/extract-pdf-pages/"), " et enregistrez exactement les pages dont vous avez besoin.")
    )
  ],
  faqTitle: "Questions fréquentes",
  faq: [
    {
      question: "Puis-je extraire certaines pages d'un PDF ?",
      answer: ["Oui. Sélectionnez des pages individuelles dans la grille ou saisissez des numéros et des plages, par exemple 2, 4-7, 10. L'outil crée un nouveau fichier contenant votre sélection."]
    },
    {
      question: "Puis-je extraire plusieurs pages qui ne se suivent pas ?",
      answer: ["Oui. Saisissez plusieurs numéros de page séparés par des virgules. Par exemple, 1, 5, 9-11 sélectionne les pages 1, 5, 9, 10 et 11."]
    },
    {
      question: "Puis-je enregistrer les pages extraites dans des fichiers PDF séparés ?",
      answer: ["Oui. Choisissez le mode d'exportation en pages séparées. FoxiFile crée un PDF pour chaque page sélectionnée et regroupe les fichiers dans une archive ZIP."]
    },
    {
      question: "Puis-je regrouper les pages sélectionnées dans un seul PDF ?",
      answer: ["Oui. Choisissez le mode d'exportation en PDF unique pour réunir toutes les pages sélectionnées dans un nouveau document PDF."]
    },
    {
      question: "L'extraction des pages modifie-t-elle le PDF d'origine ?",
      answer: ["Non. L'outil crée de nouveaux fichiers PDF à partir de votre sélection. Il ne remplace pas et ne modifie pas le fichier d'origine sur votre appareil."]
    },
    {
      question: "Mes fichiers PDF sont-ils envoyés sur un serveur ?",
      answer: ["Non. L'extraction s'effectue dans votre navigateur. Le PDF est lu depuis votre appareil et n'est pas envoyé à un serveur FoxiFile pour extraire les pages."]
    }
  ],
  relatedTool: {
    label: "Extraire des pages PDF",
    href: "/tools/extract-pdf-pages/"
  }
};

export default extractPdfPagesArticleFr;