import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertisseur de couple",
  intro: "Convertissez des valeurs de couple entre les unités métriques, impériales et gravitationnelles. La conversion fonctionne dans les deux sens et vos conversions enregistrées ainsi que votre historique récent restent dans le navigateur.",
  sections: [
    {
      heading: "Qu'est-ce que le couple ?",
      paragraphs: [
        "Le couple décrit l'effet de rotation d'une force autour d'un axe ou d'un pivot. Il dépend de la force appliquée et de la distance perpendiculaire entre l'axe et la ligne d'action de la force."
      ]
    },
    {
      heading: "Comment convertir les unités de couple",
      paragraphs: [
        "Saisissez une valeur dans l'un des champs, puis choisissez les unités de départ et d'arrivée. L'autre champ se met à jour automatiquement. Vous pouvez également inverser les unités pour changer le sens de la conversion.",
        "Le calcul utilise le facteur de chaque unité par rapport au newton-mètre afin de garantir des résultats cohérents entre toutes les unités prises en charge."
      ],
      bullets: [
        "Newton-mètre (Nm)",
        "Kilonewton-mètre (kNm)",
        "Livre-pied (lb-ft)",
        "Livre-pouce (lb-in)",
        "Kilogramme-force mètre (kgf·m)"
      ]
    },
    {
      heading: "Fonctionnalités utiles",
      bullets: [
        "Modifiez l'une ou l'autre valeur pour une conversion instantanée dans les deux sens.",
        "Recherchez des unités et filtrez-les par catégorie.",
        "Copiez la valeur convertie ou l'expression de conversion.",
        "Enregistrez des conversions avec un nom et une couleur personnalisés.",
        "Renommez, recolorez ou supprimez les conversions enregistrées.",
        "Consultez les conversions récentes."
      ]
    },
    {
      heading: "À qui s'adresse ce convertisseur ?",
      paragraphs: [
        "Il est utile aux ingénieurs, mécaniciens, étudiants et techniciens qui travaillent avec des systèmes rotatifs, des fixations, des moteurs, des outils ou des spécifications mécaniques."
      ]
    },
    {
      heading: "Confidentialité",
      paragraphs: [
        "Les conversions et les éléments enregistrés sont traités dans votre navigateur. Vos valeurs ne sont pas envoyées à un serveur."
      ]
    }
  ]
};

export default content;