import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Selecciona colores de cualquier imagen",
  intro: "Sube una imagen y selecciona cualquier píxel para identificar su color. Copia el valor exacto en HEX, RGB o RGBA, consulta su posición y vuelve a los colores que hayas seleccionado recientemente.",
  sections: [
    {
      heading: "Cómo utilizar el selector de colores",
      paragraphs: [
        "Sube una imagen PNG, JPG, JPEG o WebP. Haz clic o toca la imagen para seleccionar el color de ese píxel. También puedes utilizar el teclado para seleccionar el centro de la imagen.",
        "El color seleccionado aparece en una vista previa junto con sus valores y sus coordenadas en la imagen. Utiliza los controles de copia para copiar el formato que necesites."
      ]
    },
    {
      heading: "Formatos de color e historial",
      bullets: [
        "HEX: valor hexadecimal del color, con un componente alfa cuando el píxel es transparente.",
        "RGB: valores de los canales rojo, verde y azul.",
        "RGBA: valores RGB junto con la transparencia del píxel.",
        "Colores recientes: vuelve a consultar hasta 20 colores seleccionados durante la sesión de trabajo actual."
      ]
    },
    {
      heading: "Formatos y límites de imagen",
      bullets: [
        "Formatos compatibles: PNG, JPG, JPEG y WebP.",
        "Tamaño máximo del archivo: 50 MB.",
        "Dimensiones máximas: 32.767 píxeles por lado y 40 megapíxeles en total."
      ]
    },
    {
      heading: "Tu privacidad",
      paragraphs: [
        "La imagen se procesa localmente en tu navegador y no se carga en ningún servidor. Permanece en tu dispositivo mientras seleccionas colores."
      ]
    }
  ],
  articleLink: {
    label: "Aprende a seleccionar colores de una imagen",
    href: "/articles/pick-colors-from-image-online/"
  }
};

export default content;