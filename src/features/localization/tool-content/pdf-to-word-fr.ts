import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Comment convertir un PDF en Word",
  intro: "Convertissez des documents PDF en fichiers Word modifiables. Traitez plusieurs PDF, téléchargez chaque fichier DOCX séparément ou regroupez les documents convertis dans une archive ZIP.",
  sections: [
    {
      heading: "Que fait l’outil PDF vers Word ?",
      paragraphs: [
        "L’outil convertit des documents PDF en fichiers DOCX modifiables. Vous pouvez ajouter plusieurs PDF et les convertir individuellement ou traiter toute la liste à la suite.",
        "Le rapport de conversion peut signaler le contenu supprimé, dégradé ou remplacé pendant la conversion afin de vous permettre de vérifier les éventuelles différences dans le document obtenu."
      ]
    },
    {
      heading: "À qui s’adresse cet outil ?",
      paragraphs: [
        "Cet outil est utile lorsque vous souhaitez continuer à modifier dans Microsoft Word ou une autre application compatible DOCX le texte d’un PDF. Il convient aux rapports, documents, formulaires et autres PDF contenant du texte sélectionnable."
      ]
    },
    {
      heading: "Comment utiliser l’outil ?",
      bullets: [
        "Importez un ou plusieurs fichiers PDF.",
        "Si un PDF est protégé par un mot de passe, saisissez-le lorsque cela vous est demandé.",
        "Convertissez un fichier individuellement ou lancez la conversion de tous les fichiers de la liste.",
        "Vérifiez l’état de conversion de chaque fichier et les éventuelles modifications de contenu signalées.",
        "Téléchargez chaque fichier DOCX séparément ou téléchargez tous les documents terminés dans une archive ZIP."
      ]
    },
    {
      heading: "Quels formats et options sont pris en charge ?",
      paragraphs: [
        "Le format d’entrée est PDF et le format de sortie est DOCX. Plusieurs PDF peuvent être traités à la suite. Les documents convertis peuvent être téléchargés individuellement ou regroupés dans un fichier ZIP.",
        "L’outil extrait le texte sélectionnable. Les PDF numérisés qui ne contiennent que des images nécessitent une reconnaissance OCR avant la conversion. Cet outil ne fournit pas de fonction OCR. Le rapport peut signaler le contenu qui n’a pas pu être entièrement conservé."
      ]
    },
    {
      heading: "Que deviennent vos fichiers ?",
      paragraphs: [
        "Vos PDF sont traités localement dans votre navigateur et ne sont pas envoyés à notre serveur. Les documents Word et l’archive ZIP sont générés dans votre navigateur pour être téléchargés sur votre appareil."
      ]
    }
  ]
};

export default content;