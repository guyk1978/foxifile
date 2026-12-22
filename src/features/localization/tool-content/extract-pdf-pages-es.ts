import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Extraer páginas de PDF online",
  intro: "Selecciona las páginas que necesitas de un PDF y crea un documento nuevo que contenga solo esas páginas. Exporta la selección como un único PDF o como archivos PDF separados dentro de un archivo ZIP.",
  sections: [
    {
      heading: "¿Qué hace la herramienta para extraer páginas de PDF?",
      paragraphs: [
        "Esta herramienta te permite seleccionar páginas concretas de un documento PDF y crear nuevos archivos PDF a partir de ellas. Puedes conservar solo las páginas que necesitas sin modificar el documento original.",
        "De forma predeterminada, todas las páginas están seleccionadas. Puedes cambiar la selección página por página o introducir números y rangos de páginas."
      ]
    },
    {
      heading: "¿Para quién es esta herramienta?",
      paragraphs: [
        "Es útil cuando necesitas solo una parte de un documento PDF y no el archivo completo."
      ],
      bullets: [
        "Estudiantes que reúnen páginas concretas de sus materiales de estudio.",
        "Profesionales que preparan secciones específicas de informes o documentos.",
        "Cualquier persona que necesite separar, compartir u organizar páginas seleccionadas."
      ]
    },
    {
      heading: "Cómo extraer páginas de un PDF",
      paragraphs: [
        "Añade un PDF, elige las páginas que quieres conservar y selecciona cómo guardar los resultados."
      ],
      bullets: [
        "Selecciona o desmarca páginas individuales en la cuadrícula de números.",
        "Usa Select All o Deselect All para cambiar rápidamente la selección.",
        "Introduce números o rangos de páginas, por ejemplo: 1, 3, 5-8, 12.",
        "Elige un único PDF combinado o archivos PDF separados agrupados en un ZIP.",
        "Descarga el archivo o el archivo ZIP generado."
      ]
    },
    {
      heading: "Archivos compatibles y opciones de exportación",
      paragraphs: [
        "La herramienta admite un documento PDF cada vez. Puedes seleccionar páginas individuales o rangos ascendentes dentro del documento.",
        "Exporta todas las páginas seleccionadas en un único PDF o crea un PDF por cada página y descárgalos juntos en un archivo ZIP. Las páginas mantienen su orden ascendente original."
      ]
    },
    {
      heading: "Tu privacidad es importante",
      paragraphs: [
        "El PDF se lee y procesa localmente en tu navegador. El documento no se carga en el servidor de FoxiFile para extraer las páginas.",
        "La herramienta crea archivos nuevos y no modifica el PDF original. Descarga los resultados para guardarlos en tu dispositivo."
      ]
    }
  ],
  articleLink: {
    label: "Más información sobre cómo extraer páginas de un PDF",
    href: "/articles/extract-pdf-pages-online/"
  }
};

export default content;