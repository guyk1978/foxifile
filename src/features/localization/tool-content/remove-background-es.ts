import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Eliminador de fondos con IA",
    "intro":  "Elimina el fondo de tus imágenes con una herramienta basada en inteligencia artificial que funciona en tu navegador. Compara la imagen original con el resultado transparente y descarga el PNG terminado.",
    "sections":  [
                     {
                         "heading":  "¿Qué hace esta herramienta?",
                         "paragraphs":  [
                                            "La herramienta utiliza un modelo de IA para identificar el sujeto principal de una imagen y crear un fondo transparente a su alrededor. El resultado es una imagen PNG con transparencia que conserva las dimensiones originales."
                                        ]
                     },
                     {
                         "heading":  "¿Para quién es?",
                         "paragraphs":  [
                                            "Es útil para preparar fotos de productos, retratos, gráficos y otras imágenes para presentaciones, sitios web, tiendas online, documentos y proyectos creativos que necesitan un fondo transparente."
                                        ]
                     },
                     {
                         "heading":  "¿Cómo se utiliza?",
                         "bullets":  [
                                         "Selecciona o arrastra una o varias imágenes al área de carga.",
                                         "Elige una imagen de la galería para trabajar con ella.",
                                         "Pulsa Eliminar fondo para iniciar el procesamiento con IA de esa imagen.",
                                         "Compara la imagen original con el resultado de fondo transparente.",
                                         "Descarga el PNG terminado o todas las imágenes completadas en un archivo ZIP."
                                     ]
                     },
                     {
                         "heading":  "¿Qué formatos y opciones admite?",
                         "bullets":  [
                                         "Entrada: formatos de imagen que el navegador pueda decodificar. El área de carga acepta archivos de imagen y extensiones HEIC/HEIF, pero la decodificación depende del navegador.",
                                         "Salida: PNG con fondo transparente.",
                                         "El resultado conserva las dimensiones originales de la imagen.",
                                         "Puedes añadir varias imágenes a la galería, pero la eliminación del fondo se inicia por separado para cada una.",
                                         "Las imágenes completadas se pueden descargar individualmente o juntas en un archivo ZIP.",
                                         "El modelo de IA requiere compatibilidad con WebGPU en el navegador. No existe una alternativa automática mediante WASM."
                                     ]
                     },
                     {
                         "heading":  "¿Qué ocurre con tus archivos?",
                         "paragraphs":  [
                                            "El procesamiento se realiza localmente en tu navegador mediante un modelo de IA y WebGPU. Tus imágenes no se suben a nuestro servidor. El modelo analiza una representación de 512 × 512 y aplica su máscara de transparencia estimada a las dimensiones originales. Los resultados pueden variar según la imagen."
                                        ]
                     }
                 ],
    "articleLink":  {
                        "label":  "Lee la guía: Cómo eliminar el fondo de una imagen online",
                        "href":  "/articles/remove-image-background-online/"
                    }
};

export default content;
