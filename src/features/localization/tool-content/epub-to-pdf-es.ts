import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertidor de EPUB a PDF",
    "intro":  "Convierte libros electrónicos EPUB en archivos PDF descargables directamente en tu navegador. Añade varios libros, conviértelos por separado o todos juntos y descarga los resultados como PDF individuales o en un único archivo ZIP.",
    "sections":  [
                     {
                         "bullets":  [
                                         "Convierte varios libros EPUB en una misma sesión.",
                                         "Descarga cada PDF por separado o todos los libros convertidos en un archivo ZIP.",
                                         "Admite texto hebreo y latino."
                                     ],
                         "paragraphs":  [
                                            "El convertidor sigue el orden de lectura de los capítulos y reconstruye el contenido legible en formato PDF. Admite texto, títulos, párrafos, citas, listas numeradas y con viñetas, y muchas imágenes incrustadas. También crea marcadores PDF a partir de los títulos para facilitar la navegación."
                                        ],
                         "heading":  "Qué hace esta herramienta"
                     },
                     {
                         "heading":  "Cómo convertir EPUB a PDF",
                         "bullets":  [
                                         "Selecciona o arrastra uno o varios archivos EPUB al área de carga.",
                                         "Convierte un solo libro o inicia la conversión de todos los libros de la lista.",
                                         "Descarga cada PDF terminado o descarga todos los resultados juntos en un archivo ZIP."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Cada archivo EPUB debe tener un máximo de 50 MB. También se aplica un límite de contenido para mantener el procesamiento bajo control. Los diseños complejos y los recursos no compatibles pueden simplificarse u omitirse. El diseño del PDF se reconstruye y puede no coincidir exactamente con la apariencia del EPUB original."
                                        ],
                         "heading":  "Límites de archivo y formato"
                     },
                     {
                         "paragraphs":  [
                                            "Tus archivos se procesan localmente en el navegador y no se cargan a ningún servidor. Selecciona los EPUB que deseas convertir y descarga los PDF resultantes en tu dispositivo."
                                        ],
                         "heading":  "Privacidad"
                     }
                 ]
};

export default content;
