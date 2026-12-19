import type { ArticleContent } from "./types";

const imageColorPickerArticleEs: ArticleContent = {
  title: "Cómo elegir colores de una imagen en línea",

  description:
    "Aprende a seleccionar cualquier color de una imagen, obtener sus valores HEX, RGB y RGBA y copiar códigos de color al instante con un selector de colores en línea gratuito.",

  intro: "¿Necesitas igualar un color de una fotografía, recrear un diseño o encontrar el tono exacto de una imagen? Un selector de colores en línea te permite elegir un punto concreto de una imagen y obtener sus valores de color en segundos." + " " + "En lugar de adivinar el tono o intentar igualarlo a simple vista, puedes elegir una imagen, hacer clic en el área exacta que te interesa y obtener al instante sus valores HEX, RGB y RGBA." + " " + "En esta guía aprenderás a seleccionar colores de una imagen, comprender los distintos formatos de color, copiar códigos y utilizar el historial de colores recientes. También conocerás los formatos de imagen compatibles y cómo se procesan tus imágenes.",

  readingTime: "8 min read",

  blocks: [
    {
      type: "section",
      heading: "1. ¿Qué es un selector de colores de imágenes?",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Un selector de colores de imágenes es una herramienta que te permite elegir un punto concreto de una imagen y leer el color del píxel situado en esa ubicación. En lugar de estimar un tono visualmente, puedes obtener sus valores exactos."
          ]
        },
        {
          type: "paragraph",
          content: ["Puede resultarte útil para:"]
        },
        {
          type: "list",
          items: [
            ["Igualar un color de una fotografía, ilustración o imagen de referencia."],
            ["Recrear una paleta de colores para un sitio web o una interfaz."],
            ["Encontrar colores para presentaciones, gráficos o ilustraciones digitales."],
            ["Identificar colores de un logotipo o recurso visual que tengas autorización para utilizar."]
          ]
        },
        {
          type: "paragraph",
          content: [
            "El selector de colores de FoxiFile te permite elegir un punto de una imagen y consultar sus valores HEX, RGB y RGBA."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "2. Cómo seleccionar un color de una imagen",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Puedes seleccionar un color directamente en el navegador, sin instalar programas ni crear una cuenta."
          ]
        },
        {
          type: "list",
          items: [
            [
              {
                type: "link",
                label: "Abre el selector de colores de imágenes",
                href: "/tools/image-color-picker/"
              },
              " en FoxiFile."
            ],
            ["Selecciona una imagen de tu dispositivo o arrástrala hasta la herramienta."],
            ["Comprueba que la imagen esté en formato PNG, JPG, JPEG o WebP."],
            ["Haz clic o toca el punto exacto de la imagen del que quieras obtener el color."],
            ["Consulta el color seleccionado y sus valores HEX, RGB y RGBA."],
            ["Copia el formato de color que necesites."]
          ]
        },
        {
          type: "paragraph",
          content: [
            "La herramienta también muestra las coordenadas del píxel seleccionado. Si utilizas el teclado, pulsa Enter o la barra espaciadora para obtener el color del centro de la imagen."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Puedes seleccionar otro punto en cualquier momento para consultar un color diferente."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "3. Diferencias entre los valores de color HEX, RGB y RGBA",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Un mismo color se puede representar mediante distintos formatos. HEX, RGB y RGBA se utilizan habitualmente en el desarrollo web y el diseño digital."
          ]
        },
        {
          type: "paragraph",
          content: [
            "HEX: Un código hexadecimal suele comenzar con # seguido de seis caracteres. Por ejemplo, #3498DB representa un tono de azul. Si el píxel seleccionado tiene transparencia, el valor HEX también incluye información del canal alfa."
          ]
        },
        {
          type: "paragraph",
          content: [
            "RGB: RGB describe un color mediante valores de rojo, verde y azul. Cada canal tiene un rango de 0 a 255. Por ejemplo, rgb(52, 152, 219) representa el mismo tono de azul."
          ]
        },
        {
          type: "paragraph",
          content: [
            "RGBA: RGBA añade un canal alfa a RGB para indicar la opacidad. Por ejemplo, rgba(52, 152, 219, 0.5) representa el color con un 50 % de opacidad. Un valor alfa de 1 es totalmente opaco y un valor de 0 es completamente transparente."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Elige el formato que corresponda a la aplicación o al proyecto en el que vayas a utilizar el color."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "4. Cómo copiar y reutilizar códigos de color",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Cuando seleccionas un píxel, el selector de colores muestra los valores disponibles junto con opciones para copiarlos. Copia el formato que necesites y pégalo en tu proyecto."
          ]
        },
        {
          type: "list",
          items: [
            ["Utiliza valores HEX en CSS y en muchas aplicaciones de diseño."],
            ["Utiliza valores RGB cuando un proyecto o una herramienta necesite los canales rojo, verde y azul por separado."],
            ["Utiliza RGBA cuando necesites trabajar con transparencia en un entorno web o de diseño compatible."]
          ]
        },
        {
          type: "paragraph",
          content: [
            "Copiar el valor directamente ayuda a evitar errores al escribirlo y facilita el uso coherente del mismo color."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "5. Utiliza el historial de colores recientes",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Cada vez que seleccionas un color, la herramienta lo guarda en el historial de colores recientes. Así puedes volver a utilizar colores anteriores sin tener que seleccionarlos de nuevo en la imagen."
          ]
        },
        {
          type: "list",
          items: [
            ["El historial conserva hasta 20 colores seleccionados recientemente."],
            ["El color más reciente aparece primero."],
            ["Selecciona una entrada del historial para volver a activar ese color."],
            ["Puedes borrar el historial cuando ya no lo necesites."]
          ]
        },
        {
          type: "paragraph",
          content: [
            "Esta función resulta útil cuando recopilas varios colores de una misma imagen o comparas distintos tonos antes de elegir uno."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "6. Formatos de imagen compatibles y límites",
      blocks: [
        {
          type: "paragraph",
          content: [
            "El selector de colores admite formatos de imagen habituales y establece límites de tamaño y dimensiones para que el navegador pueda procesar las imágenes de forma fiable."
          ]
        },
        {
          type: "list",
          items: [
            ["Formatos compatibles: PNG, JPG, JPEG y WebP."],
            ["Tamaño máximo del archivo: 50 MB."],
            ["Longitud máxima de cada lado de la imagen: 32.767 píxeles."],
            ["Número máximo total de píxeles: 40 millones."]
          ]
        },
        {
          type: "paragraph",
          content: [
            "Si no puedes abrir una imagen, comprueba su formato, tamaño y dimensiones. Es posible que tengas que reducir el tamaño de las imágenes muy grandes antes de seleccionar colores."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "7. ¿Es seguro seleccionar colores de una imagen en línea?",
      blocks: [
        {
          type: "paragraph",
          content: [
            "FoxiFile procesa la imagen seleccionada localmente en tu navegador. La imagen no se carga en un servidor de FoxiFile para obtener los colores."
          ]
        },
        {
          type: "paragraph",
          content: [
            "La herramienta utiliza una vista previa local y lee el píxel seleccionado directamente en el navegador. Cuando eliminas o sustituyes la imagen, se libera la vista previa local."
          ]
        },
        {
          type: "paragraph",
          content: [
            "Si trabajas con imágenes sensibles, sigue las políticas de tratamiento de datos de tu organización y utiliza un dispositivo y un navegador de confianza."
          ]
        }
      ]
    },
    {
      type: "section",
      heading: "Selecciona colores de tu imagen",
      blocks: [
        {
          type: "paragraph",
          content: [
            "No necesitas adivinar un tono ni intentar igualarlo a simple vista. Selecciona un píxel de la imagen, consulta sus valores HEX, RGB y RGBA y copia el código que necesites."
          ]
        },
        {
          type: "paragraph",
          content: [
            {
              type: "link",
              label: "Prueba el selector de colores gratuito de FoxiFile",
              href: "/tools/image-color-picker/"
            },
            " y encuentra los colores exactos de tus imágenes."
          ]
        }
      ]
    }
  ],

  faqTitle: "Preguntas frecuentes",

  faq: [
    {
      question: "¿Puedo seleccionar un color de cualquier punto de una imagen?",
      answer:
        ["Sí. Haz clic o toca el punto que quieras analizar. La herramienta lee el color del píxel seleccionado. También puedes pulsar Enter o la barra espaciadora para obtener el color del centro de la imagen."]
    },
    {
      question: "¿Qué formatos de imagen son compatibles?",
      answer:
        ["La herramienta admite imágenes PNG, JPG, JPEG y WebP."]
    },
    {
      question: "¿Puedo copiar códigos de color HEX y RGB?",
      answer:
        ["Sí. La herramienta muestra valores HEX, RGB y RGBA y ofrece opciones para copiar los formatos disponibles."]
    },
    {
      question: "¿El selector puede leer píxeles transparentes?",
      answer:
        ["Sí. Cuando el píxel seleccionado tiene transparencia, los valores de color incluyen información del canal alfa."]
    },
    {
      question: "¿Puedo seleccionar varios colores de una misma imagen?",
      answer:
        ["Sí. Puedes seleccionar distintos puntos uno tras otro. La herramienta conserva hasta 20 colores recientes en el historial."]
    },
    {
      question: "¿Necesito instalar algún programa?",
      answer:
        ["No. El selector de colores funciona en tu navegador. No necesitas instalar programas ni crear una cuenta."]
    },
    {
      question: "¿Se carga mi imagen en un servidor?",
      answer:
        ["No. La imagen se procesa localmente en tu navegador y no se carga en un servidor de FoxiFile."]
    },
    {
      question: "¿Qué ocurre si mi imagen es demasiado grande?",
      answer:
        ["Comprueba que el archivo no supere los 50 MB, que ninguno de sus lados mida más de 32.767 píxeles y que el total no supere los 40 millones de píxeles. Es posible que tengas que reducir la imagen antes de utilizar la herramienta."]
    }
  ],

  relatedTool: {
    label: "Selector de colores de imágenes",
    href: "/tools/image-color-picker/"
  }
};

export default imageColorPickerArticleEs;