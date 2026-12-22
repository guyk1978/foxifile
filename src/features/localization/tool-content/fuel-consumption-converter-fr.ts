import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertisseur de consommation de carburant",
  intro: "Convertissez les valeurs de consommation et d'économie de carburant entre les unités métriques, américaines et britanniques. Modifiez l'un ou l'autre champ pour obtenir une conversion instantanée et conservez vos conversions et votre historique dans le navigateur.",
  sections: [
    {
      heading: "Comprendre la consommation et l'économie de carburant",
      paragraphs: [
        "La consommation de carburant indique la quantité de carburant utilisée par un véhicule sur une distance donnée. Les litres aux 100 kilomètres (L/100 km) mesurent la quantité nécessaire pour parcourir 100 kilomètres. Une valeur plus faible signifie une meilleure efficacité.",
        "L'économie de carburant indique la distance parcourue avec une quantité donnée de carburant. Les kilomètres par litre (km/L) et les miles par gallon (MPG) utilisent cette approche : une valeur plus élevée indique donc une meilleure efficacité."
      ]
    },
    {
      heading: "Comment convertir les unités",
      paragraphs: [
        "Saisissez une valeur dans l'un des champs, puis choisissez les unités source et cible. L'autre champ se met à jour automatiquement. Vous pouvez également inverser les unités pour changer le sens de la conversion.",
        "Le convertisseur prend en charge les litres aux 100 kilomètres, les kilomètres par litre, les miles par gallon américain et les miles par gallon impérial (britannique). Les gallons américains et impériaux ont des volumes différents : choisissez la bonne unité MPG."
      ],
      bullets: [
        "Litres aux 100 kilomètres (L/100 km)",
        "Kilomètres par litre (km/L)",
        "Miles par gallon américain (MPG US)",
        "Miles par gallon impérial (MPG UK)"
      ]
    },
    {
      heading: "Fonctionnalités utiles",
      bullets: [
        "Modifiez l'une ou l'autre valeur pour une conversion instantanée dans les deux sens.",
        "Recherchez des unités et filtrez-les par catégorie métrique, américaine ou britannique.",
        "Inversez les unités sélectionnées.",
        "Copiez la valeur convertie ou l'expression de conversion.",
        "Enregistrez des conversions avec un nom et une couleur personnalisés.",
        "Renommez, recolorez ou supprimez les conversions enregistrées.",
        "Consultez l'historique des conversions récentes."
      ]
    },
    {
      heading: "À qui s'adresse ce convertisseur ?",
      paragraphs: [
        "Il est utile aux conducteurs, propriétaires de véhicules, mécaniciens, voyageurs et à toute personne comparant des données d'efficacité énergétique, des caractéristiques de véhicules ou la consommation entre pays."
      ]
    },
    {
      heading: "Confidentialité",
      paragraphs: [
        "Les conversions, les éléments enregistrés et l'historique sont traités dans votre navigateur à l'aide du stockage local. Vos valeurs ne sont pas envoyées à un serveur."
      ]
    }
  ]
};

export default content;