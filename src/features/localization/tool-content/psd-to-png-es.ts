import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertidor de PSD a PNG",
    "intro":  "Convierte archivos PSD y PSB compatibles en imágenes PNG desde tu navegador. El procesamiento se realiza localmente en tu dispositivo. La herramienta exporta la imagen aplanada, no las capas editables de Photoshop.",
    "sections":  [
                     {
                         "bullets":  [
                                         "Sube un archivo PSD o PSB.",
                                         "Convierte los datos de imagen compuesta compatibles.",
                                         "Descarga el archivo PNG."
                                     ],
                         "paragraphs":  [
                                            "Selecciona un archivo PSD o PSB, inicia la conversión y descarga la imagen PNG resultante."
                                        ],
                         "heading":  "Cómo convertir PSD a PNG"
                     },
                     {
                         "bullets":  [
                                         "Formatos: PSD y PSB.",
                                         "Modo de color: solo RGB.",
                                         "Profundidad: 8 bits por canal.",
                                         "Tamaño máximo: 50 MB.",
                                         "Imagen máxima: 12 millones de píxeles."
                                     ],
                         "paragraphs":  [
                                            "Se admiten archivos RGB de 8 bits por canal, archivos de hasta 50 MB e imágenes de hasta 12 millones de píxeles. Algunos archivos pueden incluir datos o funciones que no se puedan convertir."
                                        ],
                         "heading":  "Archivos compatibles y límites"
                     },
                     {
                         "paragraphs":  [
                                            "El PNG se genera a partir de los datos de imagen aplanada disponibles. Las capas no se conservan como capas editables y la herramienta no ofrece compatibilidad completa con Photoshop. La transparencia se conserva cuando está presente en la imagen compatible."
                                        ],
                         "heading":  "Qué incluye la conversión"
                     }
                 ]
};

export default content;
