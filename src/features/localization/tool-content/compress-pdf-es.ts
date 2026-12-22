import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Comprimir archivos PDF sin subirlos",
  intro: "Reduce el tamaño de tus archivos PDF directamente en el navegador. Elige un nivel de compresión, procesa uno o varios archivos y descarga los resultados sin subir tus documentos a un servidor.",
  sections: [
    {
      heading: "¿Qué hace la herramienta para comprimir PDF?",
      paragraphs: [
        "La herramienta ayuda a reducir el tamaño de los documentos PDF. Los archivos más pequeños pueden ser más fáciles de almacenar, compartir y adjuntar a correos electrónicos.",
        "Puedes elegir un nivel de compresión para cada archivo y procesarlos individualmente o en conjunto."
      ]
    },
    {
      heading: "¿Para quién es esta herramienta?",
      paragraphs: [
        "Es útil para quienes necesitan reducir el tamaño de documentos PDF antes de compartirlos, almacenarlos o enviarlos.",
        "También permite trabajar con varios documentos PDF en una misma sesión."
      ],
      bullets: [
        "Personas que preparan archivos PDF para correos electrónicos.",
        "Estudiantes y profesionales que comparten documentos.",
        "Personas que organizan o almacenan varios archivos PDF."
      ]
    },
    {
      heading: "Cómo comprimir archivos PDF",
      paragraphs: [
        "Añade uno o varios archivos PDF, elige el nivel de compresión de cada archivo e inicia el proceso."
      ],
      bullets: [
        "Selecciona los archivos PDF.",
        "Elige compresión Ligera, Recomendada o Fuerte.",
        "Comprime un archivo individualmente o utiliza Comprimir todo.",
        "Descarga cada resultado por separado o todos juntos en un archivo ZIP."
      ]
    },
    {
      heading: "Formatos compatibles",
      paragraphs: [
        "La herramienta acepta documentos PDF y permite seleccionar varios archivos PDF en una misma sesión.",
        "Los resultados son archivos PDF. Puedes descargar varios resultados juntos en un archivo ZIP."
      ]
    },
    {
      heading: "Tu privacidad es lo primero",
      paragraphs: [
        "El procesamiento se realiza localmente en tu navegador mediante WebAssembly. Los documentos se procesan en tu dispositivo y no se suben a nuestro servidor.",
        "Puedes utilizar la herramienta sin enviar tus documentos a un servicio remoto de procesamiento."
      ]
    }
  ],
  articleLink: {
    label: "Más información sobre cómo comprimir PDF sin subirlos",
    href: "/articles/compress-pdf-without-uploading/"
  }
};

export default content;