import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertisseur de poids",
  intro: "Convertissez des poids et des masses entre unités métriques, impériales, américaines et spécialisées. Obtenez des résultats instantanés, enregistrez des conversions utiles et retrouvez vos calculs récents.",
  sections: [
    {
      heading: "Fonctionnalités de cet outil",
      paragraphs: [
        "Convertissez entre 16 unités de poids et de masse, des microgrammes et milligrammes aux kilogrammes, tonnes, livres, onces et unités spécialisées comme le carat, le grain et l’once troy.",
        "Le convertisseur utilise les définitions et les facteurs de conversion intégrés à l’outil."
      ]
    },
    {
      heading: "Comment convertir un poids",
      bullets: [
        "Saisissez une valeur numérique positive ou nulle.",
        "Choisissez les unités de départ et d’arrivée à l’aide des sélecteurs avec recherche.",
        "Le résultat s’actualise pendant la saisie.",
        "Inversez les unités ou copiez le résultat et l’expression de conversion."
      ]
    },
    {
      heading: "Catégories d’unités",
      paragraphs: [
        "Parcourez les catégories Métrique, Impériale et américaine, et Spécialisée. Recherchez une unité par son nom ou son symbole."
      ]
    },
    {
      heading: "Enregistrer et retrouver des conversions",
      paragraphs: [
        "Enregistrez vos conversions fréquentes avec un nom et une couleur personnalisés. Vous pouvez les charger, les renommer, modifier leur couleur ou les supprimer.",
        "Les calculs récents sont également conservés dans le navigateur, jusqu’à 50 conversions."
      ]
    },
    {
      heading: "À qui s’adresse cet outil ?",
      paragraphs: [
        "Utile pour les mesures quotidiennes, la cuisine, l’éducation, les achats, les sciences, la bijouterie et toute tâche nécessitant une conversion d’unités de poids."
      ]
    },
    {
      heading: "Confidentialité et stockage dans le navigateur",
      paragraphs: [
        "Les conversions enregistrées et les calculs récents sont stockés dans IndexedDB dans votre navigateur. Ils restent dans ce navigateur et ne sont pas envoyés dans le cadre de la conversion."
      ]
    }
  ]
};

export default content;