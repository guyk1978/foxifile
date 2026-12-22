import type { ToolContent } from "./types";

export default {
    "title":  "Acerca del ampliador de imágenes",
    "intro":  "Amplía imágenes hasta 4 veces con un modelo de IA que se ejecuta directamente en tu navegador. El procesamiento es local y puedes elegir el formato de salida.",
    "articleLink":  {
                        "href":  "/articles/how-to-upscale-an-image/",
                        "label":  "Lee la guía completa para ampliar imágenes"
                    },
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Aumenta cuatro veces el ancho y el alto de una imagen mediante un modelo de inteligencia artificial. La imagen se procesa en secciones más pequeñas para gestionar dimensiones mayores."
                                        ],
                         "heading":  "¿Qué hace el ampliador de imágenes?"
                     },
                     {
                         "paragraphs":  [
                                            "Es útil si necesitas una versión más grande de una foto, un gráfico u otra imagen para un proyecto, una presentación, un sitio web o uso personal. El resultado depende de la imagen original y del modelo; la ampliación no garantiza recuperar detalles que no estaban presentes."
                                        ],
                         "heading":  "¿Para quién es esta herramienta?"
                     },
                     {
                         "heading":  "Cómo ampliar una imagen",
                         "bullets":  [
                                         "Selecciona o arrastra uno o varios archivos de imagen al área de carga.",
                                         "Elige PNG, WebP o JPEG para cada resultado.",
                                         "Inicia el proceso y sigue su progreso.",
                                         "Previsualiza el resultado y descarga imágenes individuales o todo el lote en un archivo ZIP."
                                     ]
                     },
                     {
                         "heading":  "Formatos y opciones compatibles",
                         "bullets":  [
                                         "Entrada: formatos de imagen compatibles con el navegador, además de HEIC y HEIF, que se convierten a PNG antes del procesamiento.",
                                         "Salida: PNG, WebP o JPEG. PNG y WebP conservan la transparencia; JPEG utiliza un fondo blanco en las zonas transparentes.",
                                         "El factor de ampliación es fijo: 4×.",
                                         "La imagen de salida está limitada a 24 millones de píxeles y 32.767 píxeles por dimensión."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Las imágenes se procesan localmente en tu navegador y no se suben a nuestros servidores. El modelo de IA y los recursos necesarios se cargan desde FoxiFile en el navegador. Los archivos originales permanecen en tu dispositivo."
                                        ],
                         "heading":  "Tu privacidad es lo primero"
                     }
                 ]
} satisfies ToolContent;