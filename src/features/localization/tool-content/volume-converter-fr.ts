import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertisseur de volume",
  intro: "Convertissez instantanément des volumes de liquides entre les unités métriques, américaines et impériales. Saisissez une valeur, choisissez les unités et obtenez un résultat mis à jour automatiquement.",
  sections: [
    {
      heading: "Comment convertir un volume",
      paragraphs: [
        "Saisissez une valeur dans l'un des champs et sélectionnez les unités de départ et d'arrivée. L'autre valeur est mise à jour automatiquement. Utilisez le bouton d'inversion pour changer le sens de la conversion."
      ]
    },
    {
      heading: "Unités de volume prises en charge",
      bullets: [
        "Système métrique : millilitres, litres et mètres cubes.",
        "Système américain : cuillères à café, cuillères à soupe, onces liquides, tasses, pintes, quarts et gallons.",
        "Système impérial : onces liquides, pintes et gallons."
      ]
    },
    {
      heading: "Enregistrer et réutiliser des conversions",
      paragraphs: [
        "Enregistrez les conversions fréquentes avec un nom et une couleur personnalisés. Vous pouvez les charger, les renommer, changer leur couleur ou les supprimer, et retrouver vos calculs récents."
      ]
    },
    {
      heading: "Copier et gérer l'historique",
      paragraphs: [
        "Copiez la valeur convertie ou l'expression complète. Les conversions enregistrées et l'historique récent sont stockés localement dans votre navigateur avec IndexedDB, et non dans un compte distant. L'historique conserve jusqu'à 50 conversions."
      ]
    }
  ]
};

export default content;