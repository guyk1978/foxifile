import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Crear collages de fotos online",
  intro: "Combina varias fotos en un solo collage. Elige una cuadrícula o una distribución libre, organiza las imágenes, personaliza las formas y los bordes y exporta el resultado como imagen.",
  sections: [
    {
      heading: "Organiza tus fotos",
      paragraphs: [
        "Añade hasta 32 imágenes y organízalas en una cuadrícula o en una distribución libre. Cambia el orden, elige una plantilla uniforme, ancha o alta y ajusta el espacio y el fondo."
      ]
    },
    {
      heading: "Personaliza cada imagen",
      paragraphs: [
        "Recorta y coloca las imágenes, gíralas y elige formas como círculos, estrellas, corazones y hexágonos. Añade bordes y ajusta su grosor y color."
      ]
    },
    {
      heading: "Cómo crear un collage",
      bullets: [
        "Sube las fotos que quieras combinar.",
        "Elige una plantilla de cuadrícula o cambia a la distribución libre.",
        "Organiza las imágenes y personaliza su apariencia.",
        "Configura las dimensiones del collage y el color de fondo.",
        "Previsualiza el resultado y expórtalo como PNG, JPEG o WebP."
      ]
    },
    {
      heading: "Opciones de exportación y límites",
      paragraphs: [
        "Puedes trabajar con hasta 32 imágenes, con un tamaño máximo de 40 MB por imagen. El resultado está limitado a 100 megapíxeles y a una dimensión máxima de 32.767 píxeles. Las exportaciones JPEG y WebP permiten ajustar la calidad."
      ]
    },
    {
      heading: "Privacidad",
      paragraphs: [
        "Tus archivos se procesan localmente en el navegador y no se suben a ningún servidor. Las fotos permanecen en tu dispositivo mientras creas y exportas el collage."
      ]
    }
  ]
};

export default content;