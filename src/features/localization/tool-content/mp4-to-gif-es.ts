import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertir MP4 a GIF",
    "intro":  "Crea GIF animados a partir de vídeos MP4 directamente en tu navegador. Elige el fragmento, la velocidad de fotogramas y el ancho de salida.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "El conversor utiliza FFmpeg WebAssembly en tu navegador. Primero crea una paleta de colores optimizada y después la utiliza para codificar el GIF."
                                        ],
                         "heading":  "Cómo funciona"
                     },
                     {
                         "heading":  "Personaliza tu GIF",
                         "bullets":  [
                                         "Elige el tiempo de inicio y la duración del fragmento.",
                                         "Selecciona 10, 15 o 20 fotogramas por segundo.",
                                         "Elige un ancho de salida de 320, 480 o 640 píxeles."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Puedes añadir varios vídeos. Se procesan uno por uno y los GIF creados correctamente se reúnen en un archivo ZIP."
                                        ],
                         "heading":  "Varios archivos"
                     },
                     {
                         "paragraphs":  [
                                            "Los archivos se procesan localmente en tu navegador y no se suben. Cada archivo puede tener hasta 250 MB. El navegador debe ser compatible con Web Workers y WebAssembly."
                                        ],
                         "heading":  "Privacidad y requisitos"
                     }
                 ]
};

export default content;
