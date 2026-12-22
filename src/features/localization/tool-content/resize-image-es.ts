import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Cambiar el tamaño de imágenes online",
    "intro":  "Cambia el tamaño de una imagen o de varias directamente en tu navegador. Define dimensiones exactas en píxeles o un porcentaje, elige el formato de salida y descarga las imágenes.",
    "sections":  [
                     {
                         "heading":  "Cómo cambiar el tamaño",
                         "bullets":  [
                                         "Añade una o varias imágenes al espacio de trabajo.",
                                         "Define el ancho y el alto en píxeles o selecciona un porcentaje.",
                                         "Mantén la proporción original para evitar deformaciones.",
                                         "Elige WebP, JPEG o PNG y ajusta la calidad para WebP o JPEG.",
                                         "Descarga los resultados por separado o juntos en un archivo ZIP."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "WebP y JPEG permiten ajustar la calidad. PNG se exporta sin un ajuste de calidad. Al convertir una imagen transparente a JPEG, las zonas transparentes se rellenan de blanco."
                                        ],
                         "heading":  "Formatos y calidad"
                     },
                     {
                         "paragraphs":  [
                                            "Cada dimensión debe estar entre 1 y 32.767 píxeles y la imagen no puede superar los 100 millones de píxeles. Los archivos HEIC y HEIF dependen de la compatibilidad de decodificación del navegador. Las imágenes se procesan localmente en tu navegador y no se suben."
                                        ],
                         "heading":  "Límites y privacidad"
                     }
                 ]
};

export default content;
