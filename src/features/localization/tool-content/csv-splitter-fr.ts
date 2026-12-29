import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Diviseur CSV",
  intro: "Divisez un grand fichier CSV en fichiers plus petits en définissant le nombre maximal de lignes de données par partie. Chaque partie conserve la ligne d’en-tête d’origine et le traitement reste dans votre navigateur.",
  sections: [
    {
      heading: "À quoi sert le diviseur CSV ?",
      paragraphs: [
        "L’outil répartit un fichier CSV entre plusieurs fichiers plus petits. Choisissez le nombre maximal de lignes de données par fichier pour créer des parties numérotées."
      ]
    },
    {
      heading: "En-têtes et format CSV",
      bullets: [
        "La ligne d’en-tête d’origine est répétée au début de chaque partie.",
        "L’en-tête n’est pas compté dans le nombre de lignes de données.",
        "Les virgules, guillemets, guillemets échappés et retours à la ligne dans les champs entre guillemets sont conservés."
      ]
    },
    {
      heading: "Comment diviser un fichier CSV",
      bullets: [
        "Sélectionnez un fichier CSV sur votre appareil.",
        "Saisissez le nombre maximal de lignes de données par fichier.",
        "Sélectionnez Diviser le CSV pour créer les parties.",
        "Téléchargez chaque partie séparément ou toutes les parties dans une archive ZIP."
      ]
    },
    {
      heading: "Traitement privé dans le navigateur",
      paragraphs: [
        "Votre fichier CSV est lu et traité localement dans votre navigateur. Il n’est pas envoyé à FoxiFile et le fichier d’origine n’est pas modifié."
      ]
    }
  ]
};

export default content;