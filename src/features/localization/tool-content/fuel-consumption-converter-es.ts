import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de consumo de combustible",
  intro: "Convierte valores de consumo y eficiencia de combustible entre unidades métricas, estadounidenses y británicas. Edita cualquiera de los campos para obtener una conversión inmediata y guarda conversiones e historial en tu navegador.",
  sections: [
    {
      heading: "Consumo y eficiencia de combustible",
      paragraphs: [
        "El consumo de combustible indica cuánto combustible utiliza un vehículo en una distancia determinada. Los litros por 100 kilómetros (L/100 km) miden el combustible necesario para recorrer 100 kilómetros. Un valor menor significa una mejor eficiencia.",
        "La eficiencia de combustible indica qué distancia recorre un vehículo con una cantidad determinada de combustible. Los kilómetros por litro (km/L) y las millas por galón (MPG) utilizan este enfoque, por lo que los valores más altos indican una mayor eficiencia."
      ]
    },
    {
      heading: "Cómo convertir unidades",
      paragraphs: [
        "Introduce un valor en cualquiera de los campos y selecciona las unidades de origen y destino. El otro campo se actualiza automáticamente. También puedes intercambiar las unidades para invertir la conversión.",
        "El conversor admite litros por 100 kilómetros, kilómetros por litro, millas por galón estadounidense y millas por galón imperial (británico). Los galones estadounidenses e imperiales tienen tamaños diferentes; selecciona la unidad MPG correcta."
      ],
      bullets: [
        "Litros por 100 kilómetros (L/100 km)",
        "Kilómetros por litro (km/L)",
        "Millas por galón estadounidense (MPG US)",
        "Millas por galón imperial (MPG UK)"
      ]
    },
    {
      heading: "Funciones útiles",
      bullets: [
        "Edita cualquiera de los valores para convertir en ambos sentidos.",
        "Busca unidades y filtra por categoría métrica, estadounidense o británica.",
        "Intercambia las unidades seleccionadas.",
        "Copia el valor convertido o la expresión de conversión.",
        "Guarda conversiones con un nombre y color personalizados.",
        "Cambia el nombre o el color, o elimina conversiones guardadas.",
        "Consulta el historial de conversiones recientes."
      ]
    },
    {
      heading: "¿Para quién es este conversor?",
      paragraphs: [
        "Es útil para conductores, propietarios de vehículos, mecánicos, viajeros y cualquier persona que compare datos de eficiencia, especificaciones de vehículos o consumo de combustible entre países."
      ]
    },
    {
      heading: "Privacidad",
      paragraphs: [
        "Las conversiones, los elementos guardados y el historial se gestionan en tu navegador mediante almacenamiento local. Tus valores no se envían a ningún servidor."
      ]
    }
  ]
};

export default content;