import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Añadir una marca de agua a imágenes",
  intro: "Protege tus imágenes o refuerza tu identidad de marca añadiendo una marca de agua de texto o imagen. Personaliza su aspecto, posición y distribución, y previsualiza el resultado antes de exportarlo.",
  sections: [
    {
      heading: "Qué permite hacer esta herramienta",
      bullets: [
        "Añadir una marca de agua de texto o utilizar una imagen, como un logotipo.",
        "Personalizar el color, la fuente, el tamaño, la opacidad y la rotación.",
        "Colocar una sola marca de agua o repetirla por toda la imagen en un patrón.",
        "Elegir una posición predeterminada o arrastrar la marca de agua en la vista previa.",
        "Exportar las imágenes con marca de agua en formato PNG o JPG."
      ]
    },
    {
      heading: "Cómo añadir una marca de agua",
      paragraphs: [
        "Sube una o varias imágenes. Elige si quieres utilizar texto o una imagen como marca de agua y ajusta su aspecto y posición.",
        "Comprueba el resultado en la vista previa en directo. En el modo de marca única, puedes arrastrarla para colocarla libremente. Cuando esté lista, selecciona el formato de salida y exporta las imágenes."
      ]
    },
    {
      heading: "Procesamiento por lotes",
      paragraphs: [
        "Puedes añadir varias imágenes y aplicarles la misma configuración de marca de agua. Expórtalas juntas en un archivo ZIP o descarga cada imagen por separado."
      ]
    },
    {
      heading: "Privacidad y procesamiento local",
      paragraphs: [
        "Tus imágenes se procesan localmente en el navegador y no se suben a ningún servidor. Puedes añadir una marca de agua y exportar los resultados sin enviar tus archivos a un servicio de almacenamiento en línea."
      ]
    }
  ]
};

export default content;
