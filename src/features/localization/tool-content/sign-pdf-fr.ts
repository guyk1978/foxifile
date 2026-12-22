import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Signer un PDF en ligne",
  intro: "Ajoutez votre signature manuscrite aux pages d’un PDF. Dessinez une signature, choisissez sa couleur, placez-la où vous le souhaitez, ajustez sa taille et sa rotation, puis téléchargez un nouveau PDF.",
  sections: [
    {
      heading: "À quoi sert l’outil de signature PDF ?",
      paragraphs: [
        "Cet outil vous permet de dessiner une signature manuscrite directement dans votre navigateur et de la placer sur les pages d’un PDF. Vous pouvez déplacer, redimensionner et faire pivoter chaque signature avant de créer le nouveau document.",
        "La signature est intégrée au document sous forme d’image. Cet outil ne crée pas de signature numérique fondée sur un certificat, ne vérifie pas votre identité et ne fournit pas d’authentification cryptographique du document."
      ]
    },
    {
      heading: "À qui s’adresse cet outil ?",
      paragraphs: [
        "Cet outil est utile lorsque vous souhaitez ajouter une signature manuscrite visible à un PDF sans imprimer le document pour le signer à la main."
      ],
      bullets: [
        "Les personnes qui signent des formulaires et des documents acceptant une signature manuscrite insérée.",
        "Les professionnels qui souhaitent ajouter une signature visuelle à des rapports, lettres ou documents commerciaux.",
        "Toute personne souhaitant placer des signatures sur des pages précises d’un PDF."
      ]
    },
    {
      heading: "Comment signer un PDF",
      paragraphs: [
        "Importez un PDF, dessinez votre signature et placez-la sur la page. Vérifiez sa position et son apparence, puis téléchargez une nouvelle copie signée."
      ],
      bullets: [
        "Importez un fichier PDF pour ouvrir le document et afficher l’aperçu de ses pages.",
        "Dessinez votre signature sur la zone de dessin. Vous pouvez agrandir cette zone, choisir une couleur ou effacer le dessin pour recommencer.",
        "Sélectionnez Ajouter la signature à la page pour la placer sur la page actuellement affichée.",
        "Faites glisser une signature placée pour modifier sa position. Utilisez le réglage de taille pour ajuster sa largeur et celui de rotation pour la faire pivoter.",
        "Passez d’une page à l’autre pour ajouter des signatures ailleurs. Vous pouvez placer plusieurs signatures sur une même page.",
        "Sélectionnez Télécharger le PDF signé pour créer et télécharger un nouveau fichier dont le nom se termine par -signed.pdf."
      ]
    },
    {
      heading: "Options de signature et fichiers pris en charge",
      paragraphs: [
        "L’outil accepte un seul fichier PDF à la fois. Les signatures sont dessinées à la main sur une zone de dessin ; vous pouvez choisir leur couleur, agrandir cette zone et effacer le dessin.",
        "Chaque signature placée peut être déplacée, redimensionnée entre 15 % et 65 % de la largeur de l’aperçu de la page et pivotée de -180 à 180 degrés. Vous pouvez également supprimer la signature sélectionnée et en ajouter plusieurs sur différentes pages.",
        "La signature est intégrée au PDF sous forme d’image PNG. Les signatures numériques fondées sur un certificat, la vérification d’identité et la signature cryptographique ne sont pas prises en charge."
      ]
    },
    {
      heading: "Votre confidentialité avant tout",
      paragraphs: [
        "Votre PDF est lu et traité localement dans votre navigateur. Le document n’est pas envoyé au serveur FoxiFile pour être signé.",
        "Le fichier original reste inchangé. Un PDF signé distinct est créé pour que vous puissiez le télécharger et l’enregistrer sur votre appareil."
      ]
    }
  ]
};

export default content;