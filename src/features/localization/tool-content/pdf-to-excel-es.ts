import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Convertir tablas PDF a Excel",
  intro: "Extrae texto seleccionable de un PDF y organiza las filas detectadas en un libro de Excel. Cada página con filas detectadas se convierte en una hoja independiente.",
  sections: [
    { heading: "¿Qué hace esta herramienta?", paragraphs: ["Lee la posición del texto en cada página del PDF, agrupa los elementos cercanos en filas y exporta los datos a un archivo XLSX."] },
    { heading: "¿Para quién es?", paragraphs: ["Es útil cuando un PDF contiene texto seleccionable organizado en filas o tablas sencillas que quieres seguir editando en Excel."] },
    { heading: "¿Cómo se usa?", bullets: ["Sube un archivo PDF.", "Revisa las páginas en las que se detectaron filas y abre una vista previa si lo necesitas.", "Exporta los datos extraídos como un libro de Excel."] },
    { heading: "Formatos y limitaciones", paragraphs: ["Entrada: PDF. Salida: XLSX. Cada página con filas detectadas se convierte en una hoja independiente. La detección se basa en la posición del texto, por lo que los diseños complejos pueden no reconstruirse con precisión. No se admiten PDF escaneados sin texto seleccionable ni archivos protegidos con contraseña."] },
    { heading: "Tus archivos y privacidad", paragraphs: ["El PDF se procesa localmente en tu navegador. No se sube a los servidores de FoxiFile."] }
  ]
};

export default content;