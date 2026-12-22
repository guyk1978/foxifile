import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertisseur de longueur",
  intro: "Convertissez instantanément des longueurs et des distances entre les unités métriques, impériales, américaines et nautiques. Saisissez une valeur, choisissez les unités et le résultat se met à jour automatiquement.",
  sections: [
    {
      heading: "Comment convertir une longueur",
      paragraphs: [
        "Saisissez une valeur dans l'un des champs et choisissez les unités de départ et d'arrivée. L'autre valeur se met à jour automatiquement. Utilisez le bouton d'inversion pour changer le sens de la conversion."
      ]
    },
    {
      heading: "Unités de longueur prises en charge",
      bullets: [
        "Métriques : millimètres, centimètres, mètres et kilomètres.",
        "Impériales et américaines : pouces, pieds, yards et miles.",
        "Autres : milles nautiques."
      ]
    },
    {
      heading: "Enregistrer et réutiliser des conversions",
      paragraphs: [
        "Enregistrez les conversions fréquentes avec un nom et une couleur personnalisés. Vous pouvez charger, renommer, recolorer ou supprimer les éléments enregistrés, et retrouver les calculs récents."
      ]
    },
    {
      heading: "Copier et gérer l'historique",
      paragraphs: [
        "Copiez la valeur convertie ou l'expression complète. Les conversions enregistrées et l'historique récent sont stockés localement dans votre navigateur avec IndexedDB, et non dans un compte distant."
      ]
    }
  ]
};

export default content;