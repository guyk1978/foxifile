import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Extraire les images d’un PDF",
  intro: "Extrayez les objets image intégrés dans un PDF, prévisualisez les résultats, sélectionnez les images souhaitées et téléchargez-les au format PNG ou dans une archive ZIP.",
  sections: [
    {
      heading: "Extraire les images intégrées",
      paragraphs: [
        "Cet outil recherche les objets image intégrés dans un document PDF. Il ne convertit pas les pages entières du PDF en images.",
        "Les images extraites sont reconstruites et exportées au format PNG. Le fichier PNG exporté peut différer de l’encodage ou du format d’origine de l’image."
      ]
    },
    {
      heading: "Aperçu et téléchargement",
      bullets: [
        "Prévisualisez les images trouvées dans le PDF.",
        "Sélectionnez des images individuellement ou tous les résultats disponibles.",
        "Téléchargez une image au format PNG ou regroupez les images sélectionnées dans une archive ZIP."
      ]
    },
    {
      heading: "Éléments qui peuvent ne pas être extraits",
      paragraphs: [
        "Certaines représentations d’images dans les PDF ne sont pas prises en charge. Les images en ligne, les masques d’image, les opérateurs d’image répétés et certains formats peuvent ne pas être disponibles pour l’extraction.",
        "Le nombre d’images trouvées peut différer du nombre d’images visibles dans un PDF. Certains éléments visibles peuvent être dessinés à l’aide de graphiques vectoriels ou d’autres éléments PDF plutôt que sous forme d’objets image autonomes."
      ]
    },
    {
      heading: "Traitement local et privé",
      paragraphs: [
        "Votre PDF est traité localement dans votre navigateur. Le fichier n’est pas envoyé à FoxiFile."
      ]
    }
  ]
};

export default content;
