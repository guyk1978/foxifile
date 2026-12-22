import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertir des images en PDF",
  intro: "Transformez des images JPG, JPEG et PNG en fichiers PDF directement dans votre navigateur. Regroupez plusieurs images dans un seul PDF ou téléchargez un PDF distinct pour chaque image.",
  sections: [
    {
      heading: "Que fait cet outil ?",
      paragraphs: [
        "Images to PDF convertit les images prises en charge en documents PDF. Chaque image est placée sur sa propre page A4 en orientation portrait, centrée et redimensionnée pour tenir sur la page tout en conservant ses proportions."
      ]
    },
    {
      heading: "À qui s'adresse-t-il ?",
      paragraphs: [
        "Cet outil est utile pour partager des photos, des numérisations, des captures d'écran ou d'autres images JPG et PNG sous forme de documents PDF, ou pour regrouper plusieurs images dans un seul fichier."
      ]
    },
    {
      heading: "Comment l'utiliser ?",
      bullets: [
        "Sélectionnez ou déposez une ou plusieurs images JPG, JPEG ou PNG.",
        "Consultez les aperçus et modifiez l'ordre des images avec les commandes de déplacement vers le haut ou vers le bas.",
        "Supprimez les images que vous ne souhaitez pas inclure.",
        "Téléchargez un PDF distinct pour une image ou convertissez toutes les images sélectionnées en un seul PDF."
      ]
    },
    {
      heading: "Formats et limites",
      paragraphs: [
        "Entrée : JPG, JPEG et PNG. Sortie : PDF. Chaque image devient une page distincte d'un document A4 en orientation portrait. Les images sont centrées et ajustées à la page en conservant leurs proportions. Le format de page, l'orientation et les marges sont fixes ; aucun réglage de qualité, de compression ou de mise en page n'est disponible. Les autres formats d'image, notamment HEIC et WebP, ne sont pas pris en charge."
      ]
    },
    {
      heading: "Vos fichiers et votre confidentialité",
      paragraphs: [
        "Vos images sont traitées localement dans votre navigateur et ne sont pas téléversées sur les serveurs de FoxiFile."
      ]
    }
  ]
};

export default content;