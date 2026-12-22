import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Flouter et masquer des images en ligne",
  intro: "Floutez, pixellisez ou recouvrez les zones sélectionnées d’un rectangle noir opaque. Modifiez vos images dans le navigateur et téléchargez les résultats au format PNG ou ZIP.",
  sections: [
    { heading: "Sélectionner une zone", paragraphs: ["Importez une image et faites glisser le curseur sur les zones à modifier. Vous pouvez créer plusieurs zones distinctes et les gérer individuellement."] },
    { heading: "Choisir un effet", bullets: ["Flou : adoucit les détails.", "Pixellisation : transforme les détails en mosaïque.", "Masquage : recouvre la zone d’un rectangle noir opaque."] },
    { heading: "Ajuster les zones", paragraphs: ["Modifiez l’intensité du flou ou la taille des pixels, sélectionnez des zones existantes, annulez la dernière action ou effacez toutes les zones."] },
    { heading: "Télécharger les images", paragraphs: ["Exportez une image au format PNG. Pour plusieurs images, téléchargez les résultats dans une archive ZIP."] },
    { heading: "Confidentialité et informations sensibles", paragraphs: ["Le flou et la pixellisation ne masquent pas toujours complètement les détails identifiants et ne constituent pas un masquage sécurisé. Pour les informations sensibles, utilisez le rectangle noir opaque et vérifiez l’image exportée avant de la partager. Les images sont traitées localement dans votre navigateur et ne sont pas envoyées."] },
    { heading: "Formats et limites", paragraphs: ["Compatible avec JPEG, PNG, WebP, BMP, HEIC et HEIF. Chaque fichier peut atteindre 40 Mo et l’image peut contenir jusqu’à 100 mégapixels."] }
  ]
};

export default content;