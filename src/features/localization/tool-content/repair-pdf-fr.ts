import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Comment réparer un PDF endommagé",
  intro: "Repair PDF de FoxiFile tente de reconstruire la structure interne d’un PDF endommagé directement dans votre navigateur. Il vérifie ensuite si le fichier réécrit peut être rouvert et conserve le nombre de pages d’origine.",
  sections: [
    {
      heading: "Que fait l’outil de réparation PDF ?",
      paragraphs: [
        "L’outil tente de résoudre les problèmes structurels d’un PDF en chargeant le document puis en réécrivant sa structure interne.",
        "Il essaie ensuite d’ouvrir le nouveau fichier et vérifie que son nombre de pages correspond à celui du document d’origine. Si ces vérifications réussissent, vous pouvez télécharger une copie réparée distincte.",
        "Ce processus ne garantit pas que tous les documents endommagés puissent être réparés ni que le contenu perdu puisse être récupéré."
      ]
    },
    {
      heading: "À qui s’adresse cet outil ?",
      paragraphs: [
        "Cet outil est utile lorsqu’un PDF ne s’ouvre pas correctement ou semble présenter des problèmes structurels qui empêchent un lecteur PDF de le traiter.",
        "Vous pouvez l’essayer si vous disposez d’un PDF endommagé et souhaitez vérifier si sa structure peut être réécrite correctement.",
        "Il ne garantit pas la récupération des fichiers gravement endommagés, des pages manquantes ou du texte et des images perdus."
      ]
    },
    {
      heading: "Comment réparer un PDF",
      bullets: [
        "Sélectionnez un fichier PDF sur votre appareil ou faites-le glisser dans la zone de dépôt.",
        "Vérifiez le fichier sélectionné et lancez la réparation.",
        "Attendez pendant que l’outil tente de charger et de réécrire le document.",
        "L’outil essaie de rouvrir le PDF réparé et de comparer son nombre de pages à celui du fichier d’origine.",
        "Si la validation réussit, téléchargez le nouveau fichier dont le nom se termine par _repaired.pdf."
      ]
    },
    {
      heading: "Formats pris en charge et limites",
      paragraphs: [
        "L’outil accepte un seul fichier PDF à la fois et produit un PDF réparé. Il ne propose ni sélection de pages ni autres paramètres de réparation.",
        "Les PDF chiffrés ou protégés par mot de passe ne sont pas pris en charge. L’outil ne contourne pas les mots de passe et ne supprime pas le chiffrement.",
        "Une validation réussie confirme que le fichier réécrit peut être rouvert et conserve le même nombre de pages. Elle ne vérifie pas que tous les textes, images, polices et détails de mise en page sont intacts.",
        "Les fichiers gravement endommagés et les contenus manquants peuvent être irrécupérables. La réécriture d’un PDF peut également invalider les signatures numériques existantes."
      ]
    },
    {
      heading: "Vos fichiers et votre confidentialité",
      paragraphs: [
        "Le PDF est traité localement dans votre navigateur. Il n’est pas envoyé au serveur FoxiFile pour être réparé.",
        "Le document réparé est créé dans votre navigateur et téléchargé sous forme d’un fichier distinct. Le PDF d’origine n’est pas modifié.",
        "Conservez une copie de sauvegarde des documents importants et vérifiez le fichier réparé avant de l’utiliser, en particulier s’il contient des informations importantes ou des signatures."
      ]
    }
  ],
  articleLink: {
    label: "Lire le guide complet pour réparer un PDF",
    href: "/articles/repair-pdf-without-uploading/"
  }
};

export default content;