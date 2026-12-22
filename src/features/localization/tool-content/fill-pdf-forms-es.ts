import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Cómo rellenar formularios PDF",
    "intro":  "Rellena formularios PDF interactivos directamente en tu navegador. La herramienta detecta los campos compatibles, permite introducir datos con una vista previa en tiempo real y crea un PDF completado para descargar.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "La herramienta detecta los campos interactivos de un formulario PDF y los muestra en un panel editable junto a la vista previa del documento.",
                                            "Puedes completar los campos compatibles sin imprimir el formulario ni utilizar otra aplicación de PDF de escritorio."
                                        ],
                         "heading":  "Qué hace la herramienta"
                     },
                     {
                         "paragraphs":  [
                                            "Rellena campos de texto de una o varias líneas, casillas de verificación, listas desplegables, listas de selección múltiple y grupos de botones de opción.",
                                            "Los campos obligatorios aparecen marcados y los campos de solo lectura no se pueden editar."
                                        ],
                         "heading":  "Campos compatibles"
                     },
                     {
                         "paragraphs":  [
                                            "La vista previa del documento se actualiza al cambiar los valores. Puedes navegar entre las páginas del PDF para revisar el formulario.",
                                            "Antes de generar el archivo, la herramienta comprueba que se hayan completado los campos obligatorios."
                                        ],
                         "heading":  "Vista previa y validación"
                     },
                     {
                         "paragraphs":  [
                                            "Selecciona Rellenar y descargar PDF para crear una copia completada. Los valores se aplanan en el documento para que sigan siendo visibles en los lectores de PDF habituales.",
                                            "El archivo original no se sobrescribe. El PDF completado se descarga por separado."
                                        ],
                         "heading":  "Descargar el PDF completado"
                     },
                     {
                         "paragraphs":  [
                                            "El PDF se procesa localmente en tu navegador y no se sube a ningún servidor.",
                                            "La herramienta necesita un PDF con campos de formulario interactivos compatibles. Un PDF normal que solo contiene líneas impresas o espacios en blanco no es un formulario interactivo y no permite detectar campos para rellenarlos."
                                        ],
                         "heading":  "Privacidad y limitaciones"
                     }
                 ]
};

export default content;
