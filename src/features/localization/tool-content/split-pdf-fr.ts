import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Diviser des fichiers PDF",
  intro: "Divisez un document PDF en plusieurs fichiers PDF plus petits directement dans votre navigateur. Sélectionnez des pages individuelles ou des plages de pages, puis téléchargez tous les fichiers obtenus dans une seule archive ZIP.",
  sections: [
    {
      heading: "Que fait l’outil de division PDF ?",
      paragraphs: [
        "Cet outil divise un document PDF en plusieurs fichiers selon les groupes de pages que vous indiquez. Chaque groupe séparé par une virgule crée un fichier PDF distinct contenant les pages sélectionnées."
      ]
    },
    {
      heading: "À qui s’adresse cet outil ?",
      paragraphs: [
        "Il est utile pour séparer des chapitres, des formulaires, des factures, des sections précises ou des pages individuelles d’un PDF volumineux sans créer chaque document manuellement."
      ]
    },
    {
      heading: "Comment diviser un PDF ?",
      bullets: [
        "Sélectionnez un fichier PDF ou faites-le glisser dans la zone de dépôt.",
        "Saisissez les numéros de pages ou les plages à extraire, en séparant les groupes par des virgules.",
        "Indiquez une page individuelle, par exemple 5, ou une plage, par exemple 2-6.",
        "Combinez plusieurs groupes, par exemple : 1-3, 5, 8-10.",
        "Lancez la division et téléchargez l’archive ZIP."
      ]
    },
    {
      heading: "Plages de pages et fichiers obtenus",
      paragraphs: [
        "Chaque groupe séparé par une virgule devient un fichier PDF distinct. Par exemple, saisir 1-3, 5, 8-10 crée trois fichiers : le premier contient les pages 1 à 3, le deuxième la page 5 et le troisième les pages 8 à 10.",
        "L’outil vérifie que les plages sont valides et ne dépassent pas le nombre de pages du document. Les PDF générés sont regroupés dans une archive ZIP dont le nom reprend celui du fichier d’origine avec le suffixe -split.zip."
      ]
    },
    {
      heading: "Vos fichiers et votre confidentialité",
      paragraphs: [
        "Votre PDF est traité localement dans votre navigateur et n’est pas envoyé à un serveur. La division s’effectue sur votre appareil et vous pouvez enregistrer directement l’archive ZIP obtenue."
      ]
    }
  ]
};

export default content;