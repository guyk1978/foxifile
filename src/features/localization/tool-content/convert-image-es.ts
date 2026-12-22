import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertir imágenes online",
    "intro":  "Convierte imágenes entre WebP, JPEG y PNG directamente en tu navegador. Añade varias imágenes y descarga los resultados por separado o juntos en un ZIP.",
    "sections":  [
                     {
                         "heading":  "Cómo convertir imágenes",
                         "bullets":  [
                                         "Sube imágenes JPG, JPEG, JFIF, PNG, WebP, HEIC o HEIF.",
                                         "Elige WebP, JPEG o PNG como formato de salida.",
                                         "Ajusta la calidad de WebP y JPEG y convierte una imagen o todo el lote.",
                                         "Descarga cada resultado o guarda todas las imágenes en un archivo ZIP."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "WebP y JPEG permiten ajustar la calidad. PNG se exporta sin control de calidad. Al convertir a JPEG, las zonas transparentes reciben un fondo blanco."
                                        ],
                         "heading":  "Formatos y calidad"
                     },
                     {
                         "paragraphs":  [
                                            "Las imágenes conservan sus dimensiones originales. Cada lado admite hasta 32.767 píxeles y un máximo total de 100 millones de píxeles. Los archivos se procesan localmente y no se suben."
                                        ],
                         "heading":  "Dimensiones y privacidad"
                     }
                 ]
};

export default content;
