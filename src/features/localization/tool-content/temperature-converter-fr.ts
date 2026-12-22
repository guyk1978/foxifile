import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertisseur de température",
  intro: "Convertissez instantanément des températures entre Celsius, Fahrenheit et Kelvin. Saisissez une valeur, choisissez les unités et obtenez un résultat mis à jour automatiquement.",
  sections: [
    {
      heading: "Fonctionnalités de l’outil",
      paragraphs: [
        "Le convertisseur prend en charge les conversions entre Celsius (°C), Fahrenheit (°F) et Kelvin (K). Le résultat est recalculé lorsque vous modifiez la valeur ou les unités."
      ],
      bullets: [
        "Conversion dans les deux sens entre les trois échelles.",
        "Inversion des unités de départ et d’arrivée.",
        "Copie du résultat ou de l’expression complète de conversion."
      ]
    },
    {
      heading: "Comment utiliser le convertisseur",
      paragraphs: [
        "Saisissez une température, sélectionnez son unité, puis choisissez l’unité cible. Le résultat est calculé automatiquement. Utilisez la commande d’inversion pour changer le sens de la conversion."
      ]
    },
    {
      heading: "Conversions enregistrées et historique",
      paragraphs: [
        "Enregistrez vos conversions fréquentes avec un nom et une couleur personnalisés. Vous pouvez les charger, les renommer, modifier leur couleur ou les supprimer. Les conversions récentes restent également accessibles."
      ]
    },
    {
      heading: "Précision et valeurs valides",
      paragraphs: [
        "Les températures inférieures au zéro absolu ne sont pas valides. Le convertisseur vérifie la limite minimale de chaque échelle et évite les décimales inutiles."
      ]
    },
    {
      heading: "Confidentialité et stockage",
      paragraphs: [
        "Les conversions enregistrées et l’historique sont conservés localement dans votre navigateur avec IndexedDB. Ils ne sont pas envoyés à un serveur FoxiFile."
      ]
    }
  ]
};

export default content;