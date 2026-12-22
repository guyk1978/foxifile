import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Conversor de tiempo",
  intro: "Convierte duraciones entre unidades cotidianas, unidades de calendario y unidades de tiempo muy pequeñas o grandes. Introduce un valor, elige las unidades y consulta el resultado equivalente.",
  sections: [
    {
      heading: "Unidades disponibles",
      paragraphs: ["Convierte entre segundos, minutos, horas, días, semanas, meses medios, años medios, milisegundos, microsegundos y décadas medias."]
    },
    {
      heading: "Cómo usar el conversor",
      bullets: ["Introduce un valor no negativo.", "Elige la unidad de origen y la unidad de destino.", "Intercambia las unidades para invertir la conversión.", "Guarda conversiones útiles y vuelve a cargarlas más tarde."]
    },
    {
      heading: "Qué significan las unidades de calendario medias",
      paragraphs: ["Los meses, años y décadas utilizan duraciones gregorianas medias. Son útiles para conversiones generales de duración, pero no representan la duración exacta de un mes concreto ni el tiempo entre dos fechas específicas."]
    },
    {
      heading: "Conversiones guardadas e historial",
      paragraphs: ["Guarda conversiones con un nombre, cámbialo, modifica su color o elimínalas. El conversor también conserva un historial de hasta 50 conversiones recientes que puedes volver a cargar."]
    },
    {
      heading: "Tus datos permanecen en el navegador",
      paragraphs: ["Las conversiones guardadas y el historial se almacenan localmente en el navegador mediante IndexedDB. No se suben a FoxiFile."]
    }
  ]
};

export default content;