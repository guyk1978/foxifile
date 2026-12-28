import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Imprimir varias fotos en una sola página",
  intro: "Organiza tus fotos en páginas listas para imprimir y crea un PDF directamente en el navegador. Elige el tamaño del papel, la orientación, la cantidad de fotos por página, los márgenes y el espacio entre imágenes. Tus fotos permanecen en tu dispositivo.",
  sections: [
    {
      heading: "Crea una composición para imprimir fotos",
      paragraphs: [
        "Photo Print te permite colocar varias imágenes en una misma hoja en lugar de imprimir cada foto por separado. Elige papel A4, A5 o Letter y selecciona la orientación vertical u horizontal.",
        "Selecciona 1, 2, 4, 6, 9, 12 o 16 fotos por página. Ajusta los márgenes y la separación entre imágenes para adaptar la composición a tu impresora y al papel."
      ]
    },
    {
      heading: "Ajustar o rellenar las fotos",
      paragraphs: [
        "Usa Fit para mostrar la foto completa sin recortarla. Elige Fill para cubrir toda el área disponible, recortando los bordes cuando sea necesario."
      ]
    },
    {
      heading: "Vista previa y exportación",
      bullets: [
        "Añade varias imágenes y cambia su orden antes de imprimir.",
        "Elimina fotos individuales de la composición.",
        "Previsualiza las páginas mientras cambias los ajustes.",
        "Exporta las páginas terminadas como PDF o imprímelas."
      ]
    },
    {
      heading: "Procesamiento privado en el navegador",
      paragraphs: [
        "Photo Print procesa las imágenes localmente en tu navegador. Tus fotos no se suben a FoxiFile para su procesamiento."
      ]
    }
  ]
};

export default content;