import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Generador masivo de códigos QR",
  intro: "Crea varios códigos QR a partir de una lista de textos, enlaces o datos de hojas de cálculo. Importa archivos CSV o Excel, selecciona las columnas, personaliza el diseño y descarga los códigos por separado o en un archivo ZIP.",
  sections: [
    {
      heading: "¿Qué es un generador masivo de códigos QR?",
      paragraphs: [
        "Un generador masivo crea muchos códigos QR individuales a partir de una colección de valores en una sola operación. En lugar de introducir cada elemento por separado, puedes pegar una lista o importar una hoja de cálculo.",
        "Cada fila que contiene datos puede generar su propio código QR. Los valores duplicados se mantienen como entradas independientes."
      ]
    },
    {
      heading: "Añadir tus datos",
      paragraphs: [
        "Pega una lista con un valor por línea o importa un archivo CSV o Excel. Si la hoja contiene varias columnas, selecciona la columna con el contenido que deseas codificar y, opcionalmente, otra columna para las etiquetas."
      ],
      bullets: [
        "Pega textos o direcciones web, uno por línea.",
        "Importa archivos CSV o libros de Excel.",
        "Selecciona la hoja y la columna de contenido cuando sea necesario.",
        "Utiliza otra columna para asignar nombres o etiquetas a los códigos.",
        "Las filas vacías se omiten y los valores repetidos se conservan."
      ]
    },
    {
      heading: "Personalizar y generar códigos QR",
      paragraphs: [
        "Configura el aspecto común de todos los códigos: colores de primer plano y fondo, tamaño de imagen, margen y nivel de corrección de errores. Los mismos ajustes se aplican a todo el lote."
      ],
      bullets: [
        "Comprueba cuántos elementos se pueden generar.",
        "Revisa la vista previa y busca elementos concretos.",
        "Descarga cada código individualmente como imagen PNG.",
        "Crea un archivo ZIP con todas las imágenes QR.",
        "Imprime una hoja de códigos con sus etiquetas."
      ]
    },
    {
      heading: "Cómo utilizar el generador masivo",
      bullets: [
        "Pega una lista o carga un archivo CSV o Excel.",
        "Si has importado una hoja de cálculo, selecciona la hoja y la columna de contenido.",
        "Selecciona una columna de etiquetas si lo deseas.",
        "Ajusta las opciones de los códigos QR.",
        "Genera los códigos y revisa los resultados.",
        "Descarga imágenes individuales, crea un ZIP o imprime la hoja."
      ]
    },
    {
      heading: "Procesamiento local y privacidad",
      paragraphs: [
        "La lista y las hojas de cálculo se procesan localmente en tu navegador. La información utilizada para crear los códigos QR no se carga en FoxiFile ni se envía a un servicio externo de generación de códigos."
      ]
    }
  ]
};

export default content;