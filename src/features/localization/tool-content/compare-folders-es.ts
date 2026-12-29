import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Comparar carpetas",
  intro: "Compara dos carpetas para identificar archivos añadidos, eliminados, modificados o idénticos. FoxiFile compara el contenido mediante SHA-256 directamente en tu navegador y permite descargar un informe CSV.",
  sections: [
    {
      heading: "¿Qué hace Comparar carpetas?",
      paragraphs: [
        "La herramienta compara las rutas relativas y el contenido de los archivos de dos carpetas seleccionadas, incluidos los archivos de las subcarpetas. Utiliza hashes SHA-256 para determinar si los archivos con la misma ruta tienen el mismo contenido."
      ]
    },
    {
      heading: "Cómo entender los resultados",
      bullets: [
        "Añadido: el archivo solo existe en la segunda carpeta.",
        "Falta: el archivo solo existe en la primera carpeta.",
        "Modificado: el archivo existe en ambas carpetas, pero su contenido es diferente.",
        "Idéntico: el archivo existe en ambas carpetas y su contenido coincide."
      ]
    },
    {
      heading: "Cómo comparar dos carpetas",
      bullets: [
        "Selecciona la primera carpeta.",
        "Selecciona la segunda carpeta.",
        "Inicia la comparación y espera a que termine el cálculo de hashes.",
        "Filtra los resultados por estado para centrarte en determinadas diferencias.",
        "Descarga el informe de comparación en formato CSV."
      ]
    },
    {
      heading: "Procesamiento privado en el navegador",
      paragraphs: [
        "El contenido de las carpetas se lee y compara localmente en tu navegador. Los archivos no se suben a FoxiFile. Los hashes SHA-256 se calculan en el navegador para comparar el contenido."
      ]
    }
  ]
};

export default content;
