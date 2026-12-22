import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertisseur HTML en PDF",
  intro: "Convertissez des fichiers HTML et des archives ZIP contenant des pages web en documents PDF directement dans votre navigateur. Prévisualisez la page, puis imprimez-la ou téléchargez un PDF.",
  sections: [
    {
      heading: "Fonctionnement de l’outil",
      paragraphs: [
        "L’outil convertit un document HTML ou un projet HTML compatible contenu dans une archive ZIP en PDF. Les archives ZIP peuvent inclure des images, des feuilles de style et des polices locales utilisées par la page."
      ]
    },
    {
      heading: "Comment convertir HTML en PDF",
      bullets: [
        "Ajoutez un fichier HTML ou une archive ZIP contenant la page et ses ressources locales.",
        "Sélectionnez le document et vérifiez l’aperçu.",
        "Choisissez Imprimer pour ouvrir la boîte de dialogue d’impression du navigateur, ou Télécharger PDF pour créer un PDF A4 portrait.",
        "Enregistrez le PDF sur votre appareil."
      ]
    },
    {
      heading: "Confidentialité et sécurité",
      paragraphs: [
        "Les fichiers sont traités localement dans votre navigateur et ne sont pas téléversés. Pour des raisons de sécurité, les scripts, cadres intégrés, formulaires et liens actifs sont supprimés. Les ressources externes ne sont pas récupérées."
      ]
    },
    {
      heading: "Remarques importantes",
      paragraphs: [
        "La mise en page du PDF peut différer de la page d’origine selon ses styles, ses polices et le rendu du navigateur. Le téléchargement direct utilise des pages A4 en portrait et ne reproduit pas nécessairement chaque mise en page web à l’identique."
      ]
    }
  ]
};

export default content;