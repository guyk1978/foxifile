import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertidor de área",
  intro: "Convierte medidas de superficie entre unidades métricas, imperiales, estadounidenses y unidades de terreno.",
  sections: [
    {
      heading: "Qué hace este convertidor",
      paragraphs: [
        "Convierte entre milímetros cuadrados, centímetros cuadrados, metros cuadrados, kilómetros cuadrados, pulgadas cuadradas, pies cuadrados, yardas cuadradas, millas cuadradas, hectáreas y acres.",
        "El resultado se actualiza al cambiar el valor o las unidades."
      ]
    },
    {
      heading: "Cómo convertir un área",
      bullets: [
        "Introduce el valor que quieres convertir.",
        "Selecciona la unidad de origen y la unidad de destino.",
        "Consulta el valor convertido en el campo de resultado.",
        "Usa el control de intercambio para invertir la conversión."
      ]
    },
    {
      heading: "Unidades métricas, imperiales y de terreno",
      paragraphs: [
        "Incluye unidades métricas e imperiales habituales, además de hectáreas y acres para medir terrenos.",
        "Las conversiones utilizan factores basados en el metro cuadrado. No se admiten valores negativos."
      ]
    },
    {
      heading: "Guardar y recuperar conversiones",
      paragraphs: [
        "Guarda una conversión con un nombre y un color personalizados para volver a utilizarla.",
        "El historial reciente también se conserva en el navegador y muestra las conversiones más recientes."
      ]
    },
    {
      heading: "Privacidad y almacenamiento local",
      paragraphs: [
        "Las conversiones guardadas y el historial se almacenan localmente en el navegador mediante IndexedDB. No se suben a los servidores de FoxiFile."
      ]
    }
  ]
};

export default content;