import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Proteger páginas seleccionadas de un PDF",
  intro: "Elige las páginas que quieres proteger, establece una contraseña compartida para ellas y crea un archivo .foxipdf de FoxiFile. Más adelante podrás previsualizar las páginas o restaurar el documento como un PDF normal después de desbloquear las páginas protegidas.",
  sections: [
    {
      heading: "¿Qué hace esta herramienta?",
      paragraphs: [
        "PDF Protection Lab te permite seleccionar páginas concretas de un PDF y protegerlas con una contraseña. Cada página seleccionada se cifra por separado dentro de un archivo de FoxiFile.",
        "Las páginas que no selecciones permanecerán sin protección y podrán verse sin introducir una contraseña."
      ]
    },
    {
      heading: "¿Para quién es esta herramienta?",
      bullets: [
        "Para quienes quieren restringir el acceso solo a determinadas páginas de un documento.",
        "Para quienes necesitan mantener algunas páginas accesibles y proteger otras.",
        "Para usuarios que quieren abrir un archivo protegido más adelante o restaurarlo como un PDF normal."
      ]
    },
    {
      heading: "Cómo proteger las páginas seleccionadas",
      bullets: [
        "Sube un archivo PDF y espera a que aparezcan sus páginas.",
        "Selecciona las páginas que quieres proteger. Puedes usar Seleccionar todo o Borrar selección.",
        "Introduce una contraseña de al menos 8 caracteres y confírmala. Se utilizará la misma contraseña para todas las páginas seleccionadas en esta operación.",
        "Inicia la protección y espera a que las páginas se cifren y validen.",
        "Descarga el archivo .foxipdf y guarda la contraseña en un lugar seguro."
      ]
    },
    {
      heading: "Abrir o restaurar un archivo de FoxiFile",
      paragraphs: [
        "Puedes abrir un archivo .foxipdf en el lector para recorrer sus páginas. Las páginas sin protección se pueden previsualizar directamente. Para ver una página protegida, primero debes desbloquearla con su contraseña.",
        "También puedes restaurar el documento completo como un PDF normal. Introduce la contraseña o las contraseñas necesarias para todas las páginas protegidas y descarga el PDF restaurado.",
        "El proceso de restauración admite una contraseña compartida o contraseñas distintas para cada página protegida cuando el archivo se creó con contraseñas diferentes."
      ]
    },
    {
      heading: "Formato de archivo y notas sobre las contraseñas",
      paragraphs: [
        "El proceso de protección crea un archivo .foxipdf, un formato específico de FoxiFile y no un PDF estándar. No se puede abrir directamente con un lector de PDF convencional.",
        "El proceso actual de protección utiliza una sola contraseña compartida para todas las páginas seleccionadas en la misma operación. Durante la restauración se pueden introducir contraseñas distintas si el archivo contiene páginas protegidas con contraseñas diferentes.",
        "Para obtener un PDF normal, abre el archivo en FoxiFile y completa el proceso de restauración."
      ]
    },
    {
      heading: "Tu privacidad",
      paragraphs: [
        "Tus archivos se procesan localmente en tu navegador y no se suben a ningún servidor. El PDF original permanece en tu dispositivo y puedes descargar directamente el archivo resultante."
      ]
    }
  ]
};

export default content;