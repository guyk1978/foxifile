import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertisseur de temps",
  intro: "Convertissez des durées entre unités courantes, unités calendaires et unités de temps très petites ou très grandes. Saisissez une valeur, choisissez les unités et obtenez le résultat équivalent.",
  sections: [
    {
      heading: "Unités disponibles",
      paragraphs: ["Convertissez entre secondes, minutes, heures, jours, semaines, mois moyens, années moyennes, millisecondes, microsecondes et décennies moyennes."]
    },
    {
      heading: "Comment utiliser le convertisseur",
      bullets: ["Saisissez une valeur positive ou nulle.", "Choisissez l'unité de départ et l'unité d'arrivée.", "Inversez les unités pour changer le sens de la conversion.", "Enregistrez les conversions utiles pour les retrouver plus tard."]
    },
    {
      heading: "Comprendre les unités calendaires moyennes",
      paragraphs: ["Les mois, les années et les décennies utilisent des durées grégoriennes moyennes. Elles conviennent aux conversions générales de durée, mais ne correspondent pas à la durée exacte d'un mois donné ni au temps entre deux dates précises."]
    },
    {
      heading: "Conversions enregistrées et historique",
      paragraphs: ["Enregistrez des conversions avec un nom, renommez-les, changez leur couleur ou supprimez-les. Le convertisseur conserve également un historique pouvant contenir jusqu'à 50 conversions récentes, que vous pouvez recharger."]
    },
    {
      heading: "Vos données restent dans votre navigateur",
      paragraphs: ["Les conversions enregistrées et l'historique sont stockés localement dans votre navigateur avec IndexedDB. Ils ne sont pas envoyés à FoxiFile."]
    }
  ]
};

export default content;