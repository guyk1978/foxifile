import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Comment organiser les pages d’un PDF",
  intro: "Réorganisez les pages d’un PDF, faites pivoter celles qui sont mal orientées et supprimez celles dont vous n’avez pas besoin. Prévisualisez vos modifications et enregistrez un nouveau PDF organisé.",
  sections: [
    {
      heading: "Que permet l’outil Organiser un PDF ?",
      paragraphs: [
        "Cet outil permet de modifier l’ordre des pages d’un document, de faire pivoter des pages individuellement et de supprimer les pages inutiles. Vous pouvez consulter les miniatures et ouvrir un aperçu agrandi avant l’enregistrement.",
        "L’outil crée un nouveau PDF selon l’ordre et les rotations que vous avez choisis. Le fichier original n’est pas écrasé."
      ]
    },
    {
      heading: "À qui s’adresse cet outil ?",
      paragraphs: [
        "Utilisez-le lorsque des pages numérisées sont dans le désordre, que certaines sont orientées de travers ou que le document contient des pages devenues inutiles. Il convient notamment aux rapports, formulaires, documents d’étude et fichiers numérisés."
      ]
    },
    {
      heading: "Comment l’utiliser ?",
      bullets: [
        "Importez un fichier PDF.",
        "Faites glisser les miniatures pour réorganiser les pages ou utilisez les flèches.",
        "Faites pivoter individuellement les pages dont l’orientation doit être corrigée.",
        "Supprimez les pages que vous ne souhaitez pas conserver.",
        "Ouvrez l’aperçu agrandi pour examiner une page et ajuster le zoom.",
        "Enregistrez le PDF organisé afin de créer et télécharger un nouveau fichier."
      ]
    },
    {
      heading: "Quels formats et quelles options sont pris en charge ?",
      paragraphs: [
        "L’outil traite un document PDF à la fois. Vous pouvez réorganiser, faire pivoter, supprimer et prévisualiser ses pages. Le document enregistré reprend l’ordre et les rotations sélectionnés."
      ]
    },
    {
      heading: "Que devient votre fichier ?",
      paragraphs: [
        "Votre PDF est traité localement dans votre navigateur. Il n’est pas envoyé sur notre serveur. Le résultat est généré dans le navigateur puis téléchargé sur votre appareil."
      ]
    }
  ]
};

export default content;