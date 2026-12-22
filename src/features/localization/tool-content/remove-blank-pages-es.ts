import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Eliminar páginas en blanco de un PDF",
  intro: "Analiza un PDF para detectar páginas que parecen estar en blanco, revisa los resultados y elimina las páginas que no necesitas. Descarga un nuevo PDF con las páginas restantes.",
  sections: [
    {
      heading: "¿Qué hace la herramienta para eliminar páginas en blanco?",
      paragraphs: [
        "Esta herramienta analiza las páginas de un PDF y estima cuánto contenido visible hay en cada una. Identifica las páginas que parecen estar en blanco, señala las que podrían contener una pequeña cantidad de contenido y permite eliminar las páginas seleccionadas de un PDF nuevo.",
        "El archivo original no se modifica. La herramienta crea un PDF independiente con las páginas que decidas conservar."
      ]
    },
    {
      heading: "¿Para quién es esta herramienta?",
      paragraphs: [
        "Es útil cuando un PDF contiene páginas vacías innecesarias, por ejemplo después de escanear, combinar documentos o exportar archivos."
      ],
      bullets: [
        "Estudiantes que quieren limpiar apuntes y materiales de estudio escaneados.",
        "Profesionales que preparan informes y documentos para compartir.",
        "Cualquier persona que quiera eliminar páginas vacías antes de imprimir o archivar un PDF."
      ]
    },
    {
      heading: "Cómo eliminar páginas en blanco",
      paragraphs: [
        "Sube un PDF y espera a que termine el análisis de las páginas. Elige la selección automática o revisa las páginas manualmente antes de crear el documento limpio."
      ],
      bullets: [
        "En el modo automático, se seleccionan para eliminar las páginas identificadas como en blanco.",
        "En el modo de revisión, examina las miniaturas y selecciona o desmarca cada página individualmente.",
        "Usa Seleccionar todo o Deseleccionar todo para cambiar rápidamente la selección en el modo de revisión.",
        "Abre la vista previa de una página para verla en mayor tamaño, ajustar el zoom y desplazarte entre páginas.",
        "Comprueba las páginas seleccionadas y asegúrate de que quede al menos una página.",
        "Selecciona Eliminar y descargar para crear el PDF limpio. Puedes volver a descargar el resultado cuando lo necesites."
      ]
    },
    {
      heading: "Detección y archivos compatibles",
      paragraphs: [
        "La herramienta acepta un archivo PDF cada vez. Analiza imágenes renderizadas de las páginas para estimar cuánto contenido que no sea blanco contiene cada una. Las páginas se clasifican como en blanco, sospechosas o con contenido.",
        "La selección automática se centra en las páginas clasificadas como en blanco. Las páginas sospechosas no se seleccionan automáticamente, por lo que conviene revisarlas con atención. La detección se basa en el contenido visual y no garantiza identificar todas las páginas vacías ni reconocer correctamente cada marca tenue, elemento de color claro o diseño de página inusual.",
        "El resultado es un PDF nuevo creado con las páginas que conserves, en su orden original. La herramienta elimina páginas; no vuelve a escribir el contenido visible de las páginas conservadas."
      ]
    },
    {
      heading: "Tu privacidad es lo primero",
      paragraphs: [
        "El PDF se lee, analiza y procesa localmente en tu navegador. El documento no se sube al servidor de FoxiFile para detectar ni eliminar páginas en blanco.",
        "El PDF original permanece sin cambios. Descarga el nuevo PDF para guardarlo en tu dispositivo."
      ]
    }
  ]
};

export default content;