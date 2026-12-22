import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Compresser des fichiers PDF sans les téléverser",
  intro: "Réduisez la taille de vos PDF directement dans votre navigateur. Choisissez un niveau de compression, traitez un ou plusieurs fichiers et téléchargez les résultats sans envoyer vos documents à un serveur.",
  sections: [
    {
      heading: "À quoi sert l’outil de compression PDF ?",
      paragraphs: [
        "Cet outil permet de réduire la taille des documents PDF. Des fichiers plus petits peuvent être plus faciles à stocker, à partager et à joindre à des e-mails.",
        "Vous pouvez choisir un niveau de compression pour chaque fichier et les traiter individuellement ou ensemble."
      ]
    },
    {
      heading: "À qui s’adresse cet outil ?",
      paragraphs: [
        "Il est utile à toute personne qui souhaite réduire la taille de documents PDF avant de les partager, de les stocker ou de les envoyer.",
        "Il permet également de traiter plusieurs documents PDF au cours d’une même session."
      ],
      bullets: [
        "Les personnes qui préparent des pièces jointes PDF.",
        "Les étudiants et les professionnels qui partagent des documents.",
        "Toute personne qui organise plusieurs fichiers PDF."
      ]
    },
    {
      heading: "Comment compresser des fichiers PDF",
      paragraphs: [
        "Ajoutez un ou plusieurs fichiers PDF, choisissez un niveau de compression pour chaque fichier, puis lancez le traitement."
      ],
      bullets: [
        "Sélectionnez les fichiers PDF à compresser.",
        "Choisissez une compression légère, recommandée ou forte.",
        "Compressez un fichier individuellement ou utilisez Tout compresser.",
        "Téléchargez chaque résultat séparément ou tous les résultats dans une archive ZIP."
      ]
    },
    {
      heading: "Formats pris en charge",
      paragraphs: [
        "L’outil accepte les documents PDF et permet d’en sélectionner plusieurs au cours d’une même session.",
        "Les résultats sont des fichiers PDF. Plusieurs résultats peuvent être téléchargés dans une archive ZIP."
      ]
    },
    {
      heading: "Votre confidentialité avant tout",
      paragraphs: [
        "Le traitement s’effectue localement dans votre navigateur grâce à WebAssembly. Les documents sont traités sur votre appareil et ne sont pas téléversés sur notre serveur.",
        "Vous pouvez utiliser l’outil sans envoyer vos documents à un service distant de traitement de fichiers."
      ]
    }
  ],
  articleLink: {
    label: "En savoir plus sur la compression PDF sans téléversement",
    href: "/articles/compress-pdf-without-uploading/"
  }
};

export default content;