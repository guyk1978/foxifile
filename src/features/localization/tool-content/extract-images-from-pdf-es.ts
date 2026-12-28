import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Extraer imágenes de PDF",
  intro: "Extrae objetos de imagen incrustados en un PDF, previsualiza los resultados, selecciona las imágenes que necesitas y descárgalas como archivos PNG o como un archivo ZIP.",
  sections: [
    {
      heading: "Extraer imágenes incrustadas",
      paragraphs: [
        "Esta herramienta busca objetos de imagen incrustados en un documento PDF. No convierte páginas completas del PDF en imágenes.",
        "Las imágenes extraídas se reconstruyen y se exportan como archivos PNG. El PNG exportado puede diferir de la codificación o del formato original de la imagen."
      ]
    },
    {
      heading: "Vista previa y descarga",
      bullets: [
        "Previsualiza las imágenes encontradas en el PDF.",
        "Selecciona imágenes individuales o todos los resultados disponibles.",
        "Descarga una imagen como archivo PNG o descarga las imágenes seleccionadas juntas en un archivo ZIP."
      ]
    },
    {
      heading: "Qué puede no extraerse",
      paragraphs: [
        "Algunas representaciones de imágenes en PDF no son compatibles. Las imágenes en línea, las máscaras de imagen, los operadores de imagen repetidos y ciertos formatos pueden no estar disponibles para la extracción.",
        "El número de imágenes encontradas puede diferir del número de imágenes visibles en un PDF. Parte del contenido visible puede estar dibujado mediante gráficos vectoriales u otros elementos del PDF, en lugar de objetos de imagen independientes."
      ]
    },
    {
      heading: "Procesamiento local y privado",
      paragraphs: [
        "Tu PDF se procesa localmente en el navegador. El archivo no se sube a FoxiFile."
      ]
    }
  ]
};

export default content;
