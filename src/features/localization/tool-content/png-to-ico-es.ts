import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertidor de PNG a ICO",
    "intro":  "Convierte una o varias imágenes PNG en archivos de icono ICO directamente en tu navegador. Cada archivo ICO incluye cuatro tamaños: 16 × 16, 32 × 32, 48 × 48 y 256 × 256 píxeles. Previsualiza las imágenes y descarga los iconos individualmente o juntos en un archivo ZIP.",
    "sections":  [
                     {
                         "bullets":  [
                                         "El único formato de entrada compatible es PNG.",
                                         "Cada archivo puede tener hasta 50 MB.",
                                         "Las imágenes no deben superar los 32.767 píxeles por lado ni los 100 millones de píxeles en total."
                                     ],
                         "paragraphs":  [
                                            "Sube o arrastra una o varias imágenes PNG. Cada imagen se convierte en su propio archivo ICO."
                                        ],
                         "heading":  "Añadir imágenes PNG"
                     },
                     {
                         "bullets":  [
                                         "Los cuatro tamaños se generan automáticamente.",
                                         "Se conservan las proporciones originales y la imagen se centra en un lienzo cuadrado transparente.",
                                         "El cambio de tamaño utiliza suavizado de imagen de alta calidad."
                                     ],
                         "paragraphs":  [
                                            "Cada archivo ICO contiene cuatro imágenes PNG integradas de 16 × 16, 32 × 32, 48 × 48 y 256 × 256 píxeles. Estos tamaños cubren usos habituales, incluidos los iconos de aplicaciones y accesos directos de Windows."
                                        ],
                         "heading":  "Crear iconos ICO de varios tamaños"
                     },
                     {
                         "bullets":  [
                                         "Descarga cada archivo ICO por separado.",
                                         "Descarga todos los iconos convertidos en un archivo png-to-ico.zip.",
                                         "Los archivos ICO generados conservan los nombres de los PNG originales."
                                     ],
                         "paragraphs":  [
                                            "Revisa cada imagen subida y sus dimensiones originales antes de descargar el icono generado."
                                        ],
                         "heading":  "Vista previa y descarga"
                     },
                     {
                         "bullets":  [
                                         "Solo se admiten imágenes PNG.",
                                         "La herramienta crea archivos ICO; no convierte archivos ICO de nuevo a PNG."
                                     ],
                         "paragraphs":  [
                                            "Las imágenes se decodifican y convierten mediante las funciones de imagen y canvas del navegador. Tus archivos se procesan localmente en tu navegador y no se suben a ningún servidor."
                                        ],
                         "heading":  "Privacidad y procesamiento local"
                     }
                 ]
};

export default content;
