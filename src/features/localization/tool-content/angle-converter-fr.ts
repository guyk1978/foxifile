import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertisseur d’angles",
  intro: "Convertissez des angles entre degrés, radians, grades, minutes d’arc, secondes d’arc et tours. Modifiez l’une ou l’autre des valeurs pour obtenir une conversion instantanée et enregistrez vos conversions dans le navigateur.",
  sections: [
    {
      heading: "Comprendre les unités d’angle",
      paragraphs: [
        "Un angle décrit la rotation entre deux directions. Les degrés et les radians sont largement utilisés en mathématiques, en sciences et en ingénierie. Les grades divisent un tour complet en 400 parties.",
        "Les minutes et secondes d’arc sont des subdivisions plus petites du degré. Un degré contient 60 minutes d’arc ou 3 600 secondes d’arc. Un tour représente une rotation complète."
      ]
    },
    {
      heading: "Comment convertir des angles",
      paragraphs: [
        "Saisissez une valeur dans l’un des champs et sélectionnez les unités source et cible. L’autre valeur est mise à jour automatiquement. Vous pouvez inverser les unités pour changer le sens de la conversion.",
        "Le convertisseur prend en charge six unités : degré, radian, grade, minute d’arc, seconde d’arc et tour. Les angles positifs et négatifs sont acceptés."
      ],
      bullets: [
        "360 degrés = 2π radians",
        "360 degrés = 400 grades",
        "360 degrés = 1 tour",
        "1 degré = 60 minutes d’arc",
        "1 degré = 3 600 secondes d’arc"
      ]
    },
    {
      heading: "Fonctionnalités utiles",
      bullets: [
        "Modifier l’une ou l’autre valeur pour une conversion instantanée dans les deux sens.",
        "Rechercher des unités et les filtrer par catégorie.",
        "Inverser les unités sélectionnées.",
        "Copier la valeur convertie ou l’expression de conversion.",
        "Enregistrer des conversions avec un nom et une couleur personnalisés.",
        "Renommer, recolorer ou supprimer les conversions enregistrées.",
        "Consulter l’historique récent."
      ]
    },
    {
      heading: "À qui s’adresse ce convertisseur ?",
      paragraphs: [
        "Il est utile aux étudiants, enseignants, ingénieurs, concepteurs, scientifiques et à toute personne travaillant avec la géométrie, la navigation, la rotation ou les mesures angulaires."
      ]
    },
    {
      heading: "Confidentialité",
      paragraphs: [
        "Les conversions, les éléments enregistrés et l’historique sont traités localement dans votre navigateur. Les valeurs ne sont pas envoyées à un serveur."
      ]
    }
  ]
};

export default content;