import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Proteger PDF con contraseña",
  intro: "Protege tus archivos PDF con una contraseña y cifrado AES-256. Define y confirma una contraseña, comprueba su nivel de seguridad y descarga un nuevo PDF cifrado.",
  sections: [
    {
      heading: "¿Qué hace la herramienta Proteger PDF?",
      paragraphs: [
        "Proteger PDF añade cifrado mediante contraseña a los documentos PDF. Para abrir el archivo protegido será necesario introducir la contraseña que hayas elegido.",
        "La herramienta utiliza cifrado AES-256 y verifica el archivo cifrado antes de permitir su descarga."
      ]
    },
    {
      heading: "¿Para quién es esta herramienta?",
      paragraphs: [
        "Es útil cuando necesitas compartir o guardar documentos PDF con una capa adicional de protección mediante contraseña."
      ],
      bullets: [
        "Personas que comparten documentos y quieren que solo quienes conocen la contraseña puedan abrirlos.",
        "Profesionales que protegen informes, documentos empresariales y otros archivos PDF.",
        "Cualquier persona que quiera proteger un PDF antes de enviarlo o guardarlo."
      ]
    },
    {
      heading: "Cómo proteger un PDF",
      paragraphs: [
        "Sube uno o varios archivos PDF, elige una contraseña para cada archivo y descarga las copias protegidas."
      ],
      bullets: [
        "Sube o arrastra tus archivos PDF al área de carga. Puedes añadir varios archivos.",
        "Selecciona un archivo de la lista para abrir sus opciones de protección.",
        "Introduce una contraseña de al menos 6 caracteres y vuelve a escribirla para confirmarla.",
        "Consulta el indicador de seguridad y elige una contraseña fuerte y única.",
        "Selecciona Protect PDF y espera mientras se cifra y verifica el archivo.",
        "Selecciona Download protected PDF para guardar el nuevo archivo. Repite el proceso para cada archivo."
      ]
    },
    {
      heading: "Contraseña y opciones de cifrado",
      paragraphs: [
        "Cada PDF tiene sus propios ajustes de contraseña. Puedes mostrar u ocultar los campos y consultar un indicador de seguridad mientras escribes.",
        "La contraseña debe tener al menos 6 caracteres y ambos campos deben coincidir. La herramienta utiliza cifrado AES-256 (AESv3) y comprueba el resultado antes de confirmar que se ha completado correctamente.",
        "No se admiten archivos PDF que ya estén cifrados o protegidos con contraseña. Sube un PDF sin protección."
      ]
    },
    {
      heading: "Tu privacidad es importante",
      paragraphs: [
        "Tus archivos PDF se procesan localmente en tu navegador y no se suben al servidor de FoxiFile para protegerlos.",
        "Los archivos originales no se modifican. Se crea un PDF cifrado independiente para descargar. Guarda la contraseña en un lugar seguro: la necesitarás para abrir el archivo protegido."
      ]
    }
  ]
};

export default content;