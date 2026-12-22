import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Añadir números de página a un PDF",
    "intro":  "Añade números de página claros y uniformes a todas las páginas de un PDF directamente en tu navegador. Elige la posición, personaliza el formato y el aspecto, y revisa una vista previa antes de guardar.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "La herramienta añade un número a cada página de un documento PDF. Puedes elegir la posición, el formato, el número inicial, el tamaño de fuente y el color."
                                        ],
                         "heading":  "¿Qué hace la herramienta para añadir números de página?"
                     },
                     {
                         "paragraphs":  [
                                            "Es útil para preparar informes, materiales de estudio, manuales, propuestas, contratos y otros documentos que resultan más fáciles de consultar cuando sus páginas están numeradas."
                                        ],
                         "heading":  "¿Para quién es esta herramienta?"
                     },
                     {
                         "heading":  "¿Cómo se añaden los números de página?",
                         "bullets":  [
                                         "Selecciona un PDF o arrástralo al área de carga.",
                                         "Elige una de las seis posiciones: arriba o abajo, a la izquierda, en el centro o a la derecha.",
                                         "Selecciona un formato de numeración y establece el número inicial.",
                                         "Ajusta el tamaño de fuente y el color.",
                                         "Comprueba la vista previa y utiliza los controles de navegación para revisar otras páginas.",
                                         "Aplica la numeración y guarda el nuevo PDF."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Hay cuatro formatos disponibles: solo el número (1), Page N, N of total y Page N of total. Puedes establecer cualquier número entero igual o superior a 1 como valor inicial.",
                                            "El tamaño de fuente se puede ajustar entre 8 y 36, y puedes elegir el color de los números. Las posiciones disponibles son inferior izquierda, inferior centro, inferior derecha, superior izquierda, superior centro y superior derecha.",
                                            "La vista previa se actualiza al cambiar los ajustes. Puedes navegar entre páginas para revisar el resultado. La numeración se aplica a todas las páginas del documento; no se puede seleccionar un intervalo de páginas."
                                        ],
                         "heading":  "Formatos de numeración y apariencia"
                     },
                     {
                         "paragraphs":  [
                                            "El PDF se procesa localmente en tu navegador y no se sube a ningún servidor. El documento numerado se guarda como un PDF nuevo y el archivo original permanece sin cambios."
                                        ],
                         "heading":  "Tus archivos y privacidad"
                     }
                 ]
};

export default content;
