import type { ToolContent } from "./types";

const content: ToolContent = {
title: "Convertisseur d’énergie",
intro: "Convertissez des valeurs d’énergie entre joules, calories, wattheures, kilowattheures et BTU. Les résultats sont actualisés instantanément dans votre navigateur.",
sections: [{
bullets: ["Joule (J) et kilojoule (kJ)", "Calorie (cal) et kilocalorie (kcal)", "Wattheure (Wh) et kilowattheure (kWh)", "British thermal unit (BTU)"],
paragraphs: ["Convertissez sept unités d’énergie réparties entre les catégories métrique et SI, thermique et électrique."],
heading: "Unités disponibles"
}, {
paragraphs: ["Saisissez une valeur, choisissez les unités source et cible, puis consultez le résultat. Inversez les unités pour changer le sens de conversion. Vous pouvez copier le résultat ou l’expression de conversion."],
heading: "Utiliser le convertisseur"
}, {
paragraphs: ["Enregistrez des conversions utiles avec un nom et une couleur personnalisés. Renommez-les, changez leur couleur, supprimez-les ou retrouvez les conversions récentes."],
heading: "Enregistrer des conversions"
}, {
paragraphs: ["Les calculs sont effectués dans votre navigateur. Les conversions enregistrées et l’historique restent dans le stockage local du navigateur et ne sont pas téléversés."],
heading: "Confidentialité"
}]
};

export default content;