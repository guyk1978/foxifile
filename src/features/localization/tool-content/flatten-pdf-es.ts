import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Aplanar PDF",
  intro: "Convierte los campos de formulario interactivos de un PDF en contenido estático o transforma cada página en una imagen dentro de un PDF nuevo. Elige el método adecuado para tu documento.",
  sections: [
    {
      heading: "Elige cómo aplanar el PDF",
      paragraphs: [
        "Aplanar campos de formulario convierte los campos interactivos compatibles en contenido estático de la página. El resto de la página no se convierte en imagen.",
        "Aplanar todo renderiza cada página como una imagen PNG y la incorpora a un PDF nuevo. El contenido de las páginas deja de ser interactivo y el texto del documento resultante ya no se puede seleccionar ni buscar."
      ]
    },
    {
      heading: "Cómo usar la herramienta",
      bullets: [
        "Sube un archivo PDF.",
        "Elige Aplanar campos de formulario o Aplanar todo.",
        "Si eliges Aplanar todo, selecciona una calidad de 1,5×, 2× o 3×.",
        "Inicia el proceso y descarga el PDF aplanado."
      ]
    },
    {
      heading: "Calidad y compatibilidad",
      paragraphs: [
        "Una calidad de renderizado mayor puede generar imágenes más nítidas, pero también aumentar el tamaño del archivo y los recursos necesarios para procesarlo. Las páginas muy grandes pueden superar los límites de píxeles o dimensiones del lienzo.",
        "El modo de campos de formulario no admite formularios XFA y requiere que el PDF contenga campos de formulario. Si el documento no contiene campos, puedes usar el otro modo si se adapta a tus necesidades."
      ]
    },
    {
      heading: "Tus archivos siguen siendo privados",
      paragraphs: [
        "El procesamiento del PDF se realiza localmente en tu navegador. El archivo no se sube a ningún servidor."
      ]
    }
  ]
};

export default content;