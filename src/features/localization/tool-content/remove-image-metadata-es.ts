import type { ToolContent } from "./types";

const content: ToolContent = {
    "title": "Eliminar metadatos de imágenes online",
    "intro": "Elimina los metadatos incrustados creando nuevas copias de tus imágenes en el navegador. Procesa varias imágenes y descárgalas individualmente o en un archivo ZIP.",
    "sections": [
        {
            "heading": "Cómo funciona la eliminación de metadatos",
            "paragraphs": [
                "La herramienta vuelve a dibujar cada imagen en un nuevo lienzo y exporta un archivo nuevo. Así se eliminan los metadatos que no se conservan durante la exportación, como la información EXIF habitual."
            ]
        },
        {
            "heading": "Añadir y procesar varias imágenes",
            "bullets": [
                "Añade imágenes JPEG, PNG, WebP, HEIC o HEIF.",
                "Procesa las imágenes individualmente o varios archivos en una misma sesión.",
                "Descarga cada imagen procesada o reúne los resultados en un archivo ZIP."
            ]
        },
        {
            "heading": "Formatos de salida y calidad",
            "paragraphs": [
                "Las imágenes JPEG, PNG y WebP se exportan en sus respectivos formatos. Los archivos HEIC y HEIF se convierten a PNG. La nueva codificación puede cambiar el tamaño del archivo o algunas características de la imagen, así que conserva los originales si necesitas copias sin modificar."
            ]
        },
        {
            "heading": "Procesamiento privado en tu navegador",
            "paragraphs": [
                "Tus imágenes se procesan localmente en el navegador y no se suben. La herramienta crea archivos nuevos sin enviar tus fotos a un servidor."
            ]
        }
    ]
};

export default content;