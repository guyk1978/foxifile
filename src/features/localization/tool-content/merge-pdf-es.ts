import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Unir archivos PDF",
  intro: "Combina varios documentos PDF en un solo archivo directamente en tu navegador. Añade los archivos, ordénalos como quieras y crea un PDF único sin subir tus documentos a un servidor.",
  sections: [
    {
      heading: "¿Qué hace la herramienta para unir PDF?",
      paragraphs: [
        "La herramienta combina dos o más archivos PDF en un solo documento. Todas las páginas de cada archivo seleccionado se incluyen en el PDF resultante y conservan su orden original dentro de cada documento."
      ]
    },
    {
      heading: "¿Para quién es esta herramienta?",
      paragraphs: [
        "Es útil cuando necesitas reunir documentos relacionados, como informes, formularios, facturas, contratos o documentos escaneados, en un único PDF más fácil de guardar y compartir."
      ]
    },
    {
      heading: "¿Cómo se unen archivos PDF?",
      bullets: [
        "Selecciona o arrastra al área de carga al menos dos archivos PDF.",
        "Revisa la lista de archivos seleccionados.",
        "Usa los controles de flecha arriba y abajo para cambiar el orden.",
        "Elimina cualquier archivo que no quieras incluir.",
        "Inicia la combinación y guarda el PDF resultante."
      ]
    },
    {
      heading: "Orden de los archivos y resultado",
      paragraphs: [
        "Los archivos se combinan en el orden mostrado en la lista. Todas las páginas del primer archivo van seguidas de las del segundo, y así sucesivamente. Puedes cambiar el orden antes de iniciar la combinación.",
        "El documento resultante se descarga como foxifile-merged.pdf."
      ]
    },
    {
      heading: "Tus archivos y tu privacidad",
      paragraphs: [
        "Tus archivos PDF se procesan localmente en tu navegador y no se suben a un servidor. La combinación se realiza en tu dispositivo y puedes guardar directamente el documento resultante."
      ]
    }
  ]
};

export default content;