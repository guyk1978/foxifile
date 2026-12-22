import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertir M4A a MP3",
    "intro":  "Convierte archivos de audio M4A a MP3 directamente en tu navegador. Escucha el audio original y el resultado convertido antes de descargarlo.",
    "sections":  [
                     {
                         "heading":  "Cómo funciona la conversión de M4A a MP3",
                         "paragraphs":  [
                                            "El conversor utiliza FFmpeg WebAssembly y el codificador MP3 para procesar el audio en tu navegador. Añade un archivo M4A, inicia la conversión y descarga el MP3 resultante."
                                        ]
                     },
                     {
                         "heading":  "Convertir uno o varios archivos",
                         "bullets":  [
                                         "Convierte archivos M4A individualmente y descarga cada MP3 por separado.",
                                         "Los archivos se procesan secuencialmente y los resultados correctos se agrupan en un archivo ZIP.",
                                         "Previsualiza el audio original y el MP3 convertido."
                                     ]
                     },
                     {
                         "heading":  "Tamaño máximo y requisitos del navegador",
                         "bullets":  [
                                         "Cada archivo de entrada puede tener hasta 250 MB.",
                                         "El navegador debe ser compatible con Web Workers y WebAssembly.",
                                         "El tiempo de conversión depende del tamaño, la duración del audio y el rendimiento del dispositivo."
                                     ]
                     },
                     {
                         "heading":  "Privacidad y procesamiento local",
                         "paragraphs":  [
                                            "Los archivos de audio se procesan localmente en tu navegador y no se suben a ningún servidor. La conversión se realiza en tu dispositivo."
                                        ]
                     }
                 ]
};

export default content;
