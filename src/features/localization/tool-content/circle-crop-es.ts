import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Recortar imágenes en forma circular",
    "intro":  "Convierte imágenes en archivos PNG circulares con esquinas transparentes. Añade una o varias imágenes, ajusta la posición y el zoom y descarga cada resultado o un archivo ZIP.",
    "sections":  [
                     {
                         "paragraphs":  [
                                            "Añade una imagen al espacio de trabajo. Aparecerá en una vista circular y podrás moverla y ajustar el zoom hasta encuadrar el motivo como quieras."
                                        ],
                         "heading":  "Cómo recortar una imagen en círculo"
                     },
                     {
                         "heading":  "Ajustar la posición y el zoom",
                         "bullets":  [
                                         "Mueve la imagen para centrar el motivo.",
                                         "Usa el control de zoom para cambiar el tamaño de la imagen dentro del círculo.",
                                         "Restablece los ajustes cuando quieras empezar de nuevo."
                                     ]
                     },
                     {
                         "paragraphs":  [
                                            "El área exterior al círculo es transparente. Descarga el resultado como PNG o procesa varias imágenes y descárgalas juntas en un archivo ZIP."
                                        ],
                         "heading":  "Descargar un PNG transparente"
                     },
                     {
                         "paragraphs":  [
                                            "Los archivos se procesan localmente en tu navegador y no se suben. Puedes añadir varias imágenes, incluidos archivos HEIC y HEIF compatibles."
                                        ],
                         "heading":  "Procesamiento local y privado"
                     }
                 ]
};

export default content;
