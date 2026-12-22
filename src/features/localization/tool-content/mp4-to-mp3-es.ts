import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertir MP4 a MP3 en línea",
    "intro":  "Extrae el audio de vídeos MP4 y guárdalo como archivo MP3. Convierte vídeos individualmente o procesa varios archivos por lotes directamente en tu navegador.",
    "sections":  [
                     {
                         "heading":  "Extraer audio de vídeos MP4",
                         "paragraphs":  [
                                            "El conversor utiliza FFmpeg WebAssembly para extraer la primera pista de audio de un vídeo MP4 y codificarla como MP3. Los vídeos sin una pista de audio compatible no se pueden convertir."
                                        ]
                     },
                     {
                         "heading":  "Cómo convertir MP4 a MP3",
                         "bullets":  [
                                         "Sube uno o varios vídeos MP4.",
                                         "Previsualiza el vídeo seleccionado si lo necesitas.",
                                         "Convierte un vídeo individual o elige convertir todos los vídeos.",
                                         "Descarga cada archivo MP3 o un archivo ZIP cuando conviertas varios vídeos juntos."
                                     ]
                     },
                     {
                         "heading":  "Calidad de audio y límites",
                         "paragraphs":  [
                                            "La codificación MP3 utiliza el ajuste de calidad del conversor. Cada archivo MP4 puede tener un tamaño máximo de 250 MB. La conversión requiere un navegador compatible con Web Workers y WebAssembly."
                                        ]
                     },
                     {
                         "heading":  "Conversión por lotes",
                         "paragraphs":  [
                                            "Convierte varios vídeos de forma secuencial. Cuando procesas más de un vídeo a la vez, los archivos MP3 convertidos correctamente se reúnen en un archivo ZIP. Los errores se muestran para cada archivo."
                                        ]
                     },
                     {
                         "heading":  "Privacidad",
                         "paragraphs":  [
                                            "Tus archivos se procesan localmente en tu navegador y no se suben. El motor de conversión se ejecuta en el navegador mediante WebAssembly."
                                        ]
                     }
                 ]
};

export default content;
