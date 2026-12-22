import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Supprimer les pages blanches d’un PDF",
  intro: "Analysez un PDF pour repérer les pages qui semblent blanches, vérifiez les résultats et supprimez les pages inutiles. Téléchargez un nouveau PDF contenant les pages restantes.",
  sections: [
    {
      heading: "À quoi sert l’outil de suppression des pages blanches ?",
      paragraphs: [
        "Cet outil analyse les pages d’un PDF et estime la quantité de contenu visible sur chacune d’elles. Il repère les pages qui semblent blanches, signale celles qui peuvent contenir très peu de contenu et vous permet de supprimer les pages sélectionnées dans un nouveau PDF.",
        "Le fichier d’origine n’est pas modifié. L’outil crée un PDF distinct contenant les pages que vous choisissez de conserver."
      ]
    },
    {
      heading: "À qui s’adresse cet outil ?",
      paragraphs: [
        "Il est utile lorsqu’un PDF contient des pages vides inutiles, par exemple après une numérisation, une fusion de documents ou un export de fichiers."
      ],
      bullets: [
        "Aux étudiants qui souhaitent nettoyer des notes et des supports de cours numérisés.",
        "Aux professionnels qui préparent des rapports et des documents à partager.",
        "À toute personne qui souhaite supprimer des pages vides avant d’imprimer ou d’archiver un PDF."
      ]
    },
    {
      heading: "Comment supprimer les pages blanches",
      paragraphs: [
        "Ajoutez un PDF et attendez la fin de l’analyse des pages. Choisissez la sélection automatique ou vérifiez les pages manuellement avant de créer le document nettoyé."
      ],
      bullets: [
        "En mode automatique, les pages identifiées comme blanches sont sélectionnées pour être supprimées.",
        "En mode vérification, examinez les miniatures et sélectionnez ou désélectionnez chaque page individuellement.",
        "Utilisez Tout sélectionner ou Tout désélectionner pour modifier rapidement la sélection en mode vérification.",
        "Ouvrez l’aperçu d’une page pour l’examiner en plus grand, régler le zoom et passer d’une page à l’autre.",
        "Vérifiez les pages sélectionnées et assurez-vous qu’il en restera au moins une.",
        "Choisissez Supprimer et télécharger pour créer le PDF nettoyé. Vous pourrez télécharger à nouveau le résultat si nécessaire."
      ]
    },
    {
      heading: "Détection et fichiers pris en charge",
      paragraphs: [
        "L’outil accepte un seul fichier PDF à la fois. Il analyse les images rendues des pages afin d’estimer la quantité de contenu non blanc sur chacune. Les pages sont classées comme blanches, suspectes ou contenant du contenu.",
        "La sélection automatique concerne les pages classées comme blanches. Les pages suspectes ne sont pas sélectionnées automatiquement et doivent donc être vérifiées attentivement. La détection repose sur le contenu visuel et ne garantit pas de repérer toutes les pages vides ni d’interpréter correctement chaque marque très pâle, élément clair ou mise en page inhabituelle.",
        "Le résultat est un nouveau PDF créé à partir des pages conservées, dans leur ordre d’origine. L’outil supprime des pages sans réécrire le contenu visible des pages conservées."
      ]
    },
    {
      heading: "Votre confidentialité avant tout",
      paragraphs: [
        "Votre PDF est lu, analysé et traité localement dans votre navigateur. Le document n’est pas envoyé au serveur FoxiFile pour détecter ou supprimer les pages blanches.",
        "Le PDF d’origine reste inchangé. Téléchargez le nouveau PDF pour l’enregistrer sur votre appareil."
      ]
    }
  ]
};

export default content;