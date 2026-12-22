import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertisseur de vitesse",
  intro: "Convertissez des mesures de vitesse entre les unités métriques, impériales, nautiques et spécialisées. Saisissez une valeur pour obtenir immédiatement la vitesse équivalente.",
  sections: [
    {
      heading: "Qu'est-ce qu'un convertisseur de vitesse ?",
      paragraphs: [
        "Un convertisseur de vitesse transforme une mesure d'une unité vers une autre tout en conservant la même vitesse physique.",
        "Cet outil prend en charge les kilomètres par heure, les mètres par seconde, les miles par heure, les pieds par seconde, les nœuds et le Mach."
      ]
    },
    {
      heading: "Comment convertir une vitesse",
      bullets: [
        "Saisissez une valeur de vitesse positive ou nulle dans l'un des champs.",
        "Choisissez les unités de départ et d'arrivée.",
        "La valeur équivalente est calculée automatiquement.",
        "Utilisez la commande d'inversion pour changer le sens de la conversion.",
        "Copiez le résultat ou l'expression complète de conversion."
      ]
    },
    {
      heading: "Enregistrer et retrouver des conversions",
      paragraphs: [
        "Enregistrez les conversions fréquentes avec un nom et une couleur personnalisés. Vous pouvez les charger, les renommer, modifier leur couleur ou les supprimer.",
        "L'historique des conversions récentes est également disponible pour une consultation rapide."
      ]
    },
    {
      heading: "À qui s'adresse cet outil ?",
      paragraphs: [
        "Il est utile aux étudiants, conducteurs, voyageurs, sportifs, marins et à toute personne qui compare différentes unités de vitesse."
      ]
    },
    {
      heading: "Confidentialité et stockage",
      paragraphs: [
        "Les conversions sont calculées dans votre navigateur. Les conversions enregistrées et l'historique sont stockés localement à l'aide d'IndexedDB et ne sont pas envoyés à un serveur."
      ]
    }
  ]
};

export default content;