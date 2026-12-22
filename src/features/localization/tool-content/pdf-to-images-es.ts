import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertir PDF a imágenes",
  intro: "Convierte las páginas de un PDF en imágenes PNG o JPG independientes directamente en tu navegador. Elige las páginas, ajusta la resolución y descarga las imágenes por separado o juntas en un archivo ZIP.",
  sections: [
    {
      heading: "¿Qué hace esta herramienta?",
      paragraphs: [
        "PDF a imágenes convierte las páginas de un documento PDF en archivos de imagen independientes. Puedes exportarlas en formato PNG o JPG y elegir la resolución de conversión."
      ]
    },
    {
      heading: "¿Para quién es?",
      paragraphs: [
        "Utiliza esta herramienta cuando necesites versiones en imagen de páginas PDF para compartir, presentaciones, documentos, sitios web u otros usos que requieran archivos de imagen individuales."
      ]
    },
    {
      heading: "¿Cómo se utiliza?",
      bullets: [
        "Selecciona o arrastra un archivo PDF al área de carga.",
        "Elige convertir todas las páginas, un intervalo o páginas específicas. También puedes seleccionar páginas desde la galería de miniaturas.",
        "Elige PNG o JPG y configura la resolución en 96, 150, 200 o 300 DPI.",
        "Para JPG, ajusta la calidad de imagen entre el 60 % y el 100 %.",
        "Inicia la conversión y descarga cada imagen por separado o todas juntas en un archivo ZIP."
      ]
    },
    {
      heading: "Formatos y ajustes",
      paragraphs: [
        "Entrada: PDF. Salida: PNG o JPG. Puedes convertir todas las páginas o elegir un intervalo o una lista de páginas específicas. Las listas admiten números separados por comas e intervalos, por ejemplo: 1, 3, 5-7. Las resoluciones disponibles son 96, 150, 200 y 300 DPI. La calidad JPG se puede ajustar entre el 60 % y el 100 % y solo está disponible para la salida JPG."
      ]
    },
    {
      heading: "Vista previa y descargas",
      paragraphs: [
        "La herramienta muestra miniaturas de las páginas para que puedas revisarlas y seleccionarlas antes de convertirlas. Puedes abrir una vista ampliada, ajustar el zoom y desplazarte entre páginas. Las imágenes convertidas se pueden descargar individualmente o juntas en un archivo ZIP."
      ]
    },
    {
      heading: "Tus archivos y privacidad",
      paragraphs: [
        "Tu PDF se procesa localmente en el navegador y no se carga en los servidores de FoxiFile."
      ]
    }
  ]
};

export default content;