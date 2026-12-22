import type { ToolContent } from "./types";

const content: ToolContent = {
    "title":  "Voltear imágenes horizontal o verticalmente",
    "intro":  "Voltea imágenes horizontalmente, verticalmente o en ambas direcciones. Previsualiza el resultado, elige PNG o JPEG y descarga imágenes individuales o un archivo ZIP.",
    "sections":  [
                     {
                         "heading":  "Elige la dirección del volteo",
                         "bullets":  [
                                         "Voltea horizontalmente para crear una imagen reflejada de izquierda a derecha.",
                                         "Voltea verticalmente para invertir la imagen de arriba abajo.",
                                         "Voltea en ambas direcciones para aplicar los dos cambios a la vez."
                                     ]
                     },
                     {
                         "heading":  "Previsualiza y exporta tus imágenes",
                         "paragraphs":  [
                                            "Añade una o varias imágenes y selecciona la que quieras editar. Elige una dirección y consulta el resultado en la vista previa. Puedes cambiar la dirección antes de exportar.",
                                            "Exporta el resultado como PNG o JPEG. Si eliges JPEG, puedes ajustar la calidad. Descarga cada imagen por separado o reúne varios resultados en un único archivo ZIP."
                                        ]
                     },
                     {
                         "heading":  "Procesamiento privado en el navegador",
                         "paragraphs":  [
                                            "Tus imágenes se procesan localmente en el navegador y no se suben a ningún servidor. Puedes añadir varias imágenes, incluidos archivos HEIC y HEIF compatibles."
                                        ]
                     }
                 ]
};

export default content;
