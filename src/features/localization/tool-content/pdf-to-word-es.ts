import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Cómo convertir PDF a Word",
  intro: "Convierte documentos PDF en archivos Word editables. Procesa varios PDF, descarga cada archivo DOCX por separado o reúne los documentos convertidos en un archivo ZIP.",
  sections: [
    {
      heading: "¿Qué hace la herramienta PDF a Word?",
      paragraphs: [
        "La herramienta convierte documentos PDF en archivos DOCX editables. Puedes añadir varios PDF y convertirlos individualmente o procesar toda la lista en secuencia.",
        "El informe de conversión puede señalar contenido eliminado, degradado o sustituido durante el proceso para que puedas revisar posibles diferencias en el documento resultante."
      ]
    },
    {
      heading: "¿Para quién es esta herramienta?",
      paragraphs: [
        "Es útil cuando necesitas seguir editando en Microsoft Word u otra aplicación compatible con DOCX el texto de un PDF. Puede servir para informes, documentos, formularios y otros PDF que contienen texto seleccionable."
      ]
    },
    {
      heading: "¿Cómo se utiliza?",
      bullets: [
        "Sube uno o varios archivos PDF.",
        "Si un PDF está protegido con contraseña, introdúcela cuando se te solicite.",
        "Convierte un archivo individual o inicia la conversión de todos los archivos de la lista.",
        "Revisa el estado de conversión de cada archivo y los cambios de contenido indicados.",
        "Descarga cada archivo DOCX por separado o descarga todos los documentos completados en un archivo ZIP."
      ]
    },
    {
      heading: "¿Qué formatos y opciones admite?",
      paragraphs: [
        "El formato de entrada es PDF y el formato de salida es DOCX. Se pueden procesar varios PDF en secuencia y descargar los documentos convertidos individualmente o juntos en un ZIP.",
        "La herramienta extrae texto seleccionable. Los PDF escaneados que solo contienen imágenes necesitan OCR antes de la conversión. Esta herramienta no ofrece OCR. El informe puede señalar contenido que no se haya podido conservar por completo."
      ]
    },
    {
      heading: "¿Qué ocurre con tus archivos?",
      paragraphs: [
        "Tus PDF se procesan localmente en el navegador y no se suben a nuestro servidor. Los documentos Word y el archivo ZIP se generan en el navegador para descargarlos en tu dispositivo."
      ]
    }
  ]
};

export default content;