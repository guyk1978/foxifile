import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Desenfocar y censurar imágenes online",
  intro: "Desenfoca, pixeliza o cubre áreas seleccionadas con un rectángulo negro sólido. Edita imágenes en el navegador y descarga los resultados como PNG o ZIP.",
  sections: [
    { heading: "Selecciona un área", paragraphs: ["Sube una imagen y arrastra sobre las zonas que quieras modificar. Puedes crear varias áreas independientes y gestionarlas por separado."] },
    { heading: "Elige un efecto", bullets: ["Desenfoque: suaviza los detalles.", "Pixelado: convierte los detalles en un mosaico.", "Censura: cubre el área con un rectángulo negro sólido."] },
    { heading: "Ajusta y administra las áreas", paragraphs: ["Modifica la intensidad del desenfoque o el tamaño de los píxeles, selecciona áreas existentes, deshaz la última acción o elimina todas las áreas."] },
    { heading: "Descarga las imágenes editadas", paragraphs: ["Exporta una imagen como PNG. Si editas varias imágenes, descarga todos los resultados en un archivo ZIP."] },
    { heading: "Privacidad e información sensible", paragraphs: ["El desenfoque y el pixelado pueden no ocultar completamente los datos identificativos y no son una censura segura. Para información sensible, utiliza el efecto negro sólido y revisa la imagen exportada antes de compartirla. Las imágenes se procesan localmente en tu navegador y no se suben."] },
    { heading: "Formatos y límites", paragraphs: ["Compatible con JPEG, PNG, WebP, BMP, HEIC y HEIF. Cada archivo puede tener hasta 40 MB y la imagen hasta 100 megapíxeles."] }
  ]
};

export default content;