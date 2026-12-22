import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertir imágenes a PDF",
  intro: "Convierte imágenes JPG, JPEG y PNG en archivos PDF directamente en tu navegador. Combina varias imágenes en un solo PDF o descarga un PDF independiente para cada imagen.",
  sections: [
    {
      heading: "¿Qué hace esta herramienta?",
      paragraphs: [
        "Images to PDF convierte imágenes compatibles en documentos PDF. Cada imagen se coloca en su propia página A4 vertical, centrada y ajustada para caber en la página sin alterar sus proporciones."
      ]
    },
    {
      heading: "¿Para quién es?",
      paragraphs: [
        "Es útil cuando quieres compartir fotografías, escaneos, capturas de pantalla u otras imágenes JPG y PNG como documentos PDF, o combinar varias imágenes en un solo archivo."
      ]
    },
    {
      heading: "¿Cómo se utiliza?",
      bullets: [
        "Selecciona o arrastra una o varias imágenes JPG, JPEG o PNG.",
        "Revisa las vistas previas y cambia el orden con los controles para mover las imágenes hacia arriba o abajo.",
        "Elimina las imágenes que no quieras incluir.",
        "Descarga un PDF independiente para una imagen o convierte todas las imágenes seleccionadas en un único PDF."
      ]
    },
    {
      heading: "Formatos y limitaciones",
      paragraphs: [
        "Entrada: JPG, JPEG y PNG. Salida: PDF. Cada imagen se convierte en una página independiente de un documento A4 vertical. Las imágenes se centran y ajustan a la página conservando su proporción. El tamaño de página, la orientación y los márgenes son fijos; no hay ajustes de calidad, compresión ni diseño de página. No se admiten otros formatos de imagen, incluidos HEIC y WebP."
      ]
    },
    {
      heading: "Tus archivos y privacidad",
      paragraphs: [
        "Tus imágenes se procesan localmente en tu navegador y no se suben a los servidores de FoxiFile."
      ]
    }
  ]
};

export default content;