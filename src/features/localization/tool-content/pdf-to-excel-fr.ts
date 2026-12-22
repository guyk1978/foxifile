import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertir des tableaux PDF en Excel",
  intro: "Extrayez le texte sélectionnable d’un PDF et organisez les lignes détectées dans un classeur Excel. Chaque page contenant des lignes détectées devient une feuille distincte.",
  sections: [
    { heading: "Que fait cet outil ?", paragraphs: ["Il lit la position du texte sur chaque page du PDF, regroupe les éléments proches en lignes et exporte les données dans un fichier XLSX."] },
    { heading: "À qui s’adresse-t-il ?", paragraphs: ["Il est utile lorsque le PDF contient du texte sélectionnable organisé en lignes ou en tableaux simples que vous souhaitez modifier dans Excel."] },
    { heading: "Comment l’utiliser ?", bullets: ["Importez un seul fichier PDF.", "Vérifiez les pages où des lignes ont été détectées et ouvrez un aperçu si nécessaire.", "Exportez les données extraites dans un classeur Excel."] },
    { heading: "Formats et limites", paragraphs: ["Entrée : PDF. Sortie : XLSX. Chaque page contenant des lignes détectées devient une feuille distincte. La détection repose sur la position du texte ; les mises en page complexes peuvent donc être mal reproduites. Les PDF numérisés sans texte sélectionnable et les fichiers protégés par mot de passe ne sont pas pris en charge."] },
    { heading: "Vos fichiers et votre confidentialité", paragraphs: ["Le PDF est traité localement dans votre navigateur. Il n’est pas envoyé aux serveurs de FoxiFile."] }
  ]
};

export default content;