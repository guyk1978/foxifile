import type { ToolContent } from "./types";

const content: ToolContent = {
  title: "Crea códigos QR para enlaces, texto, Wi-Fi y contactos",
  intro: "Crea códigos QR personalizados directamente en tu navegador. Elige qué información incluir, ajusta su apariencia, revisa la vista previa y descarga el resultado como imagen PNG o archivo SVG.",
  sections: [
    {
      heading: "¿Qué es un generador de códigos QR?",
      paragraphs: [
        "Un código QR es una imagen escaneable que puede almacenar información como la dirección de un sitio web, un mensaje de texto, los datos de conexión a una red Wi-Fi o información de contacto.",
        "Esta herramienta convierte la información que introduces en un código QR que se puede escanear con un teléfono o lector compatible."
      ]
    },
    {
      heading: "¿Para qué puedes crear un código QR?",
      paragraphs: [
        "Elige uno de los cuatro tipos de contenido según lo que quieras compartir:"
      ],
      bullets: [
        "URL de un sitio web: crea un código que abre un sitio HTTP o HTTPS.",
        "Texto: comparte un mensaje de texto u otra información escrita.",
        "Wi-Fi: incluye el nombre de la red y, cuando sea necesario, su contraseña y tipo de seguridad.",
        "Contacto: crea una tarjeta vCard con un nombre y datos opcionales como teléfono, correo electrónico, organización, sitio web y dirección."
      ]
    },
    {
      heading: "Cómo crear un código QR",
      paragraphs: [
        "Selecciona el tipo de información que quieres codificar, introduce los datos necesarios y revisa la vista previa."
      ],
      bullets: [
        "Elige URL, Texto, Wi-Fi o Contacto.",
        "Introduce la información correspondiente en los campos.",
        "Ajusta los colores y la configuración del código si lo necesitas.",
        "Revisa el código generado en la vista previa.",
        "Descárgalo como PNG o SVG, o copia la imagen PNG si tu navegador admite la escritura de imágenes en el portapapeles."
      ]
    },
    {
      heading: "Personalización y descarga del código QR",
      paragraphs: [
        "Personaliza el color del código y el del fondo. La herramienta también muestra una advertencia cuando el contraste entre ambos puede ser demasiado bajo.",
        "Elige un tamaño de 256, 512, 1024 o 2048 píxeles, un nivel de corrección de errores L, M, Q o H, y ajusta el margen alrededor del código entre 0 y 8.",
        "Descarga el resultado como imagen PNG o archivo SVG. También puedes copiar la imagen PNG cuando el navegador admita las funciones de portapapeles necesarias."
      ]
    },
    {
      heading: "Tu privacidad es importante",
      paragraphs: [
        "El contenido del código QR se genera directamente en tu navegador. La imagen se crea localmente y no es necesario subir la información que introduces a un servicio QR externo.",
        "Ten en cuenta que un código QR de Wi-Fi puede contener la contraseña de tu red. Compártelo solo con personas de confianza."
      ]
    }
  ],
  articleLink: {
    label: "Aprende a solucionar problemas con los códigos QR de Wi-Fi",
    href: "/articles/wifi-qr-code-not-working/"
  }
};

export default content;