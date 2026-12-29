import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Comparer des dossiers",
  intro: "Comparez deux dossiers pour repérer les fichiers ajoutés, supprimés, modifiés ou identiques. FoxiFile compare leur contenu avec SHA-256 directement dans votre navigateur et permet de télécharger un rapport CSV.",
  sections: [
    {
      heading: "À quoi sert Comparer des dossiers ?",
      paragraphs: [
        "L’outil compare les chemins relatifs et le contenu des fichiers de deux dossiers sélectionnés, y compris ceux des sous-dossiers. Il utilise des empreintes SHA-256 pour déterminer si des fichiers ayant le même chemin possèdent un contenu identique."
      ]
    },
    {
      heading: "Comprendre les résultats",
      bullets: [
        "Ajouté : le fichier existe uniquement dans le deuxième dossier.",
        "Manquant : le fichier existe uniquement dans le premier dossier.",
        "Modifié : le fichier existe dans les deux dossiers, mais son contenu diffère.",
        "Identique : le fichier existe dans les deux dossiers et son contenu est identique."
      ]
    },
    {
      heading: "Comment comparer deux dossiers",
      bullets: [
        "Sélectionnez le premier dossier.",
        "Sélectionnez le deuxième dossier.",
        "Lancez la comparaison et attendez la fin du calcul des empreintes.",
        "Filtrez les résultats par statut pour examiner certaines différences.",
        "Téléchargez le rapport de comparaison au format CSV."
      ]
    },
    {
      heading: "Traitement privé dans le navigateur",
      paragraphs: [
        "Le contenu des dossiers est lu et comparé localement dans votre navigateur. Vos fichiers ne sont pas envoyés à FoxiFile. Les empreintes SHA-256 sont calculées dans le navigateur pour comparer le contenu des fichiers."
      ]
    }
  ]
};

export default content;
