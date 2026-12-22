import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertidor de volumen",
  intro: "Convierte volúmenes de líquidos al instante entre unidades métricas, estadounidenses e imperiales. Introduce un valor, selecciona las unidades y consulta el resultado actualizado automáticamente.",
  sections: [
    {
      heading: "Cómo convertir volumen",
      paragraphs: [
        "Introduce un valor en cualquiera de los campos y selecciona las unidades de origen y destino. El otro valor se actualiza automáticamente. Usa el botón de intercambio para invertir la dirección de la conversión."
      ]
    },
    {
      heading: "Unidades de volumen compatibles",
      bullets: [
        "Sistema métrico: mililitros, litros y metros cúbicos.",
        "Sistema estadounidense: cucharaditas, cucharadas, onzas líquidas, tazas, pintas, cuartos y galones.",
        "Sistema imperial: onzas líquidas, pintas y galones."
      ]
    },
    {
      heading: "Guardar y reutilizar conversiones",
      paragraphs: [
        "Guarda las conversiones que utilizas con frecuencia con un nombre y un color personalizados. Puedes cargarlas, cambiarles el nombre o el color, eliminarlas y consultar tus cálculos recientes."
      ]
    },
    {
      heading: "Copiar y administrar el historial",
      paragraphs: [
        "Copia el valor convertido o la expresión completa. Las conversiones guardadas y el historial reciente se almacenan localmente en el navegador mediante IndexedDB, no en una cuenta remota. El historial conserva hasta 50 conversiones."
      ]
    }
  ]
};

export default content;