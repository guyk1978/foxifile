import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Convertidor de SVG a PNG",
    "intro":  "Convierte uno o varios archivos vectoriales SVG en imágenes PNG directamente en tu navegador. Conserva las dimensiones originales o define un tamaño personalizado, elige un fondo transparente o sólido, previsualiza los resultados y descarga las imágenes por separado o en un archivo ZIP.",
    "sections":  [
                     {
                         "bullets":  [
                                         "El formato de entrada compatible es SVG.",
                                         "Las dimensiones se detectan mediante width, height o viewBox. Si no están disponibles, se utiliza 512 × 512 píxeles."
                                     ],
                         "paragraphs":  [
                                            "Sube o arrastra uno o varios archivos SVG. Se admiten archivos de hasta 10 MB cada uno y se genera una imagen PNG independiente por archivo."
                                        ],
                         "heading":  "Añadir archivos SVG"
                     },
                     {
                         "bullets":  [
                                         "Define el ancho y el alto por separado.",
                                         "Cada lado puede medir hasta 32.767 píxeles.",
                                         "El área máxima de salida es de 100 millones de píxeles."
                                     ],
                         "paragraphs":  [
                                            "De forma predeterminada, cada PNG utiliza las dimensiones detectadas en el SVG original. Activa el tamaño personalizado para definir el ancho y el alto."
                                        ],
                         "heading":  "Elegir las dimensiones de salida"
                     },
                     {
                         "paragraphs":  [
                                            "Elige un fondo transparente para conservar la transparencia o desactívala y selecciona un color de fondo sólido."
                                        ],
                         "heading":  "Configurar el fondo"
                     },
                     {
                         "bullets":  [
                                         "Las descargas individuales conservan el nombre original con la extensión .png.",
                                         "Descarga todos los resultados en un archivo svg-to-png.zip."
                                     ],
                         "paragraphs":  [
                                            "El convertidor genera vistas previas PNG y muestra las dimensiones de salida. Puedes descargar cada imagen por separado o todas las imágenes convertidas juntas."
                                        ],
                         "heading":  "Vista previa y descarga"
                     },
                     {
                         "bullets":  [
                                         "Tus archivos se procesan localmente en tu navegador y no se suben a ningún servidor.",
                                         "Las dimensiones muy grandes pueden superar los límites de tamaño o de píxeles."
                                     ],
                         "paragraphs":  [
                                            "El contenido SVG se depura antes de renderizarlo. Se eliminan elementos no compatibles, controladores de eventos, estilos y referencias externas no seguras. Algunas funciones SVG avanzadas pueden verse diferentes en el PNG."
                                        ],
                         "heading":  "Procesamiento de SVG y privacidad"
                     }
                 ]
};

export default content;
