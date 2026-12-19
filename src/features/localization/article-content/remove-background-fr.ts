import type { ArticleContent, ArticleBlock, ArticleInlineContent } from "./types";

const p = (...content: ArticleInlineContent[]): ArticleBlock => ({ type: "paragraph", content });
const l = (...items: ArticleInlineContent[][]): ArticleBlock => ({ type: "list", items });
const s = (heading: string, ...blocks: ArticleBlock[]): ArticleBlock => ({ type: "section", heading, blocks });
const a = (label: string, href: string): ArticleInlineContent => ({ type: "link", label, href });

const removeBackgroundArticleFr: ArticleContent = {
  title: "Supprimer l’arrière-plan d’une image en ligne – Détourage IA gratuit",
  description: "Supprimez l’arrière-plan de vos images en ligne grâce à l’IA. Créez des images PNG transparentes, traitez plusieurs photos et téléchargez les résultats directement dans votre navigateur.",
  intro: "Vous avez besoin d’une image transparente pour une fiche produit, une présentation ou un projet graphique ? FoxiFile vous permet de supprimer l’arrière-plan d’images en ligne grâce à un traitement par IA exécuté dans votre navigateur. Ajoutez une ou plusieurs images, traitez-les individuellement, prévisualisez le résultat et téléchargez un PNG transparent.",
  readingTime: "8 min de lecture",
  blocks: [
    s("1. Supprimer l’arrière-plan d’une image en ligne avec l’IA",
      p("La suppression de l’arrière-plan peut faciliter l’utilisation d’un sujet dans des fiches produits, des présentations, des visuels et des supports marketing. FoxiFile utilise un modèle de segmentation d’images par IA pour identifier le premier plan et créer un arrière-plan transparent."),
      p("Vous pouvez prévisualiser l’image originale et le résultat avant le téléchargement. L’image exportée est un PNG avec transparence et conserve la largeur et la hauteur de l’image d’origine.")
    ),
    s("2. Comment supprimer l’arrière-plan d’une image",
      p("Utilisez l’", a("outil de suppression d’arrière-plan FoxiFile", "/tools/remove-background/"), " pour traiter une image en quelques étapes."),
      l(
        ["**Ouvrez l’outil :** Accédez à la page FoxiFile de suppression d’arrière-plan."],
        ["**Ajoutez vos images :** Sélectionnez un ou plusieurs fichiers image compatibles."],
        ["**Sélectionnez une image :** Choisissez une image dans la galerie de l’espace de travail."],
        ["**Supprimez l’arrière-plan :** Lancez le traitement par IA pour cette image."],
        ["**Prévisualisez le résultat :** Comparez l’image originale avec la version sans arrière-plan."],
        ["**Téléchargez le PNG :** Enregistrez l’image transparente sur votre appareil."]
      ),
      p("Chaque image est traitée individuellement. Vous pouvez examiner le résultat avant de choisir les fichiers à télécharger.")
    ),
    s("3. Comment la suppression d’arrière-plan par IA fonctionne dans votre navigateur",
      p("FoxiFile utilise le modèle de segmentation d’images BiRefNet-lite avec ONNX Runtime Web. L’image est préparée sous la forme d’une entrée de 512 × 512 pixels pour le modèle, qui produit un masque du premier plan. FoxiFile adapte ensuite ce masque aux dimensions de l’image originale et l’applique sous forme de transparence."),
      p("Le PNG obtenu conserve la largeur et la hauteur d’origine. Le modèle identifie automatiquement le sujet, mais la qualité du résultat dépend de l’image et de la facilité avec laquelle le sujet se distingue de l’arrière-plan.")
    ),
    s("4. Rendre l’arrière-plan d’une image transparent",
      p("Le résultat est une image PNG avec un canal alpha. Les zones transparentes peuvent ainsi rester invisibles lorsque vous placez l’image sur un autre arrière-plan."),
      l(
        ["**Images de produits :** Placez un produit sur un fond neutre pour un catalogue en ligne."],
        ["**Présentations :** Ajoutez une personne ou un objet à une diapositive sans son environnement d’origine."],
        ["**Projets graphiques :** Combinez un sujet détouré avec un nouvel arrière-plan."],
        ["**Réseaux sociaux et marketing :** Préparez des images pour des mises en page, des bannières et des visuels promotionnels."]
      ),
      p("La transparence est conservée dans le fichier PNG téléchargé. Si vous convertissez le résultat dans un format qui ne prend pas en charge la transparence, les zones transparentes peuvent être remplacées par une couleur unie.")
    ),
    s("5. Supprimer l’arrière-plan de plusieurs images",
      p("Si vous devez préparer plusieurs photos, vous pouvez ajouter plusieurs images au même espace de travail FoxiFile. Sélectionnez chaque image et lancez séparément la suppression de son arrière-plan."),
      p("Les résultats terminés peuvent être téléchargés un par un. Vous pouvez également regrouper les résultats obtenus dans une archive ZIP au lieu de télécharger chaque PNG séparément."),
      p("Cette méthode peut être utile pour préparer une série de photos de produits ou d’autres images. Le temps de traitement dépend de votre appareil, de votre navigateur et des dimensions des images.")
    ),
    s("6. Vos images sont traitées localement",
      p("Le processus de suppression de l’arrière-plan s’exécute dans votre navigateur. Les fichiers image sélectionnés sont traités localement sur votre appareil et ne sont pas envoyés à un service distant de suppression d’arrière-plan."),
      p("Le navigateur télécharge toutefois le modèle et les ressources d’exécution nécessaires à cette fonctionnalité. Ces ressources sont distinctes de vos fichiers image personnels. Une fois les ressources nécessaires disponibles, le traitement des images s’effectue dans le navigateur.")
    ),
    s("7. Compatibilité du navigateur et conditions requises pour WebGPU",
      p("L’outil de suppression d’arrière-plan utilise ONNX Runtime Web avec le fournisseur d’exécution WebGPU. Votre navigateur et votre appareil doivent prendre en charge WebGPU pour que cette fonctionnalité puisse fonctionner."),
      p("Si WebGPU n’est pas disponible, l’outil ne peut pas démarrer la suppression de l’arrière-plan. Cette implémentation ne propose pas de solution de remplacement WASM ou CPU pour cette fonctionnalité. Utilisez un navigateur à jour sur un appareil compatible avec WebGPU. La vitesse de traitement peut varier selon votre matériel et la taille de l’image.")
    ),
    s("8. Quels types d’images donnent les meilleurs résultats ?",
      p("La suppression de l’arrière-plan est généralement plus facile lorsque le sujet présente des contours nets et un bon contraste avec son environnement. Les images bien éclairées avec un sujet distinct fournissent souvent davantage d’informations visuelles utiles au modèle."),
      l(
        ["**Contours bien définis :** Les objets faciles à distinguer de l’arrière-plan peuvent être plus simples à détourer."],
        ["**Bon éclairage :** Un éclairage uniforme peut aider à préserver les détails visibles."],
        ["**Qualité d’image suffisante :** Les images nettes peuvent présenter des contours plus précis que les photos floues ou fortement compressées."]
      ),
      p("Les cheveux fins, les objets transparents, le flou de mouvement, les ombres douces, les contours complexes et les scènes à faible contraste peuvent être difficiles à traiter. Les résultats de l’IA ne sont pas toujours parfaits : prévisualisez l’image avant de l’utiliser dans un projet ou une publication finale.")
    ),
    s("9. Pourquoi choisir FoxiFile comme outil de suppression d’arrière-plan en ligne ?",
      p("FoxiFile propose un flux de travail dans le navigateur pour supprimer l’arrière-plan des images et télécharger des résultats transparents."),
      l(
        ["**Segmentation par IA :** Identifiez le sujet et créez un masque de l’arrière-plan."],
        ["**Traitement local des images :** Vos fichiers sont traités dans le navigateur au lieu d’être envoyés à un service de suppression d’arrière-plan."],
        ["**Sortie PNG transparente :** Téléchargez des images avec un canal alpha."],
        ["**Dimensions d’origine :** L’image exportée conserve sa largeur et sa hauteur initiales."],
        ["**Espace de travail multi-images :** Ajoutez plusieurs photos et traitez-les individuellement."],
        ["**Téléchargement ZIP :** Regroupez les résultats terminés dans une seule archive."],
        ["**Aucune installation sur ordinateur :** Utilisez l’outil dans un navigateur compatible avec WebGPU."]
      )
    ),
    s("10. Supprimer l’arrière-plan de vos images avec FoxiFile",
      p("Que vous prépariez des photos de produits, créiez des visuels pour une présentation ou souhaitiez intégrer un sujet dans un nouveau design, FoxiFile vous permet de créer facilement des images PNG transparentes dans votre navigateur."),
      p("Ajoutez vos images, traitez-les une par une, vérifiez les résultats et téléchargez les fichiers PNG dont vous avez besoin."),
      p("Commencez avec l’", a("outil de suppression d’arrière-plan FoxiFile", "/tools/remove-background/"), ".")
    )
  ],
  faqTitle: "Foire aux questions",
  faq: [
    {
      question: "Puis-je supprimer l’arrière-plan d’une image sans la télécharger sur un serveur ?",
      answer: ["Oui. Le traitement de l’image s’effectue localement dans votre navigateur et le fichier sélectionné n’est pas envoyé à un service distant de suppression d’arrière-plan. Le navigateur télécharge toutefois le modèle et les ressources d’exécution nécessaires à l’outil."]
    },
    {
      question: "L’outil crée-t-il un arrière-plan transparent ?",
      answer: ["Oui. Le résultat est exporté au format PNG avec un canal alpha. Les zones transparentes le restent dans les applications et les formats qui prennent en charge la transparence PNG."]
    },
    {
      question: "Puis-je supprimer l’arrière-plan de plusieurs images ?",
      answer: ["Oui. Vous pouvez ajouter plusieurs images à l’espace de travail et les traiter individuellement. Les résultats terminés peuvent être téléchargés séparément ou regroupés dans une archive ZIP."]
    },
    {
      question: "Le résultat conserve-t-il les dimensions originales de l’image ?",
      answer: ["Oui. Le masque du premier plan est redimensionné aux dimensions de l’image originale puis appliqué à celle-ci. Le PNG exporté conserve la largeur et la hauteur d’origine."]
    },
    {
      question: "Pourquoi l’outil de suppression d’arrière-plan ne démarre-t-il pas dans mon navigateur ?",
      answer: ["L’outil nécessite WebGPU via ONNX Runtime Web. Si votre navigateur ou votre appareil ne prend pas en charge WebGPU, la suppression de l’arrière-plan ne peut pas démarrer. Cette fonctionnalité ne propose actuellement aucune solution de remplacement WASM ou CPU."]
    },
    {
      question: "L’IA supprime-t-elle parfaitement tous les arrière-plans ?",
      answer: ["Non. Le résultat dépend de l’image. Des contours nets et un bon éclairage peuvent aider, tandis que les cheveux fins, les objets transparents, le flou, les ombres et les scènes à faible contraste peuvent être plus difficiles à traiter. Prévisualisez le résultat avant de l’utiliser."]
    }
  ],
  relatedTool: {
    label: "Supprimer l’arrière-plan",
    href: "/tools/remove-background/"
  }
};

export default removeBackgroundArticleFr;