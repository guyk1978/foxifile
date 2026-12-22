import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Prélever des couleurs dans une image",
  intro: "Importez une image et sélectionnez un pixel pour identifier sa couleur. Copiez sa valeur exacte en HEX, RGB ou RGBA, consultez sa position et retrouvez les couleurs récemment prélevées.",
  sections: [
    {
      heading: "Comment utiliser la pipette de couleur",
      paragraphs: [
        "Importez une image PNG, JPG, JPEG ou WebP. Cliquez ou appuyez sur l'image pour prélever la couleur du pixel choisi. Vous pouvez également utiliser le clavier pour sélectionner le centre de l'image.",
        "La couleur sélectionnée apparaît dans un aperçu avec ses valeurs et ses coordonnées dans l'image. Utilisez les commandes de copie pour récupérer le format souhaité."
      ]
    },
    {
      heading: "Formats de couleur et historique",
      bullets: [
        "HEX : valeur hexadécimale de la couleur, avec un composant alpha lorsque le pixel est transparent.",
        "RGB : valeurs des composantes rouge, verte et bleue.",
        "RGBA : valeurs RGB accompagnées du niveau de transparence du pixel.",
        "Couleurs récentes : retrouvez jusqu'à 20 couleurs prélevées pendant votre session de travail actuelle."
      ]
    },
    {
      heading: "Formats et limites des images",
      bullets: [
        "Formats pris en charge : PNG, JPG, JPEG et WebP.",
        "Taille maximale du fichier : 50 Mo.",
        "Dimensions maximales : 32 767 pixels par côté et 40 mégapixels au total."
      ]
    },
    {
      heading: "Votre confidentialité",
      paragraphs: [
        "L'image est traitée localement dans votre navigateur et n'est pas envoyée à un serveur. Elle reste sur votre appareil pendant le prélèvement des couleurs."
      ]
    }
  ],
  articleLink: {
    label: "Apprendre à prélever des couleurs dans une image",
    href: "/articles/pick-colors-from-image-online/"
  }
};

export default content;