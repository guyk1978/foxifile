import type { ToolContent } from "./types";
const content: ToolContent = {
    title: "Convertir imágenes a texto online",
    intro: "Extrae texto editable de imágenes mediante OCR. Reconoce texto en 11 idiomas, revisa y edita el resultado, y cópialo o descarga archivos TXT.",
    sections: [
        { heading: "Cómo funciona el OCR de imágenes", paragraphs: ["El reconocimiento óptico de caracteres (OCR) analiza la imagen e identifica caracteres y palabras. La herramienta utiliza Tesseract OCR en tu navegador y carga el motor y los datos de idioma desde los archivos de FoxiFile."] },
        { heading: "Añadir imágenes y elegir idiomas", bullets: ["Sube imágenes JPG, JPEG, PNG, WebP, BMP, HEIC o HEIF.", "Elige entre 11 idiomas: inglés, hebreo, árabe, español, francés, alemán, italiano, portugués, ruso, chino simplificado y japonés.", "Procesa varias imágenes en una sesión y obtén texto separado para cada una."] },
        { heading: "Revisar, copiar y descargar el texto", bullets: ["Revisa y edita el texto reconocido.", "Copia el resultado al portapapeles.", "Descarga un resultado como TXT o varios resultados en un archivo ZIP."] },
        { heading: "Límites y precisión del reconocimiento", paragraphs: ["Cada imagen puede tener hasta 40 MB y 100 megapíxeles. Para OCR, se redimensiona cuando es necesario para respetar los límites de procesamiento.", "La precisión depende de la resolución, nitidez, contraste, orientación y del idioma seleccionado. La escritura manuscrita, las fuentes inusuales, los diseños complejos y las imágenes de baja calidad pueden producir errores. Revisa siempre el resultado; el OCR no garantiza una transcripción perfecta."] },
        { heading: "Procesamiento privado en tu navegador", paragraphs: ["El reconocimiento se ejecuta en tu navegador. Las imágenes no se suben a un servidor de procesamiento de FoxiFile. El motor OCR y los datos de idioma se cargan desde los archivos de la aplicación y pueden guardarse en la caché del navegador."] }
    ]
};
export default content;