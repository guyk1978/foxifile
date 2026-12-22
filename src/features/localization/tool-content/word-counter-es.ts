import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Contador de palabras",
    "intro":  "Analiza textos al instante con recuentos de palabras y caracteres, estadísticas de frases y párrafos y estimaciones del tiempo de lectura y habla.",
    "sections":  [
                     {
                         "heading":  "Qué puedes medir",
                         "bullets":  [
                                         "Palabras y caracteres, con y sin espacios.",
                                         "Frases, párrafos y líneas.",
                                         "Tiempo estimado de lectura y habla.",
                                         "Promedio de palabras por frase y longitud media de las palabras."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Escribe o pega texto en el editor. Las estadísticas se actualizan automáticamente.",
                                            "Usa Pegar para añadir texto del portapapeles, Copiar para copiar el texto actual o Limpiar para vaciar el editor."
                                        ],
                         "heading":  "Cómo usar la herramienta"
                     },
                     {
                         "paragraphs":  [
                                            "Los tiempos son estimaciones basadas en la longitud del texto y en velocidades medias configuradas. El tiempo real depende del ritmo de cada persona."
                                        ],
                         "heading":  "Comprender las estimaciones"
                     },
                     {
                         "paragraphs":  [
                                            "El análisis se realiza en tu navegador. El texto no se carga en un servidor."
                                        ],
                         "heading":  "Privacidad"
                     }
                 ]
};

export default content;
