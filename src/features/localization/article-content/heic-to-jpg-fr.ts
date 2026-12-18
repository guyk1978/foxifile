import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const heicToJpgArticleFr: ArticleContent = {
  title: "Comment convertir HEIC en JPG en ligne",
  description: "Découvrez comment convertir des images HEIC et HEIF en JPG en ligne. Choisissez la qualité JPEG, convertissez plusieurs images et téléchargez vos fichiers convertis.",
  intro: "Les images HEIC sont couramment utilisées par les appareils Apple pour enregistrer des photos de manière efficace, mais toutes les applications et tous les sites web ne les prennent pas en charge. Convertir HEIC en JPG facilite l'utilisation des images sur différentes plateformes. FoxiFile vous permet de convertir des images HEIC et HEIF en JPEG, d'ajuster la qualité de sortie et de télécharger des fichiers individuels ou un ZIP contenant plusieurs images converties.",
  readingTime: "8 min de lecture",
  blocks: [
    s("1. Que sont les fichiers HEIC et HEIF ?",
      p("HEIF signifie High Efficiency Image File Format. Il s'agit d'un format d'image moderne conçu pour stocker des photos efficacement tout en préservant leur qualité. HEIC est une extension de fichier couramment utilisée pour les images enregistrées dans ce format."),
      p("Les images HEIC sont souvent associées aux photos prises avec un iPhone ou d'autres appareils Apple. Selon l'appareil et les réglages, les fichiers image peuvent utiliser l'extension .heic ou .heif."),
      p("Même si HEIC permet d'économiser de l'espace de stockage, certains sites web, anciennes applications et flux de travail liés aux images fonctionnent plus facilement avec des fichiers JPG.")
    ),
    s("2. Pourquoi convertir HEIC en JPG ?",
      p("JPG, également appelé JPEG, est largement pris en charge par les navigateurs, les systèmes d'exploitation, les éditeurs d'images, les formulaires en ligne et les systèmes de gestion de contenu. Convertir une image HEIC en JPG peut faciliter son partage ou son envoi."),
      l(
        ["**Compatibilité étendue :** JPG fonctionne avec un grand nombre de sites web et d'applications."],
        ["**Partage plus facile :** De nombreuses plateformes acceptent les images JPG sans nécessiter une conversion supplémentaire."],
        ["**Modification pratique :** La plupart des outils courants de retouche et de traitement d'images prennent en charge JPG."],
        ["**Qualité de sortie réglable :** Vous pouvez choisir un niveau de qualité qui équilibre les détails visuels et la taille du fichier."]
      )
    ),
    s("3. HEIC ou JPG : quelle est la différence ?",
      p("HEIC et JPG sont deux formats d'image, mais ils utilisent des méthodes de compression différentes. HEIC est conçu pour stocker les images efficacement, tandis que JPG est un format établi bénéficiant d'une très large compatibilité."),
      l(
        ["**HEIC :** Offre souvent un stockage efficace et est couramment utilisé par les appareils Apple."],
        ["**JPG :** Offre une large compatibilité avec les sites web, les applications et les appareils."],
        ["**Compression :** Les deux formats peuvent utiliser une compression avec perte. La conversion de l'un vers l'autre peut donc modifier certaines données de l'image."],
        ["**Extension du fichier :** Les fichiers HEIC se terminent généralement par .heic, tandis que les fichiers JPG se terminent généralement par .jpg ou .jpeg."]
      ),
      p("Le meilleur format dépend de l'utilisation prévue de l'image. HEIC peut être pratique pour le stockage, tandis que JPG est souvent un choix adapté lorsque la compatibilité est importante.")
    ),
    s("4. Comment convertir HEIC en JPG en ligne",
      p("Vous pouvez convertir vos images avec le ", a("convertisseur HEIC en JPG de FoxiFile", "/tools/heic-to-jpg/"), " en quelques étapes simples."),
      l(
        ["**Ouvrez le convertisseur :** Accédez à l'outil HEIC en JPG."],
        ["**Ajoutez vos images :** Sélectionnez un ou plusieurs fichiers HEIC ou HEIF."],
        ["**Vérifiez les fichiers :** Consultez les aperçus des images et les dimensions affichées."],
        ["**Choisissez la qualité :** Ajustez le paramètre de qualité JPEG pour les images à convertir."],
        ["**Lancez la conversion :** Convertissez une image individuellement ou utilisez l'option de conversion par lots."],
        ["**Téléchargez les résultats :** Téléchargez les fichiers JPG individuellement ou regroupez les fichiers convertis dans une archive ZIP."]
      ),
      { type: "callout", title: "Prêt à convertir ?", content: ["Ouvrez le ", a("convertisseur HEIC en JPG", "/tools/heic-to-jpg/"), " pour commencer."] }
    ),
    s("5. Comment choisir la bonne qualité JPEG",
      p("La qualité JPEG détermine l'équilibre entre les détails de l'image et la taille du fichier de sortie. Les réglages de qualité élevés préservent généralement davantage de détails visuels, tandis que les réglages plus faibles appliquent une compression plus importante."),
      p("Le convertisseur FoxiFile propose un curseur de qualité allant de 40 % à 100 %, par incréments de 5 %. Le réglage par défaut est de 90 %."),
      l(
        ["**Qualité élevée :** Un bon point de départ lorsque la préservation des détails visuels est importante."],
        ["**Qualité moyenne :** Peut offrir un équilibre pratique entre l'apparence et la taille du fichier."],
        ["**Qualité faible :** Peut réduire la taille du fichier de sortie, mais risque de produire davantage d'artefacts de compression visibles."]
      ),
      p("Il n'existe pas de réglage idéal pour toutes les images. Commencez par le réglage par défaut, examinez le résultat converti et ajustez la qualité si nécessaire.")
    ),
    s("6. Comment convertir plusieurs images HEIC à la fois",
      p("Si vous possédez plusieurs photos HEIC, les convertir une par une peut prendre plus de temps que nécessaire. Le convertisseur FoxiFile permet d'ajouter plusieurs images et de les traiter à l'aide de l'option de conversion par lots."),
      p("Après avoir ajouté vos fichiers, vous pouvez examiner les images et leurs paramètres de qualité, puis lancer la conversion par lots. Le convertisseur traite les images en attente et rend les résultats disponibles au téléchargement."),
      p("Vous pouvez télécharger les images converties individuellement ou utiliser l'option ZIP pour regrouper les fichiers dans une seule archive. Cette solution est pratique lorsque vous préparez plusieurs photos pour les partager ou les envoyer.")
    ),
    s("7. Que se passe-t-il pendant la conversion HEIC en JPG ?",
      p("Un convertisseur doit décoder l'image HEIC ou HEIF d'origine, puis encoder l'image obtenue au format JPEG. Il s'agit de formats différents : la conversion ne consiste donc pas simplement à modifier l'extension du fichier."),
      p("FoxiFile utilise la bibliothèque JavaScript ", a("heic-to", "https://www.npmjs.com/package/heic-to"), " pour effectuer la conversion de HEIC en JPEG. Le convertisseur crée une image JPEG et applique le réglage de qualité sélectionné."),
      p("L'image convertie est fournie sous la forme d'un nouveau fichier JPG. Le changement de format de sortie ne transforme pas le fichier HEIC d'origine lui-même en fichier JPG.")
    ),
    s("8. Conseils pour obtenir de meilleurs résultats",
      l(
        ["**Partez de l'image d'origine :** Utilisez si possible le fichier HEIC ou HEIF original plutôt qu'une copie qui a déjà été compressée."],
        ["**Choisissez un réglage de qualité adapté :** Commencez avec le réglage par défaut de 90 %, puis ajustez-le selon vos besoins."],
        ["**Vérifiez l'image convertie :** Assurez-vous que le résultat vous convient avant de le partager ou de l'envoyer."],
        ["**Conservez le fichier original :** Gardez l'image source si vous pensez en avoir de nouveau besoin dans son format d'origine."],
        ["**Testez d'abord un petit groupe d'images :** Si vous travaillez avec de nombreuses images, vérifier quelques résultats peut vous aider à choisir un réglage de qualité approprié."]
      )
    ),
    s("9. Problèmes courants de conversion HEIC et conseils",
      p("Il arrive qu'une conversion ne se déroule pas comme prévu. Les vérifications suivantes peuvent vous aider à résoudre les problèmes les plus courants."),
      l(
        ["**Le fichier n'est pas accepté :** Vérifiez que le fichier sélectionné est bien une image HEIC ou HEIF et qu'il n'est pas endommagé."],
        ["**L'image ne peut pas être convertie :** Essayez de sélectionner à nouveau le fichier d'origine. Un fichier téléchargé partiellement ou corrompu peut être illisible."],
        ["**Le résultat semble différent :** JPEG utilise une compression avec perte. Essayez un réglage de qualité supérieur et comparez le résultat."],
        ["**Le fichier ne se trouve pas à l'endroit prévu :** Consultez la zone de téléchargements de votre navigateur ou l'emplacement de téléchargement configuré."],
        ["**La conversion par lots rencontre un problème :** Vérifiez l'état de chaque image et essayez de convertir individuellement le fichier concerné."]
      ),
      p("Si un fichier particulier échoue toujours, il utilise peut-être une variante d'image que le convertisseur ne peut pas traiter. Essayer une autre image originale peut aider à déterminer si le problème concerne uniquement ce fichier.")
    ),
    s("10. Choisissez le bon format pour vos images",
      p("HEIC est utile lorsque le stockage efficace des images est important, tandis que JPG est souvent plus pratique lorsqu'une large compatibilité est nécessaire. Disposer des deux formats permet de choisir celui qui convient le mieux à chaque situation."),
      p("Lorsque vous avez besoin d'une version JPG d'une photo HEIC ou HEIF, utilisez le ", a("convertisseur HEIC en JPG de FoxiFile", "/tools/heic-to-jpg/"), " pour ajuster la qualité de sortie, convertir des images individuellement ou par lots et télécharger les résultats.")
    )
  ],
  faqTitle: "Foire aux questions",
  faq: [
    {
      question: "Comment convertir HEIC en JPG en ligne ?",
      answer: ["Ouvrez le ", a("convertisseur HEIC en JPG de FoxiFile", "/tools/heic-to-jpg/"), ", ajoutez votre image HEIC ou HEIF, choisissez un réglage de qualité JPEG et lancez la conversion. Vous pourrez ensuite télécharger le fichier JPG obtenu."]
    },
    {
      question: "HEIC et HEIF sont-ils identiques ?",
      answer: ["HEIF est le nom du format de fichier image, tandis que HEIC est une extension couramment utilisée pour les images enregistrées dans ce format. Le convertisseur FoxiFile prend en charge les fichiers .heic et .heif."]
    },
    {
      question: "Pourquoi convertir HEIC en JPG ?",
      answer: ["JPG est largement pris en charge par les sites web, les applications et les appareils. Convertir HEIC en JPG peut faciliter le téléchargement, le partage ou la modification d'une image, ainsi que son utilisation dans les applications qui n'acceptent pas les fichiers HEIC."]
    },
    {
      question: "Puis-je choisir la qualité du JPG ?",
      answer: ["Oui. Le convertisseur FoxiFile propose un curseur de qualité JPEG allant de 40 % à 100 %, par incréments de 5 %. Le réglage par défaut est de 90 %. Les valeurs élevées préservent généralement davantage de détails visuels, tandis que les valeurs faibles appliquent une compression plus importante."]
    },
    {
      question: "Puis-je convertir plusieurs images HEIC à la fois ?",
      answer: ["Oui. Vous pouvez ajouter plusieurs images HEIC ou HEIF et utiliser l'option de conversion par lots. Après la conversion, vous pouvez télécharger les fichiers JPG individuellement ou les regrouper dans une archive ZIP."]
    },
    {
      question: "La conversion HEIC en JPG remplace-t-elle l'image d'origine ?",
      answer: ["Non. Le convertisseur crée un nouveau fichier JPG à télécharger. Votre fichier HEIC ou HEIF d'origine n'est pas remplacé par le fichier converti."]
    }
  ],
  relatedTool: {
    label: "Convertir HEIC en JPG",
    href: "/tools/heic-to-jpg/"
  }
};

export default heicToJpgArticleFr;