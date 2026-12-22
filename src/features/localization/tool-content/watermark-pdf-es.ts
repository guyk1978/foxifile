import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Añadir una marca de agua a archivos PDF",
    "intro":  "Añade una marca de agua de texto a uno o varios archivos PDF. Personaliza el texto, el aspecto y la posición, selecciona las páginas y descarga los documentos procesados.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Añade una marca de agua de texto a las páginas seleccionadas de tus archivos PDF.",
                                            "Elige una plantilla CONFIDENTIAL, DRAFT o APPROVED, o escribe tu propio texto. La marca se representa como imagen y se incorpora a las páginas del PDF."
                                        ],
                         "heading":  "Qué hace esta herramienta"
                     },
                     {
                         "paragraphs":  [
                                            "Añade uno o varios archivos PDF. Puedes desbloquear archivos protegidos con contraseña introduciendo la contraseña correcta.",
                                            "Usa la misma configuración para todos los archivos o configura cada uno por separado. Ajusta el texto, la posición, las coordenadas horizontal y vertical, el tamaño de fuente, la opacidad, el color y la rotación.",
                                            "Selecciona las páginas: todas, un intervalo, números concretos, páginas pares o impares. Comprueba la vista previa y aplica la marca a todos los archivos o solo al archivo activo.",
                                            "Descarga cada PDF procesado por separado o reúne los resultados en un archivo ZIP."
                                        ],
                         "heading":  "Cómo añadir una marca de agua"
                     },
                     {
                         "paragraphs":  [
                                            "Es útil para identificar documentos como confidenciales, borradores o aprobados, o para añadir un aviso personalizado.",
                                            "La vista previa permite comprobar la posición antes del procesamiento. Revisa el PDF final para asegurarte de que la marca no tape contenido importante."
                                        ],
                         "heading":  "Para quién es útil"
                     },
                     {
                         "paragraphs":  [
                                            "Entrada: archivos PDF, incluidos los protegidos con contraseña si proporcionas la contraseña correcta.",
                                            "Salida: archivos PDF con marca de agua. También puedes descargar varios archivos procesados juntos en un ZIP."
                                        ],
                         "heading":  "Formato compatible"
                     },
                     {
                         "paragraphs":  [
                                            "Tus archivos se procesan localmente en el navegador y no se cargan a ningún servidor.",
                                            "Los archivos originales no se sustituyen. La herramienta crea archivos PDF nuevos para descargar."
                                        ],
                         "heading":  "Privacidad"
                     }
                 ]
};

export default content;
