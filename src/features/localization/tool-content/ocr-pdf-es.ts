import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convierte un PDF escaneado en un documento con texto buscable",
  intro: "Reconoce el texto de las páginas escaneadas de un PDF y crea una copia en la que puedes buscar y seleccionar texto. Las imágenes originales de las páginas se conservan y se añade una capa de texto invisible.",
  sections: [
    {
      heading: "Qué hace esta herramienta",
      paragraphs: [
        "Utiliza el reconocimiento óptico de caracteres (OCR) para identificar texto en páginas escaneadas de PDF.",
        "Conserva la imagen de cada página como fondo visual y añade una capa de texto invisible que permite buscar y seleccionar el texto reconocido.",
        "Crea una descarga independiente de PDF con texto buscable y la marca de FoxiFile."
      ]
    },
    {
      heading: "Cómo hacer que un PDF sea buscable",
      paragraphs: [
        "Añade uno o varios archivos PDF. Cada archivo se procesa por separado y de uno en uno.",
        "Elige los idiomas de reconocimiento: inglés, hebreo o inglés y hebreo.",
        "Inicia el OCR para un archivo. Cuando termine el procesamiento, descarga su copia con texto buscable."
      ]
    },
    {
      heading: "Quién puede utilizarla",
      paragraphs: [
        "Es útil para documentos escaneados y PDF basados en imágenes que no contienen una capa de texto buscable.",
        "La calidad del reconocimiento depende de la claridad del escaneo, la orientación de las páginas y los idiomas seleccionados. El OCR puede cometer errores; revisa los resultados cuando la precisión sea importante."
      ]
    },
    {
      heading: "Formato compatible",
      paragraphs: [
        "Entrada: archivos PDF (.pdf).",
        "Salida: un PDF con texto buscable que conserva las imágenes de las páginas y añade una capa de texto invisible. El documento descargado incluye la marca de FoxiFile."
      ]
    },
    {
      heading: "Privacidad",
      paragraphs: [
        "Tus archivos se procesan localmente en el navegador y no se cargan a ningún servidor.",
        "Los archivos originales no se sustituyen. La herramienta crea una descarga independiente."
      ]
    }
  ]
};

export default content;