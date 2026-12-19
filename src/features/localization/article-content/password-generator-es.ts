import type { ArticleContent } from "./types";

const passwordGeneratorArticleES: ArticleContent = {
    "title":  "Generador de contraseñas privado: crea contraseñas seguras en tu navegador",
    "description":  "Crea contraseñas aleatorias y seguras con un generador privado. Elige entre 8 y 64 caracteres y genera contraseñas localmente en tu navegador.",
    "intro":  "Crear una contraseña segura y única es una de las formas más sencillas de mejorar la seguridad de tus cuentas en línea. Debe ser difícil de adivinar, suficientemente larga y diferente de las demás contraseñas que utilizas. El generador privado de contraseñas de FoxiFile crea contraseñas aleatorias directamente en tu navegador, con controles para elegir la longitud y los tipos de caracteres. La contraseña se genera localmente y nunca se envía a un servidor.",
    "readingTime":  "8 min read",
    "blocks":  [
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Un generador privado de contraseñas crea contraseñas aleatorias y mantiene el proceso en tu dispositivo. En lugar de elegir una contraseña por tu cuenta o reutilizar una combinación conocida, puedes generar una secuencia de caracteres más difícil de predecir. El generador de FoxiFile funciona directamente en el navegador y no envía la contraseña generada a un servidor."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "1. ¿Qué es un generador de contraseñas privado?",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Los nombres, las fechas de nacimiento, las palabras comunes y las secuencias numéricas previsibles pueden ser fáciles de adivinar. Reutilizar una contraseña también pone en riesgo otras cuentas si uno de los sitios sufre una brecha. Utiliza una contraseña diferente para cada cuenta, prefiere contraseñas largas, combina distintos tipos de caracteres, evita la información personal y guarda tus contraseñas en un gestor de confianza."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "2. ¿Por qué utilizar una contraseña aleatoria y segura?",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Crear una contraseña con FoxiFile es sencillo: abre la herramienta, elige la longitud con el control deslizante, selecciona los tipos de caracteres, activa si lo deseas la opción para excluir caracteres confusos y pulsa Generate Password. Después puedes copiar la contraseña y utilizarla en tu cuenta. La herramienta también muestra el número de caracteres y un nivel de seguridad estimado."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "3. Cómo generar una contraseña en línea",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "La longitud es un factor importante para la seguridad. Una contraseña aleatoria más larga suele ofrecer más combinaciones posibles y resulta más difícil de adivinar. FoxiFile permite elegir entre 8 y 64 caracteres. Ajusta la longitud a los requisitos del sitio o servicio y, cuando sea posible, prefiere una contraseña más larga."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "4. Elige la longitud de la contraseña",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Puedes elegir los grupos de caracteres incluidos: letras mayúsculas A–Z, letras minúsculas a–z, números 0–9 y símbolos especiales, incluidos signos de puntuación y otros símbolos. Puedes combinar los grupos según los requisitos del sitio. Debes seleccionar al menos un grupo y el generador garantiza que aparezca al menos un carácter de cada grupo seleccionado."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "5. Personaliza los tipos de caracteres",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Algunos caracteres se parecen, especialmente con ciertas fuentes o en pantallas pequeñas. Por ejemplo, la O mayúscula puede confundirse con el cero, y la l minúscula con el número 1. FoxiFile permite excluir O, 0, l y 1. Esta opción modifica el conjunto de caracteres disponible y puede facilitar la lectura, copia e introducción manual de la contraseña."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "6. Excluir caracteres confusos",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "FoxiFile utiliza la API del navegador crypto.getRandomValues() en lugar de la función habitual Math.random(). Esta API proporciona valores aleatorios criptográficamente seguros. El generador también utiliza Rejection Sampling para evitar sesgos en la selección de caracteres y después los mezcla de forma segura. La seguridad de tu cuenta también depende de cómo guardes y utilices la contraseña; usa contraseñas únicas y un gestor de confianza."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "7. ¿Qué seguridad ofrece la generación de contraseñas?",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "FoxiFile muestra uno de cuatro niveles estimados: débil, aceptable, fuerte o muy fuerte. La estimación se basa en la longitud de la contraseña y el tamaño del conjunto de caracteres disponible. Una contraseña más larga y un conjunto mayor aumentan las combinaciones posibles. La herramienta calcula una estimación de entropía en bits. Es una estimación matemática del espacio de búsqueda, no una garantía frente a todos los ataques ni una comprobación de filtraciones."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "8. Comprende la estimación de seguridad",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "FoxiFile genera contraseñas localmente en tu navegador mediante el generador criptográfico del navegador. La contraseña nunca se envía a un servidor. El proceso no requiere subir archivos, crear una cuenta ni proporcionar información personal. Puedes copiarla desde el campo de salida. Recuerda que al copiarla queda en el portapapeles del dispositivo; ten cuidado con los dispositivos compartidos y evita pegarla en aplicaciones o sitios no confiables."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "9. Genera contraseñas sin subirlas a un servidor",
                       "type":  "section"
                   },
                   {
                       "blocks":  [
                                      {
                                          "content":  [
                                                          "Una contraseña segura es más útil cuando es exclusiva de la cuenta que protege. No reutilices la misma contraseña en varios servicios, porque una brecha en un sitio puede poner en riesgo otras cuentas. Genera una contraseña aleatoria distinta para cada cuenta, elige una longitud admitida, combina tipos de caracteres cuando estén permitidos y guárdala en un gestor de confianza. No compartas contraseñas mediante mensajes inseguros."
                                                      ],
                                          "type":  "paragraph"
                                      }
                                  ],
                       "heading":  "10. Crea una contraseña única para cada cuenta",
                       "type":  "section"
                   }
               ],
    "faqTitle":  "Preguntas frecuentes",
    "faq":  [
                {
                    "question":  "¿El generador de contraseñas de FoxiFile es gratuito?",
                    "answer":  [
                                   "Sí. Puedes crear contraseñas aleatorias en tu navegador sin crear una cuenta."
                               ]
                },
                {
                    "question":  "¿Se suben las contraseñas generadas a un servidor?",
                    "answer":  [
                                   "No. Las contraseñas se generan localmente en tu navegador y nunca se envían a un servidor."
                               ]
                },
                {
                    "question":  "¿Qué longitud puede tener una contraseña?",
                    "answer":  [
                                   "Puedes elegir cualquier longitud entre 8 y 64 caracteres con el control deslizante."
                               ]
                },
                {
                    "question":  "¿Puedo generar una contraseña con números y símbolos?",
                    "answer":  [
                                   "Sí. Puedes seleccionar mayúsculas, minúsculas, números y símbolos especiales, por separado o combinados."
                               ]
                },
                {
                    "question":  "¿Qué hace la opción para excluir caracteres confusos?",
                    "answer":  [
                                   "Elimina O, cero, l minúscula y el número 1 del conjunto de caracteres disponible."
                               ]
                },
                {
                    "question":  "¿Cómo funciona la estimación de seguridad?",
                    "answer":  [
                                   "Se basa en la longitud y en el número de caracteres disponibles. Calcula una entropía aproximada y no comprueba las contraseñas en bases de datos de contraseñas filtradas."
                               ]
                }
            ],
    "relatedTool":  {
                        "href":  "/tools/password-generator/",
                        "label":  "Password Generator"
                    }
};

export default passwordGeneratorArticleES;
