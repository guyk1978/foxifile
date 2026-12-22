import type { ToolContent } from "./types";
const content: ToolContent = {
    title: "Convertir une image en texte en ligne",
    intro: "Extrayez du texte modifiable à partir d'images grâce à l'OCR. Reconnaissez du texte dans 11 langues, vérifiez le résultat et copiez-le ou téléchargez des fichiers TXT.",
    sections: [
        { heading: "Comment fonctionne l'OCR", paragraphs: ["La reconnaissance optique de caractères (OCR) analyse l'image et identifie les caractères et les mots. L'outil utilise Tesseract OCR dans votre navigateur et charge le moteur et les données linguistiques depuis les fichiers FoxiFile."] },
        { heading: "Ajouter des images et choisir les langues", bullets: ["Ajoutez des images JPG, JPEG, PNG, WebP, BMP, HEIC ou HEIF.", "Choisissez parmi 11 langues : anglais, hébreu, arabe, espagnol, français, allemand, italien, portugais, russe, chinois simplifié et japonais.", "Traitez plusieurs images dans une session et obtenez un texte distinct pour chacune."] },
        { heading: "Vérifier, copier et télécharger le texte", bullets: ["Vérifiez et modifiez le texte reconnu.", "Copiez le résultat dans le presse-papiers.", "Téléchargez un résultat au format TXT ou plusieurs résultats dans une archive ZIP."] },
        { heading: "Limites et précision de la reconnaissance", paragraphs: ["Chaque image peut peser jusqu'à 40 Mo et atteindre 100 mégapixels. L'image est redimensionnée si nécessaire pour respecter les limites de traitement OCR.", "La précision dépend de la résolution, de la netteté, du contraste, de l'orientation et de la langue choisie. L'écriture manuscrite, les polices inhabituelles, les mises en page complexes et les images de mauvaise qualité peuvent entraîner des erreurs. Vérifiez toujours le résultat : l'OCR ne garantit pas une transcription parfaite."] },
        { heading: "Traitement privé dans votre navigateur", paragraphs: ["La reconnaissance s'effectue dans votre navigateur. Les images ne sont pas envoyées à un serveur de traitement FoxiFile. Le moteur OCR et les données linguistiques sont chargés depuis les fichiers de l'application et peuvent être mis en cache."] }
    ]
};
export default content;