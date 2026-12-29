import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Générateur de codes QR en lot",
  intro: "Créez plusieurs codes QR à partir d'une liste de textes, de liens ou de données de tableur. Importez des fichiers CSV ou Excel, choisissez les colonnes, personnalisez l'apparence et téléchargez les codes individuellement ou dans une archive ZIP.",
  sections: [
    {
      heading: "Qu'est-ce qu'un générateur de codes QR en lot ?",
      paragraphs: [
        "Un générateur en lot crée de nombreux codes QR distincts à partir d'une collection de valeurs en une seule opération. Au lieu de saisir chaque élément séparément, vous pouvez coller une liste ou importer un tableur.",
        "Chaque ligne non vide peut produire son propre code QR. Les valeurs en double restent des entrées distinctes."
      ]
    },
    {
      heading: "Ajouter vos données",
      paragraphs: [
        "Collez une liste contenant une valeur par ligne ou importez un fichier CSV ou Excel. Si le tableur comporte plusieurs colonnes, choisissez celle qui contient les données à encoder et, si nécessaire, une autre colonne pour les libellés."
      ],
      bullets: [
        "Collez des textes ou des adresses web, une valeur par ligne.",
        "Importez des fichiers CSV ou des classeurs Excel.",
        "Choisissez la feuille et la colonne de contenu si nécessaire.",
        "Utilisez une autre colonne pour nommer ou identifier les codes.",
        "Les lignes vides sont ignorées et les valeurs répétées sont conservées."
      ]
    },
    {
      heading: "Personnaliser et générer les codes QR",
      paragraphs: [
        "Définissez des paramètres communs pour tous les codes : couleurs de premier plan et d'arrière-plan, taille de l'image, marge et niveau de correction d'erreur. Ces paramètres sont appliqués à l'ensemble du lot."
      ],
      bullets: [
        "Vérifiez le nombre d'éléments pouvant être générés.",
        "Consultez l'aperçu et recherchez un élément précis.",
        "Téléchargez chaque code individuellement au format PNG.",
        "Créez une archive ZIP contenant toutes les images QR.",
        "Imprimez une feuille de codes avec leurs libellés."
      ]
    },
    {
      heading: "Comment utiliser le générateur en lot",
      bullets: [
        "Collez une liste ou importez un fichier CSV ou Excel.",
        "Pour un tableur, sélectionnez la feuille et la colonne de contenu.",
        "Choisissez éventuellement une colonne de libellés.",
        "Ajustez les paramètres des codes QR.",
        "Générez les codes et vérifiez les résultats.",
        "Téléchargez les images individuellement, créez une archive ZIP ou imprimez la feuille."
      ]
    },
    {
      heading: "Traitement local et confidentialité",
      paragraphs: [
        "Votre liste et vos tableurs sont traités localement dans votre navigateur. Les informations utilisées pour créer les codes QR ne sont pas téléversées vers FoxiFile ni envoyées à un service externe de génération de codes."
      ]
    }
  ]
};

export default content;