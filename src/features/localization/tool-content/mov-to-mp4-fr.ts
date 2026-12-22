import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertir MOV en MP4 en ligne",
  intro: "Convertissez des vidéos MOV QuickTime en MP4 directement dans votre navigateur. Traitez les vidéos individuellement ou par lots, sans réencodage lorsque les flux d'origine sont compatibles.",
  sections: [
    {
      heading: "Convertir des vidéos MOV en MP4",
      paragraphs: [
        "Le convertisseur utilise FFmpeg WebAssembly pour copier les flux vidéo et audio d'origine dans un conteneur MP4. Comme les flux sont copiés et non réencodés, la conversion peut être plus rapide et ne réduit pas volontairement leur qualité.",
        "Tous les codecs pris en charge par MOV ne sont pas compatibles avec MP4. Les fichiers contenant des flux incompatibles peuvent échouer lors de la conversion."
      ]
    },
    {
      heading: "Comment convertir MOV en MP4",
      bullets: [
        "Importez un ou plusieurs fichiers MOV.",
        "Sélectionnez une vidéo pour la prévisualiser si nécessaire.",
        "Convertissez une vidéo individuellement ou lancez la conversion par lots.",
        "Téléchargez chaque fichier MP4 ou une archive ZIP après une conversion groupée."
      ]
    },
    {
      heading: "Limites et compatibilité",
      paragraphs: [
        "Chaque fichier peut atteindre 250 Mo. La conversion nécessite un navigateur prenant en charge Web Workers et WebAssembly. Le résultat dépend de la compatibilité des codecs vidéo et audio d'origine avec le conteneur MP4."
      ]
    },
    {
      heading: "Conversion par lots",
      paragraphs: [
        "Les vidéos sont traitées séquentiellement. Lorsque plusieurs fichiers sont convertis ensemble, les conversions réussies sont regroupées dans une archive ZIP. Les échecs sont signalés individuellement."
      ]
    },
    {
      heading: "Confidentialité",
      paragraphs: [
        "Vos fichiers sont traités localement dans votre navigateur et ne sont pas téléversés. FFmpeg fonctionne dans le navigateur grâce à WebAssembly."
      ]
    }
  ]
};

export default content;
