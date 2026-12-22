import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de temperatura",
  intro: "Convierte temperaturas entre Celsius, Fahrenheit y Kelvin al instante. Introduce un valor, selecciona las unidades y consulta el resultado actualizado automáticamente.",
  sections: [
    {
      heading: "Qué hace esta herramienta",
      paragraphs: [
        "El conversor permite convertir entre Celsius (°C), Fahrenheit (°F) y Kelvin (K). El resultado se recalcula al cambiar el valor o las unidades."
      ],
      bullets: [
        "Conversiones en ambas direcciones entre las tres escalas.",
        "Intercambio de las unidades de origen y destino.",
        "Copiar el resultado o la expresión completa de conversión."
      ]
    },
    {
      heading: "Cómo usar el conversor",
      paragraphs: [
        "Introduce una temperatura, selecciona su unidad y elige la unidad de destino. El resultado se calcula automáticamente. Usa el control de intercambio para invertir la conversión."
      ]
    },
    {
      heading: "Conversiones guardadas e historial",
      paragraphs: [
        "Guarda conversiones frecuentes con un nombre y un color personalizados. Puedes cargarlas, cambiarles el nombre o el color y eliminarlas. También puedes consultar las conversiones recientes."
      ]
    },
    {
      heading: "Precisión y valores válidos",
      paragraphs: [
        "Las temperaturas inferiores al cero absoluto no son válidas. El conversor comprueba el límite mínimo de cada escala y evita mostrar decimales innecesarios."
      ]
    },
    {
      heading: "Privacidad y almacenamiento",
      paragraphs: [
        "Las conversiones guardadas y el historial se almacenan localmente en el navegador mediante IndexedDB. No se suben a un servidor de FoxiFile."
      ]
    }
  ]
};

export default content;