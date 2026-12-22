import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Aplatir un PDF",
  intro: "Transformez les champs de formulaire interactifs d’un PDF en contenu statique ou convertissez chaque page en image dans un nouveau PDF. Choisissez la méthode adaptée à votre document.",
  sections: [
    {
      heading: "Choisir la méthode d’aplatissement",
      paragraphs: [
        "L’aplatissement des champs de formulaire transforme les champs interactifs pris en charge en contenu statique sur la page. Le reste de la page n’est pas converti en image.",
        "L’aplatissement complet effectue le rendu de chaque page en image PNG, puis insère ces images dans un nouveau PDF. Le contenu des pages devient statique et le texte du document obtenu ne peut plus être sélectionné ni recherché."
      ]
    },
    {
      heading: "Comment utiliser l’outil",
      bullets: [
        "Importez un fichier PDF.",
        "Choisissez Aplatir les champs de formulaire ou Tout aplatir.",
        "Avec l’aplatissement complet, choisissez une qualité de 1,5×, 2× ou 3×.",
        "Lancez le traitement et téléchargez le PDF aplati."
      ]
    },
    {
      heading: "Qualité et compatibilité",
      paragraphs: [
        "Une qualité de rendu supérieure peut produire des images plus nettes, mais aussi augmenter la taille du fichier et les ressources nécessaires au traitement. Les pages très grandes peuvent dépasser les limites de pixels ou de dimensions du canevas.",
        "Le mode des champs de formulaire ne prend pas en charge les formulaires XFA et nécessite que le PDF contienne des champs de formulaire. Si le document n’en contient pas, utilisez l’autre mode s’il répond à vos besoins."
      ]
    },
    {
      heading: "Vos fichiers restent privés",
      paragraphs: [
        "Le traitement du PDF s’effectue localement dans votre navigateur. Votre fichier n’est pas envoyé à un serveur."
      ]
    }
  ]
};

export default content;