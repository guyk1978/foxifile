import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Buscar y reemplazar texto",
  intro: "Encuentra un texto específico y reemplaza todas sus coincidencias en un solo paso. El texto original permanece intacto y la versión actualizada se muestra por separado.",
  sections: [
    {
      heading: "Cómo buscar y reemplazar texto",
      bullets: [
        "Pega o escribe tu contenido en el campo Texto original.",
        "Introduce el texto que deseas buscar y el texto de reemplazo.",
        "Elige si quieres distinguir mayúsculas y minúsculas o buscar solo palabras completas.",
        "Revisa el contador de coincidencias y selecciona Reemplazar todo.",
        "Copia el resultado cuando esté listo."
      ]
    },
    {
      heading: "Opciones de búsqueda",
      bullets: [
        "Distinguir mayúsculas y minúsculas trata las letras mayúsculas y minúsculas de forma diferente.",
        "Solo palabras completas evita encontrar el texto dentro de palabras más largas.",
        "Deja vacío el campo de reemplazo para eliminar el texto encontrado.",
        "La herramienta realiza búsquedas de texto normal, no búsquedas con expresiones regulares."
      ]
    },
    {
      heading: "Procesamiento privado del texto",
      paragraphs: [
        "Tu texto se procesa localmente en el navegador y no se carga en un servidor.",
        "El resultado siempre se calcula a partir del texto original, por lo que puedes cambiar las opciones sin modificar la fuente."
      ]
    }
  ]
};

export default content;
