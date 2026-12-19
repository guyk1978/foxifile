import type { ArticleContent } from "./types";

const imageColorPickerArticleFr: ArticleContent = {
  title: "Comment prélever des couleurs à partir d’une image en ligne",
  description: "Découvrez comment sélectionner une couleur dans une image, obtenir ses valeurs HEX, RGB et RGBA, et copier instantanément les codes avec un sélecteur de couleurs en ligne gratuit.",
  intro: "Vous souhaitez retrouver une couleur dans une photo, reproduire un design ou identifier une teinte précise ? Un sélecteur de couleurs pour images vous permet de choisir un point de l’image et d’en lire les valeurs exactes." + " " + "Sélectionnez une image, cliquez sur la zone souhaitée et obtenez les valeurs HEX, RGB et RGBA. Vous pouvez ensuite copier le code dont vous avez besoin." + " " + "Ce guide explique comment prélever des couleurs, comprendre les différents formats, copier les codes, consulter les couleurs récemment sélectionnées et connaître les formats et limites pris en charge.",
  readingTime: "8 min read",
  blocks: [
    {
      type: "section",
      heading: "Qu’est-ce qu’un sélecteur de couleurs pour image ?",
      blocks: [
        { type: "paragraph", content: ["Un sélecteur de couleurs pour image est un outil qui lit la couleur d’un pixel à l’endroit que vous choisissez. Au lieu d’essayer de deviner une teinte à l’œil, vous pouvez obtenir ses valeurs numériques directement à partir de l’image."] },
        { type: "paragraph", content: ["Cet outil peut être utile pour :"] },
        { type: "list", items: [["Retrouver les couleurs d’une photo, d’une illustration ou d’une image de référence."], ["Reproduire une palette de couleurs dans un nouveau projet."], ["Identifier les couleurs utilisées dans une interface ou un site web."], ["Choisir des couleurs pour des présentations, des graphiques et des créations numériques."], ["Relever les couleurs d’un logo ou d’un élément visuel que vous êtes autorisé à utiliser."]] },
      ],
    },
    {
      type: "section",
      heading: "Comment prélever une couleur dans une image",
      blocks: [
        { type: "paragraph", content: [{ type: "link", label: "Ouvrez le sélecteur de couleurs pour image", href: "/tools/image-color-picker/" }, " dans votre navigateur. Aucune installation ni création de compte n’est nécessaire."] },
        { type: "list", items: [["Sélectionnez une image sur votre appareil ou faites-la glisser dans la zone prévue à cet effet."], ["Les formats PNG, JPG, JPEG et WebP sont pris en charge."], ["Cliquez ou appuyez sur le point de l’image dont vous souhaitez connaître la couleur."], ["Sur un clavier, appuyez sur Entrée ou sur Espace pour prélever la couleur au centre de l’image."], ["Consultez les valeurs HEX, RGB et RGBA, l’aperçu de la couleur et les coordonnées du point sélectionné."], ["Copiez le format dont vous avez besoin."]] },
        { type: "paragraph", content: ["Le résultat correspond au pixel sélectionné, et non à une estimation de la couleur générale de l’image."] },
      ],
    },
    {
      type: "section",
      heading: "Comprendre les formats HEX, RGB et RGBA",
      blocks: [
        { type: "paragraph", content: ["Une même couleur peut être représentée de plusieurs façons. Les formats HEX, RGB et RGBA sont couramment utilisés dans le design numérique et le développement web."] },
        { type: "list", items: [["**HEX :** une valeur hexadécimale généralement composée de six caractères précédés du symbole #. Par exemple, #3498DB. Pour un pixel transparent, des informations sur l’alpha peuvent également être ajoutées."], ["**RGB :** représente la couleur avec trois composantes : rouge, vert et bleu. Chaque valeur va de 0 à 255. Exemple : rgb(52, 152, 219)."], ["**RGBA :** ajoute un canal alpha au format RGB pour indiquer la transparence. Exemple : rgba(52, 152, 219, 0.5). Une valeur alpha de 1 correspond à une opacité totale et 0 à une transparence totale."]] },
        { type: "paragraph", content: ["Le format à utiliser dépend de votre projet. HEX est courant dans les feuilles de style CSS, tandis que RGB et RGBA peuvent être pratiques lorsque vous travaillez avec les composantes de couleur ou la transparence."] },
      ],
    },
    {
      type: "section",
      heading: "Comment copier et réutiliser les codes couleur",
      blocks: [
        { type: "paragraph", content: ["Une fois la couleur sélectionnée, utilisez le bouton de copie correspondant au format souhaité. Vous pouvez ensuite coller la valeur dans votre éditeur de code, votre logiciel de graphisme ou votre outil de conception."] },
        { type: "paragraph", content: ["Les codes peuvent servir à harmoniser les couleurs d’un site web, à reproduire un élément d’interface ou à conserver une teinte précise dans une création graphique. Copier la valeur exacte facilite la cohérence entre plusieurs éléments."] },
      ],
    },
    {
      type: "section",
      heading: "Consulter l’historique des couleurs récentes",
      blocks: [
        { type: "paragraph", content: ["L’outil conserve jusqu’à 20 couleurs récemment sélectionnées dans l’historique de la session. La couleur la plus récente apparaît en premier."] },
        { type: "paragraph", content: ["Sélectionnez une couleur dans l’historique pour la retrouver et consulter à nouveau ses valeurs. Vous pouvez également effacer l’historique lorsque vous n’en avez plus besoin."] },
      ],
    },
    {
      type: "section",
      heading: "Formats d’image et limites pris en charge",
      blocks: [
        { type: "paragraph", content: ["Le sélecteur de couleurs prend en charge les formats PNG, JPG, JPEG et WebP. Pour garantir le bon fonctionnement du traitement dans le navigateur, les limites suivantes s’appliquent :"] },
        { type: "list", items: [["Taille maximale du fichier : 50 Mo."], ["Longueur maximale d’un côté de l’image : 32 767 pixels."], ["Nombre maximal de pixels : 40 millions."]] },
        { type: "paragraph", content: ["Si une image dépasse l’une de ces limites, essayez de la redimensionner ou de l’exporter dans une version plus légère avant de recommencer."] },
      ],
    },
    {
      type: "section",
      heading: "Est-il sûr de prélever des couleurs à partir d’une image en ligne ?",
      blocks: [
        { type: "paragraph", content: ["Le traitement de l’image s’effectue localement dans votre navigateur. L’image sélectionnée n’est pas envoyée sur un serveur pour prélever les couleurs."] },
        { type: "paragraph", content: ["L’aperçu est également créé dans le navigateur. Si vous travaillez avec des images sensibles, respectez les règles de traitement des données de votre organisation et assurez-vous que votre appareil et votre navigateur sont fiables."] },
      ],
    },
    {
      type: "section",
      heading: "Prélevez des couleurs directement depuis votre image",
      blocks: [
        { type: "paragraph", content: ["Inutile de deviner une teinte : sélectionnez un pixel pour afficher ses valeurs HEX, RGB et RGBA, puis copiez le code dont vous avez besoin."] },
        { type: "paragraph", content: [{ type: "link", label: "Essayez gratuitement le sélecteur de couleurs pour image", href: "/tools/image-color-picker/" }, " directement dans votre navigateur."] },
      ],
    },
  ],
  faqTitle: "Questions fréquentes",
  faq: [
    { question: "Puis-je prélever la couleur de n’importe quel point de l’image ?", answer: ["Oui. Cliquez ou appuyez sur le point souhaité dans l’aperçu pour lire la couleur du pixel correspondant."] },
    { question: "Quels formats d’image sont pris en charge ?", answer: ["Les formats PNG, JPG, JPEG et WebP sont pris en charge."] },
    { question: "Puis-je copier les valeurs HEX et RGB ?", answer: ["Oui. L’outil affiche les valeurs HEX, RGB et RGBA et propose des commandes de copie pour chaque format."] },
    { question: "Puis-je prélever une couleur dans une image transparente ?", answer: ["Oui. Lorsque le pixel sélectionné est transparent, les informations de transparence sont incluses dans la valeur de couleur."] },
    { question: "Puis-je sélectionner plusieurs couleurs dans la même image ?", answer: ["Oui. Sélectionnez les couleurs l’une après l’autre. L’historique conserve jusqu’à 20 sélections récentes."] },
    { question: "Dois-je installer un logiciel ?", answer: ["Non. L’outil fonctionne directement dans votre navigateur."] },
    { question: "Mon image est-elle envoyée sur un serveur ?", answer: ["Non. Le traitement est effectué localement dans votre navigateur et l’image n’est pas téléversée sur un serveur."] },
    { question: "Que faire si mon image est trop volumineuse ?", answer: ["Vérifiez que le fichier ne dépasse pas 50 Mo, que chaque côté mesure au maximum 32 767 pixels et que l’image contient au maximum 40 millions de pixels. Vous pouvez la redimensionner puis réessayer."] },
  ],
  relatedTool: { label: "Sélecteur de couleurs pour image", href: "/tools/image-color-picker/" },
};

export default imageColorPickerArticleFr;