import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Comparar documentos PDF",
  intro: "Compara dos versiones de un PDF para identificar el texto añadido, eliminado o que permanece sin cambios. FoxiFile compara el texto extraído página por página y muestra las diferencias en un informe claro.",
  sections: [
    {
      heading: "¿Qué hace la herramienta Comparar PDF?",
      paragraphs: [
        "La herramienta lee el texto de un PDF original y de una versión actualizada, y compara las páginas y líneas correspondientes. Los resultados muestran qué líneas se añadieron, cuáles se eliminaron y qué páginas contienen cambios."
      ]
    },
    {
      heading: "¿Para quién es esta herramienta?",
      paragraphs: [
        "Es útil para revisar versiones modificadas de contratos, informes, manuales, propuestas y otros documentos PDF basados en texto. Ayuda a detectar cambios de redacción entre una versión anterior y otra más reciente."
      ]
    },
    {
      heading: "Cómo comparar dos archivos PDF",
      bullets: [
        "Carga el PDF original en el primer espacio para archivos.",
        "Carga el PDF actualizado en el segundo espacio.",
        "Selecciona Comparar PDF y espera mientras se extrae y compara el texto.",
        "Revisa el resumen y la lista por página de las líneas añadidas y eliminadas."
      ]
    },
    {
      heading: "Archivos compatibles y límites",
      bullets: [
        "Los dos archivos deben ser documentos PDF.",
        "Cada archivo puede tener hasta 100 MB y 250 páginas.",
        "La comparación se basa en el texto extraído y relaciona las páginas mediante sus números.",
        "Las páginas escaneadas sin una capa de texto extraíble pueden aparecer como no disponibles. La herramienta no realiza OCR.",
        "La herramienta compara el contenido textual, no el diseño visual, las imágenes, las fuentes ni el formato."
      ]
    },
    {
      heading: "Tus archivos permanecen en tu dispositivo",
      paragraphs: [
        "La extracción y comparación del texto se realizan localmente en el navegador. Los documentos no se cargan en un servidor. La herramienta muestra un informe y no crea un PDF combinado ni editado."
      ]
    }
  ]
};

export default content;