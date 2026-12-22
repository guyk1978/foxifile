import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Recortar imágenes online",
  intro: "Recorta imágenes al área exacta que necesitas directamente en tu navegador. Ajusta el recorte, elige una proporción, gira o voltea la imagen, define las dimensiones de salida y descarga los resultados por separado o en un archivo ZIP.",
  sections: [
    {
      heading: "Cómo recortar imágenes",
      bullets: [
        "Sube una o varias imágenes, incluidos archivos HEIC y HEIF.",
        "Selecciona una imagen y arrastra el área de recorte para elegir qué conservar.",
        "Elige una proporción predefinida, libre o personalizada.",
        "Gira, voltea o amplía la imagen y ajusta el ancho y el alto de salida.",
        "Recorta una imagen o todo el lote y descarga los resultados individualmente o en un ZIP."
      ]
    },
    {
      heading: "Opciones de recorte y exportación",
      paragraphs: [
        "Elige PNG, JPEG o WebP como formato de salida. Puedes ajustar la calidad de JPEG y WebP y seleccionar un color de fondo para las exportaciones JPEG. PNG se exporta sin un control de calidad.",
        "El editor admite proporciones cuadradas, verticales, horizontales, clásicas y de historias, además de proporciones personalizadas. También puedes girar la imagen, voltearla horizontal o verticalmente y ajustar el zoom."
      ]
    },
    {
      heading: "Dimensiones y privacidad",
      paragraphs: [
        "Define el ancho y el alto de salida dentro de los límites admitidos: 32.767 píxeles por lado y 100 millones de píxeles en total. Las imágenes de origen también están limitadas a 100 millones de píxeles.",
        "Las imágenes se procesan localmente en tu navegador y no se suben."
      ]
    }
  ]
};

export default content;