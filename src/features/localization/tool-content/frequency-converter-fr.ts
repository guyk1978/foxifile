import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertisseur de fréquence",
  intro: "Convertissez des valeurs de fréquence entre hertz, kilohertz, mégahertz, gigahertz, térahertz et tours par minute. Le résultat est mis à jour instantanément lorsque vous saisissez une valeur ou changez d’unité.",
  sections: [
    {
      heading: "Fonctionnement du convertisseur de fréquence",
      paragraphs: [
        "La fréquence mesure le nombre de répétitions d’un événement en une seconde. Cet outil convertit les unités SI courantes, les unités de haute fréquence utilisées en radio et en communication, ainsi que la vitesse de rotation exprimée en tours par minute (RPM)."
      ],
      bullets: [
        "Hertz (Hz) et kilohertz (kHz)",
        "Mégahertz (MHz), gigahertz (GHz) et térahertz (THz)",
        "Tours par minute (RPM)"
      ]
    },
    {
      heading: "Comment convertir une fréquence",
      paragraphs: [
        "Saisissez un nombre positif ou nul, choisissez les unités source et cible, et la valeur convertie apparaît automatiquement. Vous pouvez également modifier directement le résultat, inverser les unités ou rechercher et filtrer la liste."
      ],
      bullets: [
        "1 kHz = 1 000 Hz",
        "1 MHz = 1 000 000 Hz",
        "1 GHz = 1 000 000 000 Hz",
        "1 RPM = 1/60 Hz"
      ]
    },
    {
      heading: "Comprendre les RPM et les hertz",
      paragraphs: [
        "Les RPM indiquent le nombre de rotations complètes par minute, tandis que les hertz indiquent les cycles par seconde. Une rotation par minute équivaut à 1/60 de cycle par seconde. Cette conversion suppose un cycle par rotation."
      ]
    },
    {
      heading: "Enregistrer les conversions et l’historique récent",
      paragraphs: [
        "Enregistrez vos conversions fréquentes avec un nom et une couleur personnalisés. Vous pouvez les recharger, les renommer, modifier leur couleur ou les supprimer. Les calculs récents peuvent également être rechargés."
      ]
    },
    {
      heading: "Confidentialité",
      paragraphs: [
        "Les conversions sont calculées localement dans votre navigateur. Les conversions enregistrées et l’historique restent dans votre navigateur et ne sont pas envoyés à un serveur."
      ]
    }
  ]
};

export default content;