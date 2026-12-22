import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de frecuencia",
  intro: "Convierte valores de frecuencia entre hercios, kilohercios, megahercios, gigahercios, terahercios y revoluciones por minuto. El resultado se actualiza al instante al introducir un valor o cambiar las unidades.",
  sections: [
    {
      heading: "Qué hace este conversor de frecuencia",
      paragraphs: [
        "La frecuencia mide cuántas veces ocurre un evento repetitivo en un segundo. Esta herramienta convierte entre unidades SI habituales, unidades de alta frecuencia utilizadas en radio y comunicaciones, y velocidad de rotación expresada en revoluciones por minuto (RPM)."
      ],
      bullets: [
        "Hercios (Hz) y kilohercios (kHz)",
        "Megahercios (MHz), gigahercios (GHz) y terahercios (THz)",
        "Revoluciones por minuto (RPM)"
      ]
    },
    {
      heading: "Cómo convertir la frecuencia",
      paragraphs: [
        "Introduce un número no negativo, selecciona las unidades de origen y destino y el valor convertido aparecerá automáticamente. También puedes editar el resultado, intercambiar las unidades o buscar y filtrar la lista."
      ],
      bullets: [
        "1 kHz = 1.000 Hz",
        "1 MHz = 1.000.000 Hz",
        "1 GHz = 1.000.000.000 Hz",
        "1 RPM = 1/60 Hz"
      ]
    },
    {
      heading: "Cómo entender RPM y hercios",
      paragraphs: [
        "RPM indica rotaciones completas por minuto, mientras que los hercios indican ciclos por segundo. Una revolución por minuto equivale a 1/60 de ciclo por segundo. Esta conversión supone un ciclo por revolución."
      ]
    },
    {
      heading: "Guardar conversiones e historial reciente",
      paragraphs: [
        "Guarda conversiones frecuentes con un nombre y un color personalizados. Puedes volver a cargarlas, cambiar su nombre o color y eliminarlas. También puedes recuperar cálculos recientes."
      ]
    },
    {
      heading: "Privacidad",
      paragraphs: [
        "Las conversiones se calculan localmente en tu navegador. Las conversiones guardadas y el historial permanecen en tu navegador y no se cargan a ningún servidor."
      ]
    }
  ]
};

export default content;