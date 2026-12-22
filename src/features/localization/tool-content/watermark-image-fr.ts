import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Ajouter un filigrane aux images",
  intro: "Protégez vos images ou renforcez votre identité visuelle en ajoutant un filigrane textuel ou une image. Personnalisez son apparence, sa position et sa disposition, puis prévisualisez le résultat avant l’exportation.",
  sections: [
    {
      heading: "Fonctionnalités de cet outil",
      bullets: [
        "Ajouter un filigrane textuel ou utiliser une image, comme un logo.",
        "Personnaliser la couleur, la police, la taille, l’opacité et la rotation.",
        "Placer un seul filigrane ou le répéter sur toute l’image selon une disposition en mosaïque.",
        "Choisir une position prédéfinie ou déplacer le filigrane directement dans l’aperçu.",
        "Exporter les images filigranées au format PNG ou JPG."
      ]
    },
    {
      heading: "Comment ajouter un filigrane",
      paragraphs: [
        "Importez une ou plusieurs images. Choisissez un filigrane textuel ou une image, puis ajustez son apparence et son emplacement.",
        "Vérifiez le résultat dans l’aperçu en direct. En mode filigrane unique, vous pouvez le faire glisser librement. Lorsque le résultat vous convient, choisissez le format de sortie et exportez vos images."
      ]
    },
    {
      heading: "Traitement par lots",
      paragraphs: [
        "Vous pouvez importer plusieurs images et leur appliquer les mêmes paramètres de filigrane. Exportez-les ensemble dans une archive ZIP ou téléchargez chaque image séparément."
      ]
    },
    {
      heading: "Confidentialité et traitement local",
      paragraphs: [
        "Vos images sont traitées localement dans votre navigateur et ne sont pas téléversées sur un serveur. Vous pouvez ajouter un filigrane et exporter les résultats sans envoyer vos fichiers vers un service de stockage en ligne."
      ]
    }
  ]
};

export default content;
