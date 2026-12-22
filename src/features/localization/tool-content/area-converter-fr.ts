import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertisseur de surface",
  intro: "Convertissez des mesures de surface entre les unités métriques, impériales, américaines et les unités foncières.",
  sections: [
    {
      heading: "Fonctionnement du convertisseur",
      paragraphs: [
        "Convertissez des millimètres carrés, centimètres carrés, mètres carrés, kilomètres carrés, pouces carrés, pieds carrés, yards carrés, miles carrés, hectares et acres.",
        "Le résultat se met à jour lorsque vous modifiez la valeur ou les unités."
      ]
    },
    {
      heading: "Comment convertir une surface",
      bullets: [
        "Saisissez la valeur à convertir.",
        "Choisissez l'unité de départ et l'unité d'arrivée.",
        "Consultez la valeur convertie dans le champ de résultat.",
        "Utilisez la commande d'inversion pour changer le sens de la conversion."
      ]
    },
    {
      heading: "Unités métriques, impériales et foncières",
      paragraphs: [
        "Le convertisseur comprend les unités de surface métriques et impériales courantes, ainsi que les hectares et les acres.",
        "Les conversions reposent sur des facteurs exprimés en mètres carrés. Les valeurs négatives ne sont pas acceptées."
      ]
    },
    {
      heading: "Enregistrer et retrouver des conversions",
      paragraphs: [
        "Enregistrez une conversion avec un nom et une couleur personnalisés pour la réutiliser.",
        "Les conversions récentes sont également conservées dans votre navigateur et apparaissent dans l'historique."
      ]
    },
    {
      heading: "Confidentialité et stockage local",
      paragraphs: [
        "Les conversions enregistrées et l'historique sont stockés localement dans votre navigateur avec IndexedDB. Ils ne sont pas envoyés aux serveurs de FoxiFile."
      ]
    }
  ]
};

export default content;