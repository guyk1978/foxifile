import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Cómo reparar un PDF dañado",
  intro: "Repair PDF de FoxiFile intenta reconstruir la estructura interna de un PDF dañado directamente en tu navegador. Después comprueba si el archivo reescrito puede abrirse y conserva el número de páginas original.",
  sections: [
    {
      heading: "¿Qué hace la herramienta Reparar PDF?",
      paragraphs: [
        "La herramienta intenta solucionar problemas estructurales de un PDF cargando el documento y reescribiendo su estructura interna.",
        "Después intenta abrir el nuevo archivo y comprueba que tenga el mismo número de páginas que el original. Si las comprobaciones se completan correctamente, puedes descargar una copia reparada por separado.",
        "Este proceso no garantiza que todos los documentos dañados puedan repararse ni que se recupere el contenido perdido."
      ]
    },
    {
      heading: "¿Para quién es esta herramienta?",
      paragraphs: [
        "Es útil cuando un PDF no se abre correctamente o parece tener problemas estructurales que impiden que un lector de PDF lo procese.",
        "Puedes probarla si tienes un PDF dañado y quieres comprobar si es posible reescribir su estructura.",
        "No es una solución garantizada para archivos gravemente dañados, páginas ausentes ni texto o imágenes perdidos."
      ]
    },
    {
      heading: "Cómo reparar un PDF",
      bullets: [
        "Selecciona un archivo PDF de tu dispositivo o arrástralo al área de carga.",
        "Comprueba que has seleccionado el archivo correcto e inicia la reparación.",
        "Espera mientras la herramienta intenta cargar y reescribir el documento.",
        "La herramienta intenta volver a abrir el PDF reparado y comparar su número de páginas con el original.",
        "Si la validación se completa correctamente, descarga el nuevo archivo terminado en _repaired.pdf."
      ]
    },
    {
      heading: "Formatos compatibles y limitaciones",
      paragraphs: [
        "La herramienta acepta un archivo PDF cada vez y genera un PDF reparado. No incluye selección de páginas ni otros ajustes de reparación.",
        "Los PDF cifrados o protegidos con contraseña no son compatibles. La herramienta no evita contraseñas ni elimina el cifrado.",
        "Una validación correcta confirma que el archivo reescrito puede volver a abrirse y conserva el mismo número de páginas. No verifica que todos los textos, imágenes, fuentes y detalles de diseño estén intactos.",
        "Los archivos muy dañados y el contenido perdido pueden ser irrecuperables. Reescribir un PDF también puede invalidar las firmas digitales existentes."
      ]
    },
    {
      heading: "Tus archivos y privacidad",
      paragraphs: [
        "El PDF se procesa localmente en tu navegador. No se sube al servidor de FoxiFile para su reparación.",
        "El documento reparado se crea en el navegador y se descarga como un archivo independiente. El PDF original no se modifica.",
        "Guarda una copia de seguridad de los documentos importantes y revisa el archivo reparado antes de utilizarlo, especialmente si contiene información importante o firmas."
      ]
    }
  ],
  articleLink: {
    label: "Lee la guía completa para reparar un PDF",
    href: "/articles/repair-pdf-without-uploading/"
  }
};

export default content;