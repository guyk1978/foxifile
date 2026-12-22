import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de longitud",
  intro: "Convierte longitudes y distancias al instante entre unidades métricas, imperiales, estadounidenses y náuticas. Introduce un valor, elige las unidades y el resultado se actualizará automáticamente.",
  sections: [
    {
      heading: "Cómo convertir longitudes",
      paragraphs: [
        "Introduce un valor en cualquiera de los campos y selecciona las unidades de origen y destino. El otro valor se actualizará automáticamente. Usa el botón de intercambio para invertir la dirección de la conversión."
      ]
    },
    {
      heading: "Unidades de longitud compatibles",
      bullets: [
        "Métricas: milímetros, centímetros, metros y kilómetros.",
        "Imperiales y estadounidenses: pulgadas, pies, yardas y millas.",
        "Adicionales: millas náuticas."
      ]
    },
    {
      heading: "Guardar y reutilizar conversiones",
      paragraphs: [
        "Guarda las conversiones que utilices con frecuencia con un nombre y un color personalizados. Puedes cargar, renombrar, cambiar el color o eliminar elementos guardados, y volver a consultar cálculos recientes."
      ]
    },
    {
      heading: "Copiar y administrar el historial",
      paragraphs: [
        "Copia el valor convertido o la expresión completa. Las conversiones guardadas y el historial reciente se almacenan localmente en el navegador mediante IndexedDB, no en una cuenta remota."
      ]
    }
  ]
};

export default content;