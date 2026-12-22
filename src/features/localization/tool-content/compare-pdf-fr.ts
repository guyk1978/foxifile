import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Comparer des documents PDF",
  intro: "Comparez deux versions d’un PDF pour repérer le texte ajouté, supprimé ou inchangé. FoxiFile compare le texte extrait page par page et présente les différences dans un rapport clair.",
  sections: [
    {
      heading: "À quoi sert l’outil de comparaison PDF ?",
      paragraphs: [
        "L’outil lit le texte d’un PDF original et d’une version mise à jour, puis compare les pages et les lignes correspondantes. Les résultats indiquent les lignes ajoutées ou supprimées ainsi que les pages qui présentent des changements."
      ]
    },
    {
      heading: "À qui s’adresse cet outil ?",
      paragraphs: [
        "Il est utile pour examiner les versions révisées de contrats, rapports, manuels, propositions et autres documents PDF contenant du texte. Il permet de repérer les changements entre une ancienne version et une version plus récente."
      ]
    },
    {
      heading: "Comment comparer deux fichiers PDF",
      bullets: [
        "Importez le PDF original dans la première zone.",
        "Importez le PDF mis à jour dans la deuxième zone.",
        "Lancez la comparaison et attendez l’extraction et la comparaison du texte.",
        "Consultez le résumé et la liste, page par page, des lignes ajoutées et supprimées."
      ]
    },
    {
      heading: "Fichiers pris en charge et limites",
      bullets: [
        "Les deux fichiers doivent être au format PDF.",
        "Chaque fichier peut peser jusqu’à 100 Mo et contenir au maximum 250 pages.",
        "La comparaison repose sur le texte extrait et associe les pages selon leur numéro.",
        "Les pages numérisées sans couche de texte extractible peuvent être signalées comme indisponibles. L’outil ne réalise pas de reconnaissance OCR.",
        "L’outil compare le contenu textuel, et non la mise en page, les images, les polices ou le formatage."
      ]
    },
    {
      heading: "Vos fichiers restent sur votre appareil",
      paragraphs: [
        "L’extraction et la comparaison du texte sont effectuées localement dans votre navigateur. Vos documents ne sont pas envoyés à un serveur. L’outil affiche un rapport et ne crée pas de PDF fusionné ou modifié."
      ]
    }
  ]
};

export default content;