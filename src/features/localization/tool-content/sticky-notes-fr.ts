import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Notes autocollantes",
  intro: "Créez, modifiez et organisez des notes dans votre navigateur. Ajoutez des images et des étiquettes, choisissez les couleurs et le sens du texte, puis réorganisez les notes par glisser-déposer.",
  sections: [
    {
      heading: "Créer et modifier des notes",
      paragraphs: [
        "Créez des notes avec un titre et du contenu écrit. Ouvrez une note pour modifier son texte, son titre et ses autres détails.",
        "Chaque note affiche sa date de création et peut être modifiée ou supprimée."
      ]
    },
    {
      heading: "Organiser et personnaliser",
      bullets: [
        "Choisissez parmi huit couleurs.",
        "Ajoutez des étiquettes séparées par des virgules pour regrouper les notes associées.",
        "Attribuez un numéro à une note et choisissez le sens d'écriture.",
        "Faites glisser les notes pour modifier leur ordre."
      ]
    },
    {
      heading: "Utiliser le contenu des notes",
      paragraphs: [
        "Joignez une image à une note ou supprimez l'image existante. Copiez le titre et le contenu d'une note dans le presse-papiers."
      ]
    },
    {
      heading: "Confidentialité et stockage local",
      paragraphs: [
        "Les notes et les images jointes sont enregistrées localement dans votre navigateur avec IndexedDB. Cet outil ne téléverse pas vos notes vers un serveur.",
        "La suppression des données du navigateur ou du stockage du site peut entraîner la perte définitive des notes enregistrées."
      ]
    }
  ]
};

export default content;