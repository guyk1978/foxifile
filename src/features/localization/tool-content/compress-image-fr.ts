import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Compresser des images en ligne",
  intro: "Réduisez la taille de vos images directement dans votre navigateur. Traitez plusieurs images, choisissez le format et la qualité, redimensionnez-les et essayez d'atteindre une taille de fichier cible.",
  sections: [
    {
      heading: "Fonctionnalités du compresseur d'images",
      paragraphs: [
        "Compressez les images individuellement ou par lots. Choisissez la sortie WebP automatique, conservez un format d'origine pris en charge ou convertissez en WebP, JPEG ou PNG.",
        "Le mode automatique essaie d'abord l'exportation WebP et utilise le PNG comme solution de repli si le navigateur ne prend pas en charge cet export."
      ],
      bullets: [
        "Choisissez une qualité réduite, équilibrée ou élevée, ou définissez une valeur de 10 % à 100 %.",
        "Définissez une largeur et une hauteur maximales en conservant les proportions de l'image.",
        "Définissez une taille de fichier cible et autorisez un redimensionnement supplémentaire pour essayer de l'atteindre.",
        "Personnalisez séparément la qualité, le format, les dimensions et la taille cible de chaque image.",
        "Téléchargez les résultats individuellement ou dans une archive ZIP."
      ]
    },
    {
      heading: "Comment compresser des images",
      paragraphs: [
        "Ajoutez une ou plusieurs images, choisissez la qualité et le format de sortie, puis activez si nécessaire le redimensionnement ou la taille cible. Lancez la compression et téléchargez les fichiers obtenus."
      ],
      bullets: [
        "Choisissez WebP ou JPEG pour une compression avec perte et une qualité réglable.",
        "L'exportation PNG n'utilise pas le réglage de qualité de la même manière que JPEG ou WebP.",
        "Avec une taille cible activée, le compresseur essaie des niveaux de qualité inférieurs. Un redimensionnement supplémentaire peut aider, sans garantir la taille demandée."
      ]
    },
    {
      heading: "Confidentialité et traitement des fichiers",
      paragraphs: [
        "Le décodage, le redimensionnement et l'encodage des images sont effectués dans votre navigateur. Les fichiers de sortie sont créés localement pour le téléchargement et les images ne sont pas envoyées à un serveur de conversion."
      ]
    }
  ]
};

export default content;