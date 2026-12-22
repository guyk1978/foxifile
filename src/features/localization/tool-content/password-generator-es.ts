import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Crea una contraseña segura en tu navegador",
  intro: "Genera una contraseña aleatoria y elige su longitud y los tipos de caracteres. La generación se realiza localmente en tu navegador, sin enviar la contraseña a un servidor.",
  sections: [
    { heading: "¿Qué hace el generador de contraseñas?", paragraphs: ["La herramienta crea una contraseña aleatoria con los grupos de caracteres que selecciones. Combina letras mayúsculas, minúsculas, números y símbolos, y copia el resultado para una cuenta o servicio."] },
    { heading: "¿Para quién es?", paragraphs: ["Es útil al crear una cuenta nueva, sustituir una contraseña débil o reutilizada, o generar una contraseña distinta para un sitio web o una aplicación."] },
    { heading: "¿Cómo se utiliza?", bullets: ["Elige una longitud de entre 8 y 64 caracteres.", "Selecciona al menos un grupo: mayúsculas, minúsculas, números o símbolos.", "Opcionalmente, excluye caracteres fáciles de confundir, como O, 0, l y 1.", "Genera la contraseña y utiliza el botón de copia."] },
    { heading: "Aleatoriedad y nivel de seguridad", paragraphs: ["El generador utiliza la API criptográfica de números aleatorios del navegador, con selección sin sesgo y mezcla segura. El indicador estima la entropía según la longitud y el conjunto de caracteres elegido. Es una estimación teórica, no una auditoría ni una garantía de seguridad."] },
    { heading: "Archivos y privacidad", paragraphs: ["No necesitas ningún archivo. La contraseña se genera localmente en tu navegador y no se carga en los servidores de FoxiFile. La copia depende de los permisos del portapapeles. Guarda la contraseña en un lugar seguro y no la compartas."] }
  ],
  articleLink: { label: "Aprende a crear una contraseña segura", href: "/articles/password-generator-without-uploading/" }
};

export default content;