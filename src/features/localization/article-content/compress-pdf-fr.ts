import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const compressPdfArticleFr: ArticleContent = {
  title: "Compresser un PDF sans téléverser de fichier",
  description: "Découvrez comment compresser des fichiers PDF en ligne sans les téléverser sur un serveur. Choisissez un niveau de compression, traitez plusieurs PDF et téléchargez les résultats.",
  intro: "Les fichiers PDF volumineux peuvent compliquer l’envoi par e-mail, le partage et le stockage. FoxiFile vous permet de compresser des documents PDF directement dans votre navigateur, sans les téléverser sur un serveur FoxiFile. Ajoutez un ou plusieurs fichiers, choisissez un niveau de compression et téléchargez les résultats individuellement ou ensemble dans une archive ZIP.",
  readingTime: "8 min de lecture",
  blocks: [
    s("1. Que signifie compresser un PDF sans le téléverser ?",
      p("De nombreux services PDF en ligne demandent d’envoyer un document vers un serveur distant avant de le traiter. FoxiFile adopte une autre approche : la compression est effectuée localement dans votre navigateur et vos fichiers ne sont pas téléversés sur un serveur FoxiFile."),
      p("Cette méthode peut être utile pour les documents personnels, les fichiers professionnels, les rapports, les factures ou tout autre PDF que vous préférez conserver sur votre appareil.")
    ),
    s("2. Comment compresser un PDF en ligne avec FoxiFile",
      p("Vous pouvez utiliser l’", a("outil Compress PDF de FoxiFile", "/tools/compress-pdf/"), " en quelques étapes simples."),
      l(
        ["**Ouvrez l’outil :** accédez à la page Compress PDF de FoxiFile."],
        ["**Ajoutez vos fichiers :** sélectionnez un ou plusieurs documents PDF ou faites-les glisser dans la zone de dépôt."],
        ["**Choisissez un niveau de compression :** sélectionnez Light, Recommended ou Strong."],
        ["**Lancez la compression :** traitez vos documents dans l’espace de travail."],
        ["**Téléchargez les résultats :** enregistrez les PDF individuellement ou regroupez les résultats traités avec succès dans une archive ZIP."]
      ),
      p("L’outil affiche la taille du fichier obtenu afin que vous puissiez la comparer à celle du document d’origine.")
    ),
    s("3. Choisir le bon niveau de compression PDF",
      p("Les documents ne réagissent pas tous de la même manière à la compression. FoxiFile propose trois niveaux pour vous permettre de choisir l’approche la mieux adaptée à vos besoins."),
      l(
        ["**Light :** un profil de compression plus modéré et prudent."],
        ["**Recommended :** l’option par défaut et un bon équilibre pour les documents du quotidien."],
        ["**Strong :** un profil plus agressif lorsque la réduction de la taille du fichier est votre priorité."]
      ),
      p("Si vous ne savez pas quel niveau choisir, commencez par Recommended. Vous pouvez modifier le niveau et traiter à nouveau le fichier si nécessaire.")
    ),
    s("4. Compresser plusieurs fichiers PDF en une seule fois",
      p("Vous n’avez pas besoin de traiter chaque PDF séparément. FoxiFile vous permet d’ajouter plusieurs documents au même espace de travail et de les traiter par lot."),
      p("Vous pouvez choisir un niveau de compression pour chaque fichier. Après le traitement, téléchargez chaque résultat séparément ou regroupez les fichiers traités avec succès dans une seule archive ZIP."),
      p("La compression par lot est pratique pour préparer plusieurs documents à envoyer par e-mail, à partager ou à archiver.")
    ),
    s("5. Réduire la taille d’un PDF pour l’e-mail et le partage",
      p("Les services de messagerie et les plateformes en ligne peuvent imposer des limites à la taille des pièces jointes. Compresser un PDF avant de l’envoyer peut faciliter le partage du document."),
      l(
        ["**Pièces jointes :** essayez de réduire un PDF volumineux avant de le joindre à un message."],
        ["**Envois en ligne :** préparez des documents pour les sites Web et les formulaires en ligne."],
        ["**Applications de messagerie :** rendez les fichiers PDF plus faciles à partager."],
        ["**Stockage :** réduisez l’espace occupé par vos documents lorsque la compression le permet."]
      ),
      p("Le résultat dépend du PDF d’origine. Certains documents peuvent être nettement réduits, tandis que d’autres ne présentent qu’une faible diminution.")
    ),
    s("6. Vos fichiers PDF restent sur votre appareil",
      p("La confidentialité fait partie intégrante de l’expérience FoxiFile. Vos fichiers PDF sont traités localement dans votre navigateur et ne sont pas téléversés sur un serveur. La compression s’effectue sur votre appareil plutôt que par l’intermédiaire d’un service distant de traitement de fichiers."),
      p("Vous gardez ainsi davantage de contrôle sur vos documents lorsque vous travaillez avec des informations privées ou sensibles.")
    ),
    s("7. Que devient le PDF après la compression ?",
      p("Après la compression, FoxiFile prépare le PDF obtenu pour le téléchargement. Dans le cadre de l’expérience FoxiFile, chaque page du PDF généré comporte le texte **Created with FoxiFile · foxifile.com**, accompagné d’un lien cliquable vers ", a("foxifile.com", "https://foxifile.com/"), "."),
      p("Ce lien permet aux personnes qui consultent le document de revenir facilement sur FoxiFile et de continuer à utiliser ses outils en ligne. Cette attribution est volontairement intégrée au fichier et doit être prise en compte avant toute diffusion professionnelle du document.")
    ),
    s("8. La compression réduit-elle toujours la taille d’un PDF ?",
      p("Non. La compression ne garantit pas que chaque PDF sera plus petit. Le résultat dépend de la manière dont le document d’origine a été créé, de son contenu et des possibilités d’optimisation."),
      l(
        ["Un PDF contenant de grandes images peut offrir davantage de possibilités de réduction."],
        ["Un document déjà optimisé peut présenter une différence minime."],
        ["Certains PDF peuvent être légèrement plus volumineux après le traitement."]
      ),
      p("FoxiFile compare la taille du fichier obtenu à celle du fichier d’origine et indique si le document est devenu plus petit, plus grand ou est resté à peu près identique.")
    ),
    s("9. Pourquoi choisir FoxiFile pour compresser des PDF ?",
      p("FoxiFile associe des fonctions pratiques de compression PDF à un processus de travail dans le navigateur."),
      l(
        ["**Aucun téléversement vers un serveur :** vos PDF sont traités localement dans votre navigateur."],
        ["**Trois niveaux de compression :** choisissez Light, Recommended ou Strong."],
        ["**Plusieurs fichiers :** ajoutez et traitez plusieurs documents PDF en une seule opération."],
        ["**Téléchargements ZIP :** regroupez plusieurs résultats réussis dans une archive."],
        ["**Comparaison des tailles :** vérifiez le résultat par rapport au document d’origine."],
        ["**Aucune installation :** travaillez directement depuis votre navigateur."]
      )
    ),
    s("10. Commencez à compresser vos fichiers PDF",
      p("Que vous souhaitiez préparer un document pour un e-mail, réduire l’espace de stockage nécessaire ou traiter plusieurs PDF à la fois, FoxiFile simplifie le processus."),
      p("Choisissez vos fichiers, sélectionnez un niveau de compression et téléchargez les résultats directement sur votre appareil."),
      p("Commencez avec l’", a("outil Compress PDF de FoxiFile", "/tools/compress-pdf/"), ".")
    )
  ],
  faqTitle: "Questions fréquentes",
  faq: [
    {
      question: "Puis-je compresser un PDF sans le téléverser ?",
      answer: ["Oui. FoxiFile traite les fichiers PDF localement dans votre navigateur. Vos documents ne sont pas téléversés sur un serveur FoxiFile."]
    },
    {
      question: "L’outil Compress PDF de FoxiFile est-il gratuit ?",
      answer: ["Oui. Vous pouvez utiliser l’outil Compress PDF de FoxiFile en ligne sans installer de logiciel sur votre ordinateur."]
    },
    {
      question: "Puis-je compresser plusieurs fichiers PDF à la fois ?",
      answer: ["Oui. Ajoutez plusieurs fichiers PDF, choisissez un niveau de compression pour chacun et traitez-les par lot. Vous pouvez télécharger les résultats individuellement ou ensemble dans une archive ZIP."]
    },
    {
      question: "Quel niveau de compression dois-je choisir ?",
      answer: ["Recommended constitue un bon point de départ pour les documents courants. Choisissez Light pour une approche plus prudente ou Strong si vous souhaitez essayer un profil de compression plus agressif."]
    },
    {
      question: "La compression réduira-t-elle toujours la taille de mon PDF ?",
      answer: ["Non. Certains PDF deviennent plus petits, tandis que d’autres peuvent conserver une taille similaire ou augmenter légèrement. FoxiFile affiche la comparaison réelle des tailles après le traitement."]
    },
    {
      question: "FoxiFile ajoute-t-il un filigrane aux PDF compressés ?",
      answer: ["Chaque page du PDF obtenu comporte le texte Created with FoxiFile · foxifile.com et un lien cliquable vers foxifile.com. Cette attribution est volontairement intégrée au résultat."]
    }
  ],
  relatedTool: {
    label: "Compresser un PDF",
    href: "/tools/compress-pdf/"
  }
};

export default compressPdfArticleFr;