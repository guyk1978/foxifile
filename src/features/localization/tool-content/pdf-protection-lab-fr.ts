import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Protéger certaines pages d’un PDF",
  intro: "Choisissez les pages à protéger, définissez un mot de passe commun pour ces pages et créez une archive .foxipdf de FoxiFile. Vous pourrez ensuite prévisualiser les pages ou restaurer le document au format PDF classique après avoir déverrouillé les pages protégées.",
  sections: [
    {
      heading: "Que fait cet outil ?",
      paragraphs: [
        "PDF Protection Lab vous permet de sélectionner certaines pages d’un PDF et de les protéger par mot de passe. Chaque page sélectionnée est chiffrée séparément dans une archive FoxiFile.",
        "Les pages non sélectionnées restent sans protection et peuvent être consultées sans mot de passe."
      ]
    },
    {
      heading: "À qui s’adresse cet outil ?",
      bullets: [
        "Aux personnes qui souhaitent limiter l’accès à certaines pages seulement.",
        "À celles et ceux qui veulent laisser certaines pages accessibles tout en protégeant les autres.",
        "Aux utilisateurs qui souhaitent ouvrir une archive protégée ultérieurement ou la restaurer en PDF classique."
      ]
    },
    {
      heading: "Comment protéger les pages sélectionnées",
      bullets: [
        "Importez un fichier PDF et attendez l’affichage de ses pages.",
        "Sélectionnez les pages à protéger. Vous pouvez utiliser les options Tout sélectionner ou Effacer la sélection.",
        "Saisissez un mot de passe d’au moins 8 caractères et confirmez-le. Le même mot de passe sera utilisé pour toutes les pages sélectionnées lors de cette opération.",
        "Lancez la protection et attendez le chiffrement et la validation des pages.",
        "Téléchargez l’archive .foxipdf et conservez votre mot de passe en lieu sûr."
      ]
    },
    {
      heading: "Ouvrir ou restaurer une archive FoxiFile",
      paragraphs: [
        "Vous pouvez ouvrir une archive .foxipdf dans le lecteur pour parcourir ses pages. Les pages non protégées sont consultables directement. Pour afficher une page protégée, vous devez d’abord la déverrouiller avec son mot de passe.",
        "Vous pouvez également restaurer le document complet sous forme de PDF classique. Saisissez le ou les mots de passe nécessaires pour toutes les pages protégées, puis téléchargez le PDF restauré.",
        "La restauration accepte un mot de passe commun ou des mots de passe distincts pour chaque page protégée lorsque l’archive a été créée avec différents mots de passe."
      ]
    },
    {
      heading: "Format de fichier et remarques sur les mots de passe",
      paragraphs: [
        "La protection crée une archive .foxipdf, un format propre à FoxiFile et non un PDF standard. Elle ne peut pas être ouverte directement avec un lecteur PDF classique.",
        "Le processus actuel de protection utilise un seul mot de passe commun pour toutes les pages sélectionnées au cours d’une même opération. Lors de la restauration, des mots de passe distincts peuvent être saisis si l’archive contient des pages protégées avec des mots de passe différents.",
        "Pour obtenir un PDF classique, ouvrez l’archive dans FoxiFile et terminez le processus de restauration."
      ]
    },
    {
      heading: "Votre confidentialité",
      paragraphs: [
        "Vos fichiers sont traités localement dans votre navigateur et ne sont pas envoyés sur un serveur. Le PDF d’origine reste sur votre appareil et vous pouvez télécharger directement l’archive créée."
      ]
    }
  ]
};

export default content;