import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertir Excel a CSV",
    "intro":  "Convierte hojas de cálculo de Excel en archivos CSV directamente en tu navegador. Elige una hoja, consulta una vista previa y descarga uno o varios archivos.",
    "sections":  [
                     {
                         "heading":  "Cómo convertir Excel a CSV",
                         "bullets":  [
                                         "Sube uno o varios archivos XLSX o XLS.",
                                         "Selecciona la hoja de cálculo que quieras convertir.",
                                         "Revisa la vista previa, que muestra hasta 25 filas y 15 columnas.",
                                         "Convierte la hoja seleccionada y descarga el archivo CSV."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Puedes procesar varios archivos de Excel en una misma sesión. Si conviertes varios archivos, FoxiFile puede reunir los CSV resultantes en un archivo ZIP. También puedes descargar juntos todos los archivos terminados."
                                        ],
                         "heading":  "Convertir varios archivos"
                     },
                     {
                         "paragraphs":  [
                                            "El conversor genera archivos CSV con valores separados por comas e incluye un BOM UTF-8 para ayudar a las aplicaciones de hojas de cálculo a reconocer la codificación del texto. Cada hoja seleccionada se exporta como un archivo CSV independiente."
                                        ],
                         "heading":  "Formato CSV y compatibilidad"
                     },
                     {
                         "paragraphs":  [
                                            "Es útil para trasladar datos de hojas de cálculo a bases de datos, herramientas de informes, flujos de procesamiento de datos y aplicaciones compatibles con CSV."
                                        ],
                         "heading":  "¿Para quién es esta herramienta?"
                     },
                     {
                         "heading":  "Límites y privacidad",
                         "bullets":  [
                                         "Formatos compatibles: XLSX y XLS.",
                                         "Tamaño máximo: 100 MB por archivo.",
                                         "Los archivos se procesan localmente en el navegador y no se suben a un servidor."
                                     ]
                     }
                 ]
};

export default content;
