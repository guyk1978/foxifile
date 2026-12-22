import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Rendre un PDF numérisé consultable avec l’OCR",
  intro: "Reconnaissez le texte des pages numérisées d’un PDF et créez une copie dans laquelle vous pouvez rechercher et sélectionner du texte. Les images originales des pages sont conservées et une couche de texte invisible est ajoutée.",
  sections: [
    {
      heading: "Ce que fait cet outil",
      paragraphs: [
        "Utilise la reconnaissance optique de caractères (OCR) pour identifier le texte des pages PDF numérisées.",
        "Conserve l’image de chaque page comme arrière-plan visuel et ajoute une couche de texte invisible permettant de rechercher et de sélectionner le texte reconnu.",
        "Crée un téléchargement PDF consultable distinct avec la marque FoxiFile."
      ]
    },
    {
      heading: "Comment rendre un PDF consultable",
      paragraphs: [
        "Ajoutez un ou plusieurs fichiers PDF. Chaque fichier est traité séparément, l’un après l’autre.",
        "Choisissez les langues de reconnaissance : anglais, hébreu, ou anglais et hébreu.",
        "Lancez l’OCR pour un fichier. Une fois le traitement terminé, téléchargez sa copie consultable."
      ]
    },
    {
      heading: "À qui s’adresse cet outil",
      paragraphs: [
        "Utile pour les documents numérisés et les PDF composés d’images qui ne contiennent pas de couche de texte consultable.",
        "La qualité de la reconnaissance dépend de la netteté du scan, de l’orientation des pages et des langues choisies. L’OCR peut comporter des erreurs ; vérifiez les résultats lorsque la précision est importante."
      ]
    },
    {
      heading: "Format pris en charge",
      paragraphs: [
        "Entrée : fichiers PDF (.pdf).",
        "Sortie : un PDF consultable qui conserve les images des pages et ajoute une couche de texte invisible. La marque FoxiFile est ajoutée au document téléchargé."
      ]
    },
    {
      heading: "Confidentialité",
      paragraphs: [
        "Vos fichiers sont traités localement dans votre navigateur et ne sont pas envoyés sur un serveur.",
        "Les fichiers originaux ne sont pas remplacés. L’outil crée un téléchargement distinct."
      ]
    }
  ]
};

export default content;