import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Notas adhesivas",
  intro: "Crea, edita y organiza notas en tu navegador. Añade imágenes y etiquetas, elige colores y dirección del texto, y cambia el orden arrastrando las notas.",
  sections: [
    {
      heading: "Crear y editar notas",
      paragraphs: [
        "Crea notas con un título y contenido escrito. Abre cualquier nota para actualizar su texto, título y otros detalles.",
        "Cada nota muestra su fecha de creación y se puede editar o eliminar."
      ]
    },
    {
      heading: "Organizar y personalizar",
      bullets: [
        "Elige entre ocho colores para las notas.",
        "Añade etiquetas separadas por comas para agrupar notas relacionadas.",
        "Asigna un número a cada nota y cambia la dirección del texto.",
        "Arrastra las notas para cambiar su orden."
      ]
    },
    {
      heading: "Trabajar con el contenido",
      paragraphs: [
        "Adjunta una imagen a una nota o elimina la imagen existente. Copia el título y el contenido de una nota al portapapeles."
      ]
    },
    {
      heading: "Privacidad y almacenamiento local",
      paragraphs: [
        "Las notas y las imágenes adjuntas se guardan localmente en tu navegador mediante IndexedDB. Esta herramienta no sube tus notas a un servidor.",
        "Borrar los datos del navegador o el almacenamiento del sitio puede eliminar permanentemente las notas guardadas."
      ]
    }
  ]
};

export default content;