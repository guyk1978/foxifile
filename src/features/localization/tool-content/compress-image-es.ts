import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Comprimir imágenes online",
  intro: "Reduce el tamaño de tus imágenes directamente en el navegador. Procesa varias imágenes, elige el formato y la calidad, cambia sus dimensiones e intenta alcanzar un tamaño de archivo determinado.",
  sections: [
    {
      heading: "Qué permite hacer el compresor",
      paragraphs: [
        "Comprime imágenes individualmente o por lotes. Elige WebP automático, conserva un formato original compatible o convierte las imágenes a WebP, JPEG o PNG.",
        "La opción automática intenta exportar primero en WebP y utiliza PNG como alternativa si el navegador no admite esa exportación."
      ],
      bullets: [
        "Elige entre calidad reducida, equilibrada o alta, o establece un valor entre el 10 % y el 100 %.",
        "Define el ancho y el alto máximos manteniendo la proporción de la imagen.",
        "Establece un tamaño de archivo objetivo y permite reducir aún más las dimensiones para intentar alcanzarlo.",
        "Personaliza la calidad, el formato, las dimensiones y el tamaño objetivo de cada imagen.",
        "Descarga los resultados por separado o en un archivo ZIP."
      ]
    },
    {
      heading: "Cómo comprimir imágenes",
      paragraphs: [
        "Añade una o varias imágenes, selecciona la calidad y el formato de salida y, si lo necesitas, activa el cambio de dimensiones o el tamaño objetivo. Inicia la compresión y descarga los archivos."
      ],
      bullets: [
        "Usa WebP o JPEG para obtener compresión con pérdida y calidad ajustable.",
        "La exportación PNG no utiliza el ajuste de calidad del mismo modo que JPEG o WebP.",
        "Con un tamaño objetivo activado, el compresor prueba niveles de calidad inferiores. La reducción adicional de dimensiones puede ayudar, pero no garantiza alcanzar el tamaño solicitado."
      ]
    },
    {
      heading: "Privacidad y archivos",
      paragraphs: [
        "La decodificación, el redimensionamiento y la codificación se realizan en el navegador. Los archivos resultantes se crean localmente para su descarga y las imágenes no se envían a un servidor de conversión."
      ]
    }
  ]
};

export default content;