import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Divisor de CSV",
  intro: "Divide un archivo CSV grande en archivos más pequeños según el número máximo de filas de datos. Cada parte conserva la fila de encabezados original y el procesamiento se realiza en tu navegador.",
  sections: [
    {
      heading: "¿Qué hace el divisor de CSV?",
      paragraphs: [
        "Divide un archivo CSV en varios archivos más pequeños. Elige el máximo de filas de datos por archivo y la herramienta crea partes numeradas."
      ]
    },
    {
      heading: "Encabezados y formato CSV",
      bullets: [
        "La fila de encabezados original se incluye al principio de cada parte.",
        "El encabezado no cuenta como una fila de datos.",
        "Se conservan las comas, comillas, comillas escapadas y saltos de línea dentro de campos entrecomillados."
      ]
    },
    {
      heading: "Cómo dividir un archivo CSV",
      bullets: [
        "Selecciona un archivo CSV de tu dispositivo.",
        "Indica el máximo de filas de datos por archivo.",
        "Selecciona Dividir CSV para crear las partes.",
        "Descarga cada parte por separado o todas juntas en un archivo ZIP."
      ]
    },
    {
      heading: "Procesamiento privado en el navegador",
      paragraphs: [
        "El archivo CSV se lee y procesa localmente en tu navegador. No se carga en FoxiFile y el archivo original no se modifica."
      ]
    }
  ]
};

export default content;