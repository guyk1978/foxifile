import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Extraire des pages PDF en ligne",
  intro: "Sélectionnez les pages dont vous avez besoin dans un PDF et créez un nouveau document contenant uniquement ces pages. Exportez votre sélection dans un seul PDF ou dans des fichiers PDF séparés regroupés dans une archive ZIP.",
  sections: [
    {
      heading: "Que fait l’outil d’extraction de pages PDF ?",
      paragraphs: [
        "Cet outil vous permet de sélectionner des pages précises d’un document PDF et de créer de nouveaux fichiers PDF à partir de votre sélection. Vous pouvez conserver uniquement les pages nécessaires sans modifier le document d’origine.",
        "Toutes les pages sont sélectionnées par défaut. Vous pouvez modifier la sélection page par page ou saisir des numéros et des plages de pages."
      ]
    },
    {
      heading: "À qui s’adresse cet outil ?",
      paragraphs: [
        "Il est utile lorsque vous avez besoin d’une partie seulement d’un document PDF, plutôt que du fichier entier."
      ],
      bullets: [
        "Les étudiants qui souhaitent rassembler certaines pages de leurs supports de cours.",
        "Les professionnels qui préparent des sections précises de rapports ou de documents.",
        "Toute personne qui souhaite séparer, partager ou organiser des pages sélectionnées."
      ]
    },
    {
      heading: "Comment extraire des pages d’un PDF",
      paragraphs: [
        "Ajoutez un PDF, choisissez les pages à conserver, puis sélectionnez le mode d’enregistrement des résultats."
      ],
      bullets: [
        "Cochez ou décochez des pages dans la grille des numéros de page.",
        "Utilisez Select All ou Deselect All pour modifier rapidement la sélection.",
        "Saisissez des numéros ou des plages, par exemple : 1, 3, 5-8, 12.",
        "Choisissez un PDF unique regroupant les pages ou des fichiers PDF séparés dans une archive ZIP.",
        "Téléchargez le fichier ou l’archive générée."
      ]
    },
    {
      heading: "Formats pris en charge et options d’exportation",
      paragraphs: [
        "L’outil accepte un document PDF à la fois. Vous pouvez sélectionner des pages individuelles ou des plages croissantes dans ce document.",
        "Exportez toutes les pages sélectionnées dans un seul PDF, ou créez un PDF par page et téléchargez-les ensemble dans une archive ZIP. Les pages conservent leur ordre croissant d’origine."
      ]
    },
    {
      heading: "Votre confidentialité avant tout",
      paragraphs: [
        "Le PDF est lu et traité localement dans votre navigateur. Votre document n’est pas envoyé au serveur FoxiFile pour l’extraction des pages.",
        "L’outil crée de nouveaux fichiers et ne modifie pas le PDF d’origine. Téléchargez les résultats pour les enregistrer sur votre appareil."
      ]
    }
  ],
  articleLink: {
    label: "En savoir plus sur l’extraction de pages PDF",
    href: "/articles/extract-pdf-pages-online/"
  }
};

export default content;