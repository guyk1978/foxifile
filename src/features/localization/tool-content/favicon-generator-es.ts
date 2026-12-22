import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Generador de favicons",
    "intro":  "Crea un conjunto completo de favicons e iconos para aplicaciones a partir de imágenes PNG, JPEG, WebP o SVG. Previsualiza los resultados, ajusta la imagen y descarga todos los archivos en un paquete ZIP.",
    "sections":  [
                     {
                         "bullets":  [
                                         "Iconos PNG de 16×16, 32×32, 48×48, 180×180, 192×192 y 512×512 píxeles.",
                                         "Archivo ICO con tamaños de 16×16, 32×32 y 48×48."
                                     ],
                         "paragraphs":  [
                                            "Añade una o varias imágenes PNG, JPEG, WebP o SVG. Cada imagen de origen puede generar su propio paquete de iconos."
                                        ],
                         "heading":  "Imágenes compatibles y tamaños"
                     },
                     {
                         "bullets":  [
                                         "Ajuste de imagen: contain o cover.",
                                         "Margen del 0% al 30%.",
                                         "Fondo transparente o color personalizado."
                                     ],
                         "paragraphs":  [
                                            "Elige contain para mostrar la imagen completa o cover para llenar el área del icono. Ajusta el margen y utiliza un fondo transparente o un color personalizado."
                                        ],
                         "heading":  "Personaliza el aspecto"
                     },
                     {
                         "bullets":  [
                                         "Descarga los iconos y favicon.ico.",
                                         "Incluye site.webmanifest y un fragmento HTML con las etiquetas de enlace del favicon.",
                                         "Descarga varios paquetes juntos en un archivo ZIP."
                                     ],
                         "paragraphs":  [
                                            "Previsualiza los iconos en distintos tamaños, cambia entre fondos claros y oscuros y amplía la vista para revisar el resultado."
                                        ],
                         "heading":  "Vista previa y descarga"
                     },
                     {
                         "paragraphs":  [
                                            "Tus archivos se procesan localmente en tu navegador y no se cargan a ningún servidor."
                                        ],
                         "heading":  "Privacidad"
                     }
                 ]
};

export default content;
