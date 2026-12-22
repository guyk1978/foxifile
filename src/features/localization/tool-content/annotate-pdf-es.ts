import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Anota archivos PDF en tu navegador",
  intro: "Añade resaltados, notas de texto y dibujos a documentos PDF directamente en tu navegador. Revisa los cambios y descarga una copia anotada sin subir el archivo.",
  sections: [
    {
      heading: "¿Qué hace la herramienta Annotate PDF?",
      paragraphs: [
        "Annotate PDF te permite marcar páginas PDF con resaltados, notas de texto, dibujos a mano alzada, líneas, flechas y rectángulos.",
        "Puedes cambiar de página, elegir colores y grosores, deshacer acciones recientes y eliminar anotaciones seleccionadas."
      ]
    },
    {
      heading: "¿Para quién es esta herramienta?",
      paragraphs: [
        "Es útil cuando necesitas revisar un documento, destacar información importante o añadir comentarios visuales antes de compartirlo.",
        "Puedes utilizarla con documentos personales, materiales de estudio, archivos de trabajo y otros PDF que necesiten comentarios visuales."
      ],
      bullets: [
        "Estudiantes que resaltan pasajes importantes de sus materiales.",
        "Profesionales que revisan documentos y señalan aspectos que requieren atención.",
        "Cualquier persona que quiera añadir notas o dibujos sencillos a un PDF."
      ]
    },
    {
      heading: "Cómo anotar un PDF",
      paragraphs: [
        "Carga un PDF, elige una herramienta de anotación y añade marcas a la página. Cambia de página cuando lo necesites y descarga el documento anotado."
      ],
      bullets: [
        "Selecciona o arrastra un archivo PDF a la herramienta.",
        "Elige resaltado, nota de texto, dibujo libre, línea, flecha o rectángulo.",
        "Selecciona un color y un grosor y añade la anotación.",
        "Deshaz acciones recientes o elimina una anotación seleccionada.",
        "Descarga el PDF terminado cuando estés listo."
      ]
    },
    {
      heading: "Herramientas de anotación y opciones de edición",
      paragraphs: [
        "Puedes elegir colores predefinidos o utilizar el selector de color personalizado. Las herramientas de dibujo y formas ofrecen cuatro niveles de grosor.",
        "Al exportar, las anotaciones se representan dentro del PDF como una capa de imagen. Siguen visibles en el documento, pero no son objetos de anotación PDF independientes que puedan editarse en otras aplicaciones."
      ],
      bullets: [
        "Resalta áreas y añade notas de texto.",
        "Dibuja a mano alzada o añade líneas, flechas y rectángulos.",
        "Elige entre seis colores predefinidos o selecciona un color personalizado.",
        "Utiliza cuatro grosores, deshaz acciones recientes y elimina marcas seleccionadas."
      ]
    },
    {
      heading: "Tu privacidad es lo primero",
      paragraphs: [
        "Tu PDF se lee y procesa localmente en el navegador. La herramienta utiliza el archivo seleccionado para mostrar las páginas y crear el PDF anotado que puedes descargar; el documento no se sube a nuestro servidor.",
        "Las anotaciones se mantienen en la sesión actual del navegador mientras trabajas. Descarga el PDF terminado para conservar una copia de los cambios."
      ]
    }
  ],
  articleLink: {
    label: "Más información sobre cómo anotar archivos PDF",
    href: "/articles/how-to-annotate-pdf/"
  }
};

export default content;