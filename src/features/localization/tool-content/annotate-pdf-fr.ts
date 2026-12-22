import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Annoter des fichiers PDF dans votre navigateur",
  intro: "Ajoutez des surlignages, des notes textuelles et des dessins à vos documents PDF directement dans votre navigateur. Vérifiez vos modifications et téléchargez une copie annotée sans envoyer votre fichier.",
  sections: [
    {
      heading: "Que fait l’outil Annotate PDF ?",
      paragraphs: [
        "Annotate PDF vous permet de marquer les pages PDF avec des surlignages, des notes textuelles, des dessins à main levée, des lignes, des flèches et des rectangles.",
        "Vous pouvez changer de page, choisir les couleurs et l’épaisseur des traits, annuler les actions récentes et supprimer les annotations sélectionnées."
      ]
    },
    {
      heading: "À qui s’adresse cet outil ?",
      paragraphs: [
        "Il est utile pour relire un document, mettre en évidence des informations importantes ou ajouter des commentaires visuels avant de le partager.",
        "Vous pouvez l’utiliser avec des documents personnels, des supports d’étude, des fichiers professionnels et d’autres PDF nécessitant un retour visuel."
      ],
      bullets: [
        "Les étudiants qui souhaitent surligner des passages importants.",
        "Les professionnels qui relisent des documents et signalent les points à examiner.",
        "Toute personne souhaitant ajouter des notes ou des dessins simples à un PDF."
      ]
    },
    {
      heading: "Comment annoter un PDF",
      paragraphs: [
        "Importez un PDF, choisissez un outil d’annotation et ajoutez des marques sur la page. Changez de page si nécessaire, puis téléchargez le document annoté."
      ],
      bullets: [
        "Sélectionnez un fichier PDF ou faites-le glisser dans l’outil.",
        "Choisissez le surlignage, une note textuelle, le dessin libre, une ligne, une flèche ou un rectangle.",
        "Choisissez une couleur et une épaisseur, puis ajoutez votre annotation.",
        "Annulez les actions récentes ou supprimez une annotation sélectionnée.",
        "Téléchargez le PDF terminé lorsque vous avez fini."
      ]
    },
    {
      heading: "Outils d’annotation et options de modification",
      paragraphs: [
        "Choisissez parmi les couleurs prédéfinies ou utilisez le sélecteur de couleur personnalisé. Les outils de dessin et de forme proposent quatre niveaux d’épaisseur.",
        "Lors de l’exportation, les annotations sont intégrées au PDF sous forme de couche image. Elles restent visibles dans le document, mais ne constituent pas des objets d’annotation PDF indépendants modifiables dans d’autres applications."
      ],
      bullets: [
        "Surlignez des zones et ajoutez des notes textuelles.",
        "Dessinez à main levée ou ajoutez des lignes, des flèches et des rectangles.",
        "Choisissez parmi six couleurs prédéfinies ou une couleur personnalisée.",
        "Utilisez quatre épaisseurs, annulez les actions récentes et supprimez les marques sélectionnées."
      ]
    },
    {
      heading: "Votre confidentialité avant tout",
      paragraphs: [
        "Votre PDF est lu et traité localement dans votre navigateur. L’outil utilise le fichier sélectionné pour afficher les pages et créer le PDF annoté à télécharger ; votre document n’est pas envoyé sur notre serveur.",
        "Les annotations restent dans la session actuelle du navigateur pendant votre travail. Téléchargez le PDF final pour conserver une copie de vos modifications."
      ]
    }
  ],
  articleLink: {
    label: "En savoir plus sur l’annotation des fichiers PDF",
    href: "/articles/how-to-annotate-pdf/"
  }
};

export default content;