import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Rogner des images en ligne",
  intro: "Rognez vos images à la zone exacte souhaitée directement dans votre navigateur. Ajustez le recadrage, choisissez un ratio, faites pivoter ou retournez l’image, définissez les dimensions de sortie et téléchargez les résultats séparément ou dans une archive ZIP.",
  sections: [
    {
      heading: "Comment rogner des images",
      bullets: [
        "Importez une ou plusieurs images, y compris les fichiers HEIC et HEIF.",
        "Sélectionnez une image et faites glisser la zone de recadrage pour choisir la partie à conserver.",
        "Choisissez un ratio prédéfini, libre ou personnalisé.",
        "Faites pivoter, retournez ou agrandissez l’image, puis ajustez la largeur et la hauteur de sortie.",
        "Rognez une image ou tout le lot et téléchargez les résultats individuellement ou dans un fichier ZIP."
      ]
    },
    {
      heading: "Options de recadrage et d’exportation",
      paragraphs: [
        "Choisissez PNG, JPEG ou WebP comme format de sortie. Vous pouvez régler la qualité JPEG et WebP et choisir une couleur d’arrière-plan pour les exports JPEG. Le format PNG ne comporte pas de réglage de qualité.",
        "L’éditeur prend en charge les ratios carré, portrait, paysage, classique et story, ainsi que les ratios personnalisés. Vous pouvez également faire pivoter l’image, la retourner horizontalement ou verticalement et régler le zoom."
      ]
    },
    {
      heading: "Dimensions et confidentialité",
      paragraphs: [
        "Définissez la largeur et la hauteur de sortie dans les limites prises en charge : 32 767 pixels par côté et 100 millions de pixels au total. Les images source sont également limitées à 100 millions de pixels.",
        "Les images sont traitées localement dans votre navigateur et ne sont pas envoyées sur un serveur."
      ]
    }
  ]
};

export default content;