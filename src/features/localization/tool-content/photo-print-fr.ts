import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Imprimer plusieurs photos sur une seule page",
  intro: "Organisez vos photos sur des pages prêtes à imprimer et créez un PDF directement dans votre navigateur. Choisissez le format du papier, l’orientation, le nombre de photos par page, les marges et l’espacement. Vos photos restent sur votre appareil.",
  sections: [
    {
      heading: "Créer une mise en page pour vos photos",
      paragraphs: [
        "Photo Print vous permet de placer plusieurs images sur une même feuille au lieu d’imprimer chaque photo séparément. Choisissez le papier A4, A5 ou Letter, puis l’orientation portrait ou paysage.",
        "Choisissez 1, 2, 4, 6, 9, 12 ou 16 photos par page. Ajustez les marges et l’espace entre les images selon votre imprimante et votre papier."
      ]
    },
    {
      heading: "Ajuster ou remplir les photos",
      paragraphs: [
        "Utilisez Fit pour afficher la photo entière sans la recadrer. Choisissez Fill pour couvrir toute la zone disponible en recadrant les bords si nécessaire."
      ]
    },
    {
      heading: "Aperçu et exportation",
      bullets: [
        "Ajoutez plusieurs images et modifiez leur ordre avant l’impression.",
        "Retirez des photos individuelles de la mise en page.",
        "Prévisualisez les pages lorsque vous modifiez les paramètres.",
        "Exportez les pages au format PDF ou imprimez-les."
      ]
    },
    {
      heading: "Traitement privé dans le navigateur",
      paragraphs: [
        "Photo Print traite vos images localement dans votre navigateur. Vos photos ne sont pas envoyées à FoxiFile pour être traitées."
      ]
    }
  ]
};

export default content;