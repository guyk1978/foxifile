import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Rogner des pages PDF en ligne",
  intro: "Rognez les pages PDF en ajustant leurs marges ou en sélectionnant une zone personnalisée. Appliquez le même rognage à toutes les pages ou choisissez une plage précise, puis téléchargez un nouveau PDF.",
  sections: [
    {
      heading: "Que fait l’outil de rognage PDF ?",
      paragraphs: [
        "Cet outil permet de modifier la zone visible des pages d’un PDF. Vous pouvez réduire les marges inutiles ou définir une zone rectangulaire personnalisée pour contrôler la partie de chaque page qui sera affichée.",
        "Le rognage modifie les limites d’affichage de la page. Il ne garantit pas que le contenu situé en dehors de la zone visible soit définitivement supprimé du fichier PDF."
      ]
    },
    {
      heading: "À qui s’adresse cet outil ?",
      paragraphs: [
        "Cet outil est utile lorsque les pages PDF comportent des marges trop larges, lorsque vous souhaitez mieux cadrer le contenu ou lorsque vous recherchez une présentation visuelle plus uniforme."
      ],
      bullets: [
        "Les étudiants qui préparent des notes, des supports et des documents de révision.",
        "Les professionnels qui ajustent la mise en page de rapports et de documents.",
        "Toute personne souhaitant réduire les marges visibles ou se concentrer sur une zone précise des pages PDF."
      ]
    },
    {
      heading: "Comment rogner un PDF",
      paragraphs: [
        "Importez un PDF pour charger le document et afficher un aperçu de sa première page. Choisissez une méthode de rognage, sélectionnez les pages à modifier, puis téléchargez le PDF rogné."
      ],
      bullets: [
        "Choisissez Rogner les marges pour saisir des valeurs distinctes pour les marges supérieure, inférieure, gauche et droite, en millimètres.",
        "Choisissez Rognage libre pour dessiner une zone rectangulaire sur la page. Faites glisser à l’intérieur de la zone pour la déplacer ou utilisez la poignée d’angle pour la redimensionner. Vous pouvez réinitialiser la sélection et en dessiner une nouvelle.",
        "Appliquez le rognage à toutes les pages ou désactivez Toutes les pages et saisissez une plage, par exemple : 1-3, 5, 8-10.",
        "Utilisez l’aperçu de la première page comme repère visuel pendant le réglage. L’aperçu n’affiche pas un résultat distinct pour chaque page sélectionnée.",
        "Choisissez Télécharger le PDF rogné pour créer et enregistrer le nouveau fichier. Le nom du fichier téléchargé se termine par -cropped.pdf."
      ]
    },
    {
      heading: "Options de rognage et fichiers pris en charge",
      paragraphs: [
        "L’outil accepte un seul fichier PDF à la fois. Le rognage par marges utilise des valeurs en millimètres pour chaque côté. Le rognage libre permet de dessiner, déplacer et redimensionner une sélection rectangulaire dans l’aperçu.",
        "Lorsque plusieurs pages sont sélectionnées, les mêmes valeurs de marge ou la même zone de rognage relative sont appliquées à chacune d’elles. Il n’est pas possible de définir une zone de rognage libre différente pour chaque page.",
        "L’outil met à jour le Crop Box des pages PDF au lieu de les convertir en images. Le contenu situé en dehors de la zone rognée peut rester présent dans le PDF sous-jacent et demeurer accessible dans certains lecteurs ou éditeurs PDF. N’utilisez pas le rognage visuel comme méthode sécurisée pour supprimer des informations confidentielles."
      ]
    },
    {
      heading: "Votre confidentialité avant tout",
      paragraphs: [
        "Votre PDF est lu et traité localement dans votre navigateur. Votre document n’est pas envoyé au serveur FoxiFile pour le rognage.",
        "Le fichier original reste inchangé. L’outil crée un PDF rogné distinct que vous pouvez télécharger et enregistrer sur votre appareil."
      ]
    }
  ]
};

export default content;