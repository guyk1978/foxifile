import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Editar PDF",
  intro: "Añade texto, imágenes y firmas a las páginas PDF directamente en tu navegador. Coloca y personaliza el contenido añadido y descarga una copia editada del documento.",
  sections: [
    {
      heading: "¿Qué hace esta herramienta?",
      paragraphs: [
        "Editar PDF permite colocar texto e imágenes nuevos sobre las páginas existentes de un PDF. Es útil para añadir notas, etiquetas, datos de contacto y firmas como imágenes. No modifica directamente el texto que ya forma parte del documento original."
      ]
    },
    {
      heading: "¿Para quién es?",
      paragraphs: [
        "Utiliza esta herramienta cuando necesites añadir información a un PDF, colocar una imagen de firma o complementar un documento con texto y gráficos sin instalar software de escritorio."
      ]
    },
    {
      heading: "¿Cómo se utiliza?",
      bullets: [
        "Sube o arrastra un archivo PDF al espacio de trabajo.",
        "Utiliza los controles de navegación para cambiar de página.",
        "Escribe texto y añádelo a la página actual, o sube una imagen PNG o JPEG.",
        "Selecciona un elemento añadido y arrástralo a la posición deseada. Usa sus controles para cambiar el tamaño o girarlo.",
        "Ajusta las opciones disponibles de texto o imagen y elimina los elementos añadidos cuando sea necesario.",
        "Descarga el PDF editado cuando termines."
      ]
    },
    {
      heading: "Opciones de texto e imagen",
      paragraphs: [
        "Las opciones de texto incluyen tamaño y color de fuente, peso normal o negrita, alineación, opacidad y dirección de izquierda a derecha o de derecha a izquierda. Las imágenes se pueden mover, redimensionar, girar y ajustar en opacidad. Las imágenes deben estar en formato PNG o JPEG y no superar los 15 MB cada una."
      ]
    },
    {
      heading: "Exportar el PDF",
      paragraphs: [
        "El archivo exportado conserva las páginas del documento original e incluye el texto y las imágenes que hayas añadido a cada página. El texto añadido se incorpora al PDF como contenido de imagen. El archivo descargado utiliza el nombre original con el sufijo -edited.pdf."
      ]
    },
    {
      heading: "Tus archivos y privacidad",
      paragraphs: [
        "Tu PDF y las imágenes añadidas se procesan localmente en tu navegador y no se suben a los servidores de FoxiFile."
      ]
    }
  ]
};

export default content;