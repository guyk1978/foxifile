import type { ToolContent } from "./types";

const content: ToolContent = {
    title: "Añadir texto a imágenes",
    intro: "Añade texto personalizado a tus imágenes. Crea y edita varias capas de texto, ajusta su apariencia y posición y exporta las imágenes terminadas.",
    sections: [
        {
            heading: "Añadir y organizar capas de texto",
            bullets: [
                "Añade varias capas de texto, selecciónalas, duplícalas o elimínalas.",
                "Mueve, cambia el tamaño y gira el texto directamente en la vista previa.",
                "Cambia el orden de las capas y utiliza deshacer y rehacer para revisar tus cambios."
            ]
        },
        {
            heading: "Personalizar la apariencia",
            paragraphs: [
                "Edita el texto y elige la fuente, el tamaño, el color, la alineación y la opacidad. Aplica negrita, cursiva y subrayado.",
                "Previsualiza los cambios mientras editas. Trabaja con varias imágenes en una misma sesión y personaliza cada una por separado."
            ]
        },
        {
            heading: "Exportar imágenes",
            paragraphs: [
                "Descarga las imágenes editadas en PNG, JPG o WebP. Ajusta la calidad de salida para los formatos JPG y WebP.",
                "Si editas varias imágenes, descarga todos los resultados juntos en un archivo ZIP."
            ]
        },
        {
            heading: "Procesamiento privado en el navegador",
            paragraphs: [
                "Tus imágenes se procesan localmente en el navegador y no se suben. Se admiten los formatos JPEG, PNG, WebP, BMP, HEIC y HEIF."
            ]
        }
    ]
};

export default content;