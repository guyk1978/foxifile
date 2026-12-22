import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Créer des collages photo en ligne",
  intro: "Combinez plusieurs photos dans un seul collage. Choisissez une grille ou une disposition libre, organisez les images, personnalisez les formes et les bordures, puis exportez votre création sous forme d’image.",
  sections: [
    {
      heading: "Organiser vos photos",
      paragraphs: [
        "Ajoutez jusqu’à 32 images et disposez-les dans une grille ou librement. Modifiez leur ordre, choisissez un modèle uniforme, large ou haut, puis réglez l’espacement et l’arrière-plan."
      ]
    },
    {
      heading: "Personnaliser chaque image",
      paragraphs: [
        "Recadrez et positionnez les images, faites-les pivoter et choisissez des formes comme le cercle, l’étoile, le cœur ou l’hexagone. Ajoutez des bordures et réglez leur épaisseur et leur couleur."
      ]
    },
    {
      heading: "Comment créer un collage",
      bullets: [
        "Importez les photos à combiner.",
        "Choisissez un modèle de grille ou passez à la disposition libre.",
        "Organisez les images et personnalisez leur apparence.",
        "Définissez les dimensions du collage et la couleur d’arrière-plan.",
        "Prévisualisez le résultat et exportez-le en PNG, JPEG ou WebP."
      ]
    },
    {
      heading: "Options d’exportation et limites",
      paragraphs: [
        "Vous pouvez utiliser jusqu’à 32 images, avec une taille maximale de 40 Mo par image. Le résultat est limité à 100 mégapixels et à une dimension maximale de 32 767 pixels. La qualité des exports JPEG et WebP est réglable."
      ]
    },
    {
      heading: "Confidentialité",
      paragraphs: [
        "Vos fichiers sont traités localement dans votre navigateur et ne sont pas envoyés sur un serveur. Vos photos restent sur votre appareil pendant la création et l’exportation du collage."
      ]
    }
  ]
};

export default content;