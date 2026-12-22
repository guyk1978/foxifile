import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertir MOV a MP4 en línea",
  intro: "Convierte vídeos MOV de QuickTime a MP4 directamente en tu navegador. Procesa vídeos individualmente o por lotes, sin recodificación cuando las pistas originales son compatibles.",
  sections: [
    {
      heading: "Convertir vídeos MOV a MP4",
      paragraphs: [
        "El convertidor utiliza FFmpeg WebAssembly para copiar las pistas originales de vídeo y audio a un contenedor MP4. Al copiar las pistas en lugar de recodificarlas, la conversión puede ser más rápida y no reduce intencionadamente su calidad.",
        "No todos los códecs compatibles con MOV son compatibles con MP4. Los archivos con pistas incompatibles pueden no convertirse."
      ]
    },
    {
      heading: "Cómo convertir MOV a MP4",
      bullets: [
        "Sube uno o varios archivos MOV.",
        "Selecciona un vídeo para obtener una vista previa si lo necesitas.",
        "Convierte un vídeo individual o utiliza la conversión por lotes.",
        "Descarga cada archivo MP4 o un archivo ZIP después de la conversión por lotes."
      ]
    },
    {
      heading: "Límites y compatibilidad",
      paragraphs: [
        "Cada archivo puede tener hasta 250 MB. La conversión requiere un navegador compatible con Web Workers y WebAssembly. El resultado depende de la compatibilidad de los códecs originales con el contenedor MP4."
      ]
    },
    {
      heading: "Conversión por lotes",
      paragraphs: [
        "Los vídeos se procesan secuencialmente. Las conversiones correctas se reúnen en un archivo ZIP cuando se procesan varios archivos. Los errores se indican individualmente."
      ]
    },
    {
      heading: "Privacidad",
      paragraphs: [
        "Tus archivos se procesan localmente en el navegador y no se suben a ningún servidor. FFmpeg se ejecuta en el navegador mediante WebAssembly."
      ]
    }
  ]
};

export default content;
