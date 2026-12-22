import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Conversor de mayúsculas y minúsculas",
    "intro":  "Convierte texto entre estilos de escritura habituales y formatos de nombres utilizados en programación. Elige un estilo y el resultado se actualiza automáticamente.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Admite MAYÚSCULAS, minúsculas, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case y CONSTANT_CASE."
                                        ],
                         "heading":  "Formatos disponibles"
                     },
                     {
                         "heading":  "Cómo usar el conversor",
                         "bullets":  [
                                         "Escribe o pega el texto en el área de entrada.",
                                         "Selecciona el formato deseado en la lista.",
                                         "Revisa el resultado en el área de salida.",
                                         "Copia el resultado o borra el texto para empezar de nuevo."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "Los cambios de mayúsculas y minúsculas modifican la capitalización conservando la estructura del texto cuando corresponde. Los formatos de nombres separan el texto en palabras y las unen con la capitalización o los separadores adecuados."
                                        ],
                         "heading":  "Cómo funcionan las conversiones"
                     },
                     {
                         "paragraphs":  [
                                            "El texto se procesa localmente en tu navegador y no se carga en ningún servidor."
                                        ],
                         "heading":  "Privacidad"
                     }
                 ]
};

export default content;
