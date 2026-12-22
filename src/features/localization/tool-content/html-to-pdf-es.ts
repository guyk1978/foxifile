import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertidor de HTML a PDF",
  intro: "Convierte archivos HTML y archivos ZIP con páginas web en documentos PDF directamente en tu navegador. Previsualiza la página y después imprímela o descarga un PDF.",
  sections: [
    {
      heading: "Qué hace esta herramienta",
      paragraphs: [
        "Convierte un documento HTML o un proyecto HTML compatible dentro de un ZIP en un PDF. Los archivos ZIP pueden incluir imágenes, hojas de estilo y fuentes locales utilizadas por la página."
      ]
    },
    {
      heading: "Cómo convertir HTML a PDF",
      bullets: [
        "Añade un archivo HTML o un ZIP que contenga la página y sus recursos locales.",
        "Selecciona el documento y revisa la vista previa.",
        "Elige Imprimir para abrir el diálogo de impresión del navegador o Descargar PDF para crear un PDF A4 vertical.",
        "Guarda el PDF en tu dispositivo."
      ]
    },
    {
      heading: "Privacidad y seguridad",
      paragraphs: [
        "Los archivos se procesan localmente en tu navegador y no se cargan a ningún servidor. Por seguridad, se eliminan los scripts, marcos incrustados, formularios y enlaces activos. No se descargan recursos externos."
      ]
    },
    {
      heading: "Notas importantes",
      paragraphs: [
        "El diseño del PDF puede diferir de la página original según sus estilos, fuentes y la representación del navegador. La descarga directa utiliza páginas A4 verticales y puede no reproducir exactamente todos los diseños web."
      ]
    }
  ]
};

export default content;