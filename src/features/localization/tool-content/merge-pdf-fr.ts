import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Fusionner des fichiers PDF",
  intro: "Regroupez plusieurs documents PDF dans un seul fichier directement dans votre navigateur. Ajoutez vos fichiers, organisez-les dans l'ordre souhaité et créez un PDF unique sans envoyer vos documents à un serveur.",
  sections: [
    {
      heading: "Que fait l'outil de fusion PDF ?",
      paragraphs: [
        "L'outil combine deux fichiers PDF ou plus en un seul document. Toutes les pages de chaque fichier sélectionné sont incluses dans le PDF obtenu et conservent leur ordre d'origine au sein de chaque document."
      ]
    },
    {
      heading: "À qui s'adresse cet outil ?",
      paragraphs: [
        "Il est utile pour regrouper des documents liés, comme des rapports, formulaires, factures, contrats ou documents numérisés, dans un seul PDF facile à conserver et à partager."
      ]
    },
    {
      heading: "Comment fusionner des fichiers PDF ?",
      bullets: [
        "Sélectionnez ou faites glisser au moins deux fichiers PDF dans la zone d'importation.",
        "Vérifiez la liste des fichiers sélectionnés.",
        "Utilisez les flèches haut et bas pour modifier leur ordre.",
        "Supprimez les fichiers que vous ne souhaitez pas inclure.",
        "Lancez la fusion et enregistrez le PDF obtenu."
      ]
    },
    {
      heading: "Ordre des fichiers et résultat",
      paragraphs: [
        "Les fichiers sont fusionnés dans l'ordre affiché dans la liste. Toutes les pages du premier fichier sont suivies de celles du deuxième, et ainsi de suite. Vous pouvez modifier cet ordre avant de lancer la fusion.",
        "Le document obtenu est téléchargé sous le nom foxifile-merged.pdf."
      ]
    },
    {
      heading: "Vos fichiers et votre confidentialité",
      paragraphs: [
        "Vos fichiers PDF sont traités localement dans votre navigateur et ne sont pas envoyés à un serveur. La fusion s'effectue sur votre appareil et vous pouvez enregistrer directement le document obtenu."
      ]
    }
  ]
};

export default content;