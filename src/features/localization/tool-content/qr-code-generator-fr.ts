import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Créer des codes QR pour des liens, du texte, le Wi-Fi et des contacts",
  intro: "Créez des codes QR personnalisés directement dans votre navigateur. Choisissez les informations à encoder, personnalisez leur apparence, consultez l’aperçu et téléchargez le résultat au format PNG ou SVG.",
  sections: [
    {
      heading: "Qu’est-ce qu’un générateur de codes QR ?",
      paragraphs: [
        "Un code QR est une image scannable qui peut contenir des informations telles qu’une adresse de site web, un message texte, des informations de connexion Wi-Fi ou des coordonnées.",
        "Cet outil transforme les informations saisies en un code QR lisible avec un téléphone ou un lecteur compatible."
      ]
    },
    {
      heading: "Pour quels usages créer un code QR ?",
      paragraphs: [
        "Choisissez l’un des quatre types de contenu selon les informations que vous souhaitez partager :"
      ],
      bullets: [
        "URL de site web : créez un code qui ouvre un site utilisant HTTP ou HTTPS.",
        "Texte : partagez un message ou d’autres informations écrites.",
        "Wi-Fi : encodez le nom du réseau et, si nécessaire, son mot de passe et son type de sécurité.",
        "Contact : créez une fiche vCard avec un nom et des coordonnées facultatives comme le téléphone, l’adresse e-mail, l’organisation, le site web et l’adresse postale."
      ]
    },
    {
      heading: "Comment créer un code QR",
      paragraphs: [
        "Sélectionnez le type d’informations à encoder, saisissez les données requises et vérifiez l’aperçu."
      ],
      bullets: [
        "Choisissez URL, Texte, Wi-Fi ou Contact.",
        "Saisissez les informations dans les champs correspondants.",
        "Personnalisez les couleurs et les paramètres du code si nécessaire.",
        "Vérifiez le code généré dans l’aperçu.",
        "Téléchargez-le au format PNG ou SVG, ou copiez l’image PNG si votre navigateur prend en charge l’écriture d’images dans le presse-papiers."
      ]
    },
    {
      heading: "Personnalisation et téléchargement du code QR",
      paragraphs: [
        "Choisissez la couleur du code et celle de l’arrière-plan. L’outil affiche également un avertissement lorsque le contraste entre les deux couleurs risque d’être trop faible.",
        "Sélectionnez une taille de 256, 512, 1024 ou 2048 pixels, un niveau de correction d’erreur L, M, Q ou H, et ajustez la marge autour du code de 0 à 8.",
        "Téléchargez le résultat sous forme d’image PNG ou de fichier SVG. Vous pouvez également copier l’image PNG lorsque les fonctionnalités de presse-papiers nécessaires sont disponibles dans votre navigateur."
      ]
    },
    {
      heading: "Votre confidentialité est importante",
      paragraphs: [
        "Le contenu du code QR est généré directement dans votre navigateur. L’image est créée localement et les informations saisies n’ont pas besoin d’être envoyées à un service QR externe.",
        "Notez qu’un code QR Wi-Fi peut contenir le mot de passe de votre réseau. Partagez-le uniquement avec des personnes de confiance."
      ]
    }
  ],
  articleLink: {
    label: "Découvrez comment résoudre les problèmes de codes QR Wi-Fi",
    href: "/articles/wifi-qr-code-not-working/"
  }
};

export default content;