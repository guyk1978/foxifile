import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Modifier un PDF",
  intro: "Ajoutez du texte, des images et des signatures aux pages PDF directement dans votre navigateur. Positionnez et personnalisez les éléments ajoutés, puis téléchargez une copie modifiée du document.",
  sections: [
    {
      heading: "Que fait cet outil ?",
      paragraphs: [
        "Modifier un PDF permet de placer du nouveau texte et des images par-dessus les pages existantes d’un PDF. Il convient pour ajouter des notes, des étiquettes, des coordonnées et des signatures sous forme d’image. Il ne réécrit pas directement le texte déjà présent dans le document original."
      ]
    },
    {
      heading: "À qui s’adresse cet outil ?",
      paragraphs: [
        "Utilisez cet outil pour ajouter des informations à un PDF, placer une image de signature ou compléter un document avec du texte et des éléments graphiques, sans installer de logiciel sur votre ordinateur."
      ]
    },
    {
      heading: "Comment l’utiliser ?",
      bullets: [
        "Importez un fichier PDF ou faites-le glisser dans l’espace de travail.",
        "Utilisez les commandes de navigation pour passer d’une page à l’autre.",
        "Saisissez du texte et ajoutez-le à la page actuelle, ou importez une image PNG ou JPEG.",
        "Sélectionnez un élément ajouté et faites-le glisser à l’emplacement souhaité. Utilisez ses poignées pour le redimensionner ou le faire pivoter.",
        "Ajustez les paramètres disponibles du texte ou de l’image et supprimez un élément ajouté si nécessaire.",
        "Téléchargez le PDF modifié lorsque vous avez terminé."
      ]
    },
    {
      heading: "Options de texte et d’image",
      paragraphs: [
        "Les paramètres du texte comprennent la taille et la couleur de police, le style normal ou gras, l’alignement, l’opacité et le sens d’écriture de gauche à droite ou de droite à gauche. Les images peuvent être déplacées, redimensionnées, pivotées et ajustées en opacité. Les images doivent être au format PNG ou JPEG et ne pas dépasser 15 Mo chacune."
      ]
    },
    {
      heading: "Exporter votre PDF",
      paragraphs: [
        "Le fichier exporté conserve les pages du document original et inclut le texte et les images ajoutés à chaque page. Le texte ajouté est intégré au PDF sous forme de contenu image. Le fichier téléchargé reprend le nom original suivi du suffixe -edited.pdf."
      ]
    },
    {
      heading: "Vos fichiers et votre confidentialité",
      paragraphs: [
        "Votre PDF et les images ajoutées sont traités localement dans votre navigateur et ne sont pas envoyés aux serveurs de FoxiFile."
      ]
    }
  ]
};

export default content;