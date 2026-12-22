import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertir un PDF en images",
  intro: "Transformez les pages d’un PDF en images PNG ou JPG individuelles directement dans votre navigateur. Choisissez les pages à convertir, réglez la résolution et téléchargez les images séparément ou dans une archive ZIP.",
  sections: [
    {
      heading: "Que fait cet outil ?",
      paragraphs: [
        "PDF en images convertit les pages d’un document PDF en fichiers image distincts. Vous pouvez exporter les pages au format PNG ou JPG et choisir la résolution de rendu."
      ]
    },
    {
      heading: "À qui s’adresse cet outil ?",
      paragraphs: [
        "Utilisez cet outil lorsque vous avez besoin de versions image de pages PDF pour le partage, des présentations, des documents, des sites web ou tout autre usage nécessitant des fichiers image individuels."
      ]
    },
    {
      heading: "Comment l’utiliser ?",
      bullets: [
        "Sélectionnez un fichier PDF ou faites-le glisser dans la zone de dépôt.",
        "Choisissez de convertir toutes les pages, une plage de pages ou des pages spécifiques. Vous pouvez également sélectionner des pages dans la galerie de miniatures.",
        "Choisissez PNG ou JPG et définissez la résolution sur 96, 150, 200 ou 300 DPI.",
        "Pour le format JPG, réglez la qualité de l’image entre 60 % et 100 %.",
        "Lancez la conversion, puis téléchargez chaque image séparément ou toutes les images dans une seule archive ZIP."
      ]
    },
    {
      heading: "Formats et paramètres",
      paragraphs: [
        "Entrée : PDF. Sortie : PNG ou JPG. Vous pouvez convertir toutes les pages ou choisir une plage ou une liste de pages spécifiques. Les listes acceptent des numéros séparés par des virgules et des plages, par exemple : 1, 3, 5-7. Les résolutions disponibles sont 96, 150, 200 et 300 DPI. La qualité JPG est réglable de 60 % à 100 % et ce paramètre est disponible uniquement pour la sortie JPG."
      ]
    },
    {
      heading: "Aperçu et téléchargements",
      paragraphs: [
        "L’outil affiche des miniatures des pages pour vous permettre de les examiner et de les sélectionner avant la conversion. Vous pouvez ouvrir un aperçu agrandi, régler le zoom et passer d’une page à l’autre. Les images converties peuvent être téléchargées individuellement ou ensemble dans une archive ZIP."
      ]
    },
    {
      heading: "Vos fichiers et votre confidentialité",
      paragraphs: [
        "Votre PDF est traité localement dans votre navigateur et n’est pas envoyé aux serveurs de FoxiFile."
      ]
    }
  ]
};

export default content;