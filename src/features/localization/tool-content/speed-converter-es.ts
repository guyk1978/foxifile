import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de velocidad",
  intro: "Convierte medidas de velocidad entre unidades métricas, imperiales, náuticas y especializadas. Introduce un valor para ver al instante la velocidad equivalente.",
  sections: [
    {
      heading: "¿Qué es un conversor de velocidad?",
      paragraphs: [
        "Un conversor de velocidad transforma una medida de una unidad a otra sin cambiar la velocidad física representada.",
        "Esta herramienta admite kilómetros por hora, metros por segundo, millas por hora, pies por segundo, nudos y Mach."
      ]
    },
    {
      heading: "Cómo convertir velocidades",
      bullets: [
        "Introduce un valor de velocidad no negativo en cualquiera de los campos.",
        "Selecciona las unidades de origen y destino.",
        "El valor equivalente se calcula automáticamente.",
        "Usa el control de intercambio para invertir la dirección de la conversión.",
        "Copia el resultado o la expresión completa de conversión."
      ]
    },
    {
      heading: "Guardar y consultar conversiones",
      paragraphs: [
        "Guarda conversiones frecuentes con un nombre y un color personalizados. Puedes cargarlas, cambiarles el nombre o el color y eliminarlas.",
        "El historial de conversiones recientes también está disponible para consultarlo rápidamente."
      ]
    },
    {
      heading: "¿Para quién es esta herramienta?",
      paragraphs: [
        "Es útil para estudiantes, conductores, viajeros, deportistas, navegantes y cualquier persona que compare medidas de velocidad."
      ]
    },
    {
      heading: "Privacidad y almacenamiento",
      paragraphs: [
        "Las conversiones se calculan en el navegador. Las conversiones guardadas y el historial se almacenan localmente mediante IndexedDB y no se suben a un servidor."
      ]
    }
  ]
};

export default content;