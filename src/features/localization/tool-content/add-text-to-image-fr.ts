import type { ToolContent } from "./types";

const content: ToolContent = {
    title: "Ajouter du texte aux images",
    intro: "Ajoutez du texte personnalisé à vos images. Créez et modifiez plusieurs calques de texte, ajustez leur apparence et leur position, puis exportez vos images.",
    sections: [
        {
            heading: "Ajouter et organiser les calques de texte",
            bullets: [
                "Ajoutez plusieurs calques de texte, sélectionnez-les, dupliquez-les ou supprimez-les.",
                "Déplacez, redimensionnez et faites pivoter le texte directement dans l'aperçu.",
                "Modifiez l'ordre des calques et utilisez les fonctions annuler et rétablir."
            ]
        },
        {
            heading: "Personnaliser l'apparence",
            paragraphs: [
                "Modifiez le texte et choisissez la police, la taille, la couleur, l'alignement et l'opacité. Appliquez le gras, l'italique et le soulignement.",
                "Visualisez les changements pendant la modification. Travaillez sur plusieurs images au cours d'une même session et personnalisez chacune séparément."
            ]
        },
        {
            heading: "Exporter les images",
            paragraphs: [
                "Téléchargez les images modifiées en PNG, JPG ou WebP. Ajustez la qualité de sortie pour les formats JPG et WebP.",
                "Si vous modifiez plusieurs images, téléchargez tous les résultats dans une archive ZIP."
            ]
        },
        {
            heading: "Traitement privé dans votre navigateur",
            paragraphs: [
                "Vos images sont traitées localement dans votre navigateur et ne sont pas téléversées. Les formats JPEG, PNG, WebP, BMP, HEIC et HEIF sont pris en charge."
            ]
        }
    ]
};

export default content;