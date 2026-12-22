import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertidor de peso",
  intro: "Convierte pesos y masas entre unidades métricas, imperiales, estadounidenses y especializadas. Obtén resultados al instante, guarda conversiones útiles y consulta cálculos recientes.",
  sections: [
    {
      heading: "Qué hace esta herramienta",
      paragraphs: [
        "Convierte entre 16 unidades de peso y masa, desde microgramos y miligramos hasta kilogramos, toneladas, libras, onzas y unidades especializadas como quilates, granos y onzas troy.",
        "El convertidor utiliza las definiciones y los factores de conversión integrados en la herramienta."
      ]
    },
    {
      heading: "Cómo convertir el peso",
      bullets: [
        "Introduce un número no negativo.",
        "Selecciona las unidades de origen y destino mediante los selectores con búsqueda.",
        "Consulta el resultado mientras escribes.",
        "Intercambia las unidades o copia el resultado y la expresión de conversión."
      ]
    },
    {
      heading: "Categorías de unidades",
      paragraphs: [
        "Explora las categorías Métrica, Imperial y estadounidense, y Especializada. Busca por nombre o símbolo de la unidad."
      ]
    },
    {
      heading: "Guardar y consultar conversiones",
      paragraphs: [
        "Guarda conversiones frecuentes con un nombre y un color personalizados. Puedes cargarlas, cambiarles el nombre o el color y eliminarlas.",
        "Los cálculos recientes también se guardan en el navegador, hasta un máximo de 50 conversiones."
      ]
    },
    {
      heading: "Para quién es esta herramienta",
      paragraphs: [
        "Es útil para mediciones cotidianas, cocina, educación, compras, ciencia, joyería y otras tareas que requieren convertir unidades de peso."
      ]
    },
    {
      heading: "Privacidad y almacenamiento en el navegador",
      paragraphs: [
        "Las conversiones guardadas y los cálculos recientes se almacenan en IndexedDB en tu navegador. Permanecen en este navegador y no se cargan como parte de la conversión."
      ]
    }
  ]
};

export default content;